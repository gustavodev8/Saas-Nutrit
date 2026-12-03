import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * PERF-8 — As abas do prontuário são carregadas sob demanda.
 *
 * A pagina de prontuário importava 9 componentes de aba estaticamente. Com
 * isso, o chunk da pagina carregava tudo junto (582 kB / 156 kB gzip) mesmo
 * para quem nunca abrisse uma aba. Com `React.lazy`, cada aba vira um chunk
 * proprio, baixado so quando a aba e aberta.
 *
 * Este teste e de CONTRATO sobre o fonte: um import estatico voltaria a
 * colocar as abas no chunk da pagina, e nenhum teste de comportamento
 * (que roda com import dinamico ja resolvido) acusaria essa regressao.
 * O comportamento das abas continua coberto por
 * `WorkspacePatientDetailPage.test.tsx`.
 */

const SOURCE = readFileSync(
  join(process.cwd(), "src", "pages", "workspace", "WorkspacePatientDetailPage.tsx"),
  "utf8",
);

const TABS = [
  "PatientAnthropometryTab",
  "WorkspaceAnamnesisForm",
  "WorkspaceConsultasTab",
  "WorkspaceExamesTab",
  "WorkspaceMeasurementCharts",
  "WorkspacePrescriptionTab",
  "WorkspaceRecordatorioTab",
  "WorkspaceReportsTab",
  "WorkspaceTrainingTab",
] as const;

describe("WorkspacePatientDetailPage — abas carregadas sob demanda (PERF-8)", () => {
  it("nenhuma aba e importada estaticamente", () => {
    const imports = SOURCE.match(/^import\s.*$/gm) ?? [];
    for (const tab of TABS) {
      const estatico = imports.find((linha) =>
        new RegExp(`^import\\s+(?:type\\s+)?\\{[^}]*\\b${tab}\\b`).test(linha),
      );
      expect(estatico, `import estatico de ${tab} voltou a entrar no chunk da pagina`).toBeUndefined();
    }
  });

  it("cada aba e carregada com lazy", () => {
    for (const tab of TABS) {
      expect(
        SOURCE,
        `${tab} deveria ser carregado com lazy(() => import(...))`,
      ).toMatch(new RegExp(`const\\s+${tab}\\s*=\\s*lazy\\(`));
    }
  });

  it("o lazy mapeia o export nomeado para o default do chunk", () => {
    for (const tab of TABS) {
      expect(SOURCE, `${tab} deveria mapear o export nomeado`).toContain(
        `default: m.${tab}`,
      );
    }
  });

  it("as abas ficam dentro de um Suspense com fallback de carregamento", () => {
    expect(SOURCE).toMatch(/<Suspense\b/);
    expect(SOURCE).toMatch(/<Suspense[\s\S]{0,400}?fallback=/);
    // O fallback reaproveita o indicador de carregamento padrao do repo.
    expect(SOURCE).toMatch(/<Suspense[\s\S]{0,400}?<LeafLoader\b/);
  });
});
