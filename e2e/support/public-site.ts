import { expect, type Page } from "@playwright/test";

/**
 * Número oficial de WhatsApp do consultório.
 *
 * Fonte: CLAUDE.md e `identity.whatsappNumber` da tabela `site_content`
 * (linha id=1) — é o mesmo número usado por `whatsappUrl()` no ContentContext
 * e pelo link social do rodapé.
 */
export const WHATSAPP_NUMBER = "5575991268688";

/**
 * Título que o `SaaSPilotRouteGate` aplica no documento quando o modo piloto
 * (`VITE_SAAS_PILOT_MODE=true`) está ligado. É o sinal mais estável de que a
 * aplicação está servindo a landing do SaaS em vez das páginas públicas da
 * clínica.
 */
export const PILOT_TITLE = "Acesso profissional | Nutri SaaS";

/**
 * O popup de captação (`LeadCapturePopup`) abre sozinho 300 ms após o load, a
 * cada visita (só o valor "submitted" no localStorage o suprime) e é modal:
 * ele bloqueia cliques na navbar e remove o resto da página da árvore de
 * acessibilidade (o diálogo recebe o foco). Os testes desativam o popup
 * para medir a página real, sem interferência do marketing.
 */
export async function disableLeadPopup(page: Page): Promise<void> {
  await page.addInitScript(() => {
    try {
      window.localStorage.setItem("nutrivida_lead_popup", "submitted");
    } catch {
      /* storage indisponível: seguimos sem o popup */
    }
  });
}

/**
 * Descobre se o servidor está no modo piloto.
 *
 * No modo piloto a home pública é substituída pela landing do SaaS e
 * `/consultas`, `/resultados` (e qualquer rota não permitida) redirecionam
 * para `/workspace/login`.
 *
 * Exigimos DOIS sinais concordantes (redirecionamento + título) de propósito:
 * se a aplicação quebrar de outro jeito e redirecionar, o teste NÃO é pulado
 * e falha de forma ruidosa, em vez de sumir silenciosamente do relatório.
 */
export async function isPilotMode(page: Page): Promise<boolean> {
  await page.goto("/consultas", { waitUntil: "domcontentloaded" });

  const redirected = await page
    .waitForURL(/\/workspace\/login/, { timeout: 5000 })
    .then(() => true)
    .catch(() => false);

  await page
    .waitForFunction((title) => document.title === title, PILOT_TITLE, { timeout: 5000 })
    .catch(() => undefined);

  return redirected && (await page.title()) === PILOT_TITLE;
}

/**
 * Navega para uma página pública e espera o conteúdo renderizar.
 *
 * A home (`/`) mostra um spinner enquanto `ContentContext` busca o conteúdo
 * no Supabase, então esperar apenas pelo `load` não basta: esperamos o `<h1>`
 * da página, que só existe depois do conteúdo resolvido.
 *
 * A navegação espera `domcontentloaded` e não `load`: `load` só dispara
 * depois que TODOS os subrecursos da página terminam (imagens remotas,
 * fontes), e no dev server do Vite, com vários workers do Playwright
 * carregando o bundle ao mesmo tempo, esse evento passa de 60 s e estoura o
 * timeout do teste sem que a página esteja quebrada. O `<h1>` abaixo é o
 * sinal real de que a página está pronta.
 */
export async function gotoPublicPage(page: Page, path: string): Promise<void> {
  await page.goto(path, { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 30_000 });
}
