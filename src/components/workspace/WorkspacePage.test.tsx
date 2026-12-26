import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Users } from "lucide-react";
import { PanelEmpty, PanelHeader, PanelPage, PanelStat } from "./WorkspacePage";

describe("WorkspacePage primitives", () => {
  it("renders header with eyebrow, title and subtitle", () => {
    render(<PanelHeader eyebrow="Biblioteca" title="Modelos" subtitle="Protocolos prontos" actions={<button>Novo</button>} />);
    expect(screen.getByRole("heading", { level: 1, name: "Modelos" })).toBeInTheDocument();
    expect(screen.getByText("Biblioteca")).toBeInTheDocument();
    expect(screen.getByText("Protocolos prontos")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Novo" })).toBeInTheDocument();
  });

  it("uses the default eyebrow", () => {
    render(<PanelHeader title="Início" />);
    expect(screen.getByText("Área clínica")).toBeInTheDocument();
  });

  it("renders stat tile and empty state", () => {
    render(
      <PanelPage>
        <PanelStat icon={Users} label="Pacientes" value={8} hint="total" />
        <PanelEmpty icon={Users} title="Nada aqui" description="Comece cadastrando" />
      </PanelPage>,
    );
    expect(screen.getByText("Pacientes")).toBeInTheDocument();
    expect(screen.getByText("8")).toBeInTheDocument();
    expect(screen.getByText("Nada aqui")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
  });
});
