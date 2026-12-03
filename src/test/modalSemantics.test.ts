import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * C-01 (regressao) — Nenhum modal pode ser um `<div className="fixed inset-0">`
 * sem semantica de dialogo.
 *
 * O app tinha 19 modais customizados sem `role="dialog"`, `aria-modal`, focus
 * trap ou ESC. Todos passaram a usar `AccessibleModal` (Radix + aria-modal).
 * UX-2 migrou cinco modais de agendamento para os primitivos `Dialog` do
 * Radix (`src/components/ui/dialog`), que também entregam `role="dialog"`,
 * focus trap e ESC — e exigem `aria-modal` declarado pelo proprio modal.
 * Este teste le o codigo-fonte e falha se um container de modal "solto"
 * reaparecer.
 *
 * E um teste de CONTRATO sobre o fonte: nao renderiza nada, e barato.
 */

const SRC = join(process.cwd(), "src");

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "node_modules" || entry === "ui") continue;
      walk(full, out);
    } else if (/\.tsx$/.test(entry)) {
      out.push(full);
    }
  }
  return out;
}

const FILES = walk(SRC);

describe("C-01 — semantica de dialogo nos modais", () => {
  it("a suite tem arquivos para varrer", () => {
    expect(FILES.length).toBeGreaterThan(50);
  });

  it("nenhum modal customizado fica sem AccessibleModal", () => {
    const offenders: string[] = [];

    for (const file of FILES) {
      const source = readFileSync(file, "utf8");
      if (!/fixed inset-0/.test(source)) continue;

      const rel = file.slice(SRC.length + 1);
      // `AdminLayout` -> backdrop do menu lateral (nao e dialogo).
      if (rel.includes("AdminLayout")) continue;

      // Ja migrado? entao usa AccessibleModal e nao e mais um div solto.
      if (source.includes("AccessibleModal")) continue;

      offenders.push(rel);
    }

    expect(
      offenders,
      `Modais sem AccessibleModal (sem role=dialog/aria-modal/focus trap/ESC):\n${offenders.join("\n")}`,
    ).toEqual([]);
  });

  it("AccessibleModal sempre declara aria-modal", () => {
    const source = readFileSync(join(SRC, "components", "AccessibleModal.tsx"), "utf8");
    expect(source).toContain('aria-modal="true"');
  });

  it("os modais de agendamento usam AccessibleModal ou o Dialog do Radix", () => {
    const agendamentos = join(SRC, "pages", "admin", "agendamentos");
    const modais = readdirSync(agendamentos).filter((f) => /Modal\.tsx$/.test(f));

    expect(modais.length).toBeGreaterThanOrEqual(7);

    for (const modal of modais) {
      const source = readFileSync(join(agendamentos, modal), "utf8");

      // UX-2: cinco modais migraram do wrapper `AccessibleModal` para os
      // primitivos `Dialog` do Radix (`src/components/ui/dialog`). Os dois
      // caminhos usam o Radix Dialog por baixo.
      const usaAccessibleModal = source.includes("AccessibleModal");
      const usaDialogDoRadix = source.includes('from "@/components/ui/dialog"');

      expect(
        usaAccessibleModal || usaDialogDoRadix,
        `${modal} nao usa AccessibleModal nem o Dialog do Radix`,
      ).toBe(true);

      // O Radix 1.1.x nao emite `aria-modal`; quem usa o Dialog do Radix
      // diretamente precisa declarar o atributo.
      if (usaDialogDoRadix && !usaAccessibleModal) {
        expect(source, `${modal} nao declara aria-modal`).toContain('aria-modal="true"');
      }

      expect(source, `${modal} ainda tem container solto de modal`).not.toMatch(
        /fixed inset-0/,
      );
    }
  });
});
