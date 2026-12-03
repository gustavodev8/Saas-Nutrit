import "@testing-library/jest-dom/vitest";
import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useScrollAnimation } from "./useScrollAnimation";

/** Cria um retângulo de layout para o mock de getBoundingClientRect. */
function rect(top: number, bottom: number): DOMRect {
  return {
    top,
    bottom,
    left: 0,
    right: 0,
    width: 0,
    height: bottom - top,
    x: 0,
    y: top,
    toJSON: () => ({}),
  } as DOMRect;
}

function Probe() {
  const { ref, isVisible } = useScrollAnimation();
  return <div ref={ref} data-testid="probe" data-visible={String(isVisible)} />;
}

describe("useScrollAnimation — limitação de leitura de layout no scroll", () => {
  let frames: FrameRequestCallback[];
  let cancelled: number[];
  let rectSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    frames = [];
    cancelled = [];

    // requestAnimationFrame controlado: guardamos os callbacks para
    // "executar um frame" de forma determinística.
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      frames.push(cb);
      return frames.length;
    });
    vi.stubGlobal("cancelAnimationFrame", (id: number) => {
      cancelled.push(id);
    });

    rectSpy = vi
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockReturnValue(rect(100, 200));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  /** Executa os frames de animação pendentes. */
  function flushFrames() {
    const pending = frames.splice(0, frames.length);
    act(() => {
      pending.forEach((cb) => cb(0));
    });
  }

  function scroll(times: number) {
    act(() => {
      for (let i = 0; i < times; i++) {
        window.dispatchEvent(new Event("scroll"));
      }
    });
  }

  it("faz no máximo uma leitura de layout por frame, mesmo com muitos eventos de scroll", () => {
    render(<Probe />);

    // Chamada inicial imediata no mount.
    expect(rectSpy).toHaveBeenCalledTimes(1);

    scroll(20);

    // Vinte eventos de scroll devem resultar em UM único frame agendado.
    expect(frames).toHaveLength(1);
    // E nenhuma leitura de layout extra enquanto o frame não roda.
    expect(rectSpy).toHaveBeenCalledTimes(1);

    flushFrames();

    // Uma única leitura adicional para os vinte eventos de scroll.
    expect(rectSpy).toHaveBeenCalledTimes(2);
  });

  it("continua reagindo à entrada e à saída da zona ativa", () => {
    render(<Probe />);
    expect(screen.getByTestId("probe")).toHaveAttribute("data-visible", "true");

    // Elemento sai da zona ativa (totalmente acima do inset superior).
    rectSpy.mockReturnValue(rect(-300, -200));
    scroll(1);
    flushFrames();
    expect(screen.getByTestId("probe")).toHaveAttribute("data-visible", "false");

    // Elemento volta para a zona ativa.
    rectSpy.mockReturnValue(rect(100, 200));
    scroll(1);
    flushFrames();
    expect(screen.getByTestId("probe")).toHaveAttribute("data-visible", "true");
  });

  it("cancela o frame pendente ao desmontar", () => {
    const { unmount } = render(<Probe />);

    scroll(5);
    expect(frames).toHaveLength(1);

    unmount();
    expect(cancelled).toHaveLength(1);
  });
});
