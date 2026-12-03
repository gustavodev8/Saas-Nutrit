import { expect, test } from "@playwright/test";
import {
  disableLeadPopup,
  gotoPublicPage,
  isPilotMode,
  WHATSAPP_NUMBER,
} from "./support/public-site";

/**
 * Jornada 1 (navegação da home) e Jornada 3 (rodapé + WhatsApp).
 *
 * Todas as asserções usam papel/nome acessível (getByRole / getByText) em vez
 * de classes CSS: o objetivo é que uma regressão de acessibilidade quebre o
 * teste, não só uma mudança de estilo.
 */

const DESKTOP = { width: 1440, height: 900 } as const;

// IDs das seções da home para as quais a navbar aponta. O texto visível do
// link não é o contrato testado — o `href` é.
const NAV_ANCHORS = ["sobre", "servicos", "atendimento", "faq"] as const;

test.describe("jornadas públicas de navegação", () => {
  let pilotMode = false;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    pilotMode = await isPilotMode(page);
    await context.close();
  });

  test.beforeEach(async ({ page }) => {
    await page.setViewportSize(DESKTOP);
    await disableLeadPopup(page);
  });

  test("home: o CTA da navbar leva para /consultas", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: a home pública é substituída pela landing do SaaS");

    await gotoPublicPage(page, "/");

    const cta = page.getByRole("banner").getByRole("button", { name: "Agendar Consulta" });
    await expect(cta, "a navbar deve expor o CTA 'Agendar Consulta'").toBeVisible();

    await cta.click();
    await expect(page, "o CTA da navbar deve navegar para /consultas").toHaveURL(/\/consultas$/);
  });

  test("home: o CTA principal do hero leva para /consultas", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: a home pública é substituída pela landing do SaaS");

    await gotoPublicPage(page, "/");

    const heroCta = page
      .getByRole("main")
      .getByRole("button", { name: /consulta|agend/i })
      .first();
    await expect(heroCta, "o hero deve oferecer um CTA de consulta").toBeVisible();

    await heroCta.click();
    await expect(page, "o CTA do hero deve navegar para /consultas").toHaveURL(/\/consultas$/);
  });

  test("home: as âncoras da navbar apontam para seções existentes", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: a home pública é substituída pela landing do SaaS");

    await gotoPublicPage(page, "/");

    for (const id of NAV_ANCHORS) {
      // Casa pelo `href` (o contrato real da ancora) e nao pelo rotulo: o
      // texto visivel pode ganhar acento ou ser reescrito sem que a ancora
      // deixe de funcionar. `:visible` evita que a copia do drawer mobile
      // (mesmo href, fora da arvore de acessibilidade) entre na conta.
      const link = page.getByRole("banner").locator(`a[href="#${id}"]:visible`);
      await expect(link, `a navbar deve ter a ancora #${id}`).toHaveCount(1);
      await expect(link, `a ancora #${id} deve ter nome acessivel`).toHaveAccessibleName(/\S/);

      const section = page.locator(`section#${id}`);
      await expect(section, `a home deve ter a seção #${id}`).toHaveCount(1);
      await expect(section, `a seção #${id} deve estar renderizada`).toBeVisible();
    }
  });

  test("home: clicar na âncora rola até a seção correspondente", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: a home pública é substituída pela landing do SaaS");

    await gotoPublicPage(page, "/");

    const section = page.locator("section#faq");
    await expect(section).toHaveCount(1);

    await page.getByRole("banner").getByRole("link", { name: "FAQ", exact: true }).click();

    // A navbar compensa 80px do header fixo no scroll, então a seção deve
    // parar logo abaixo do topo visível.
    await expect
      .poll(
        async () => Math.round(await section.evaluate((el) => el.getBoundingClientRect().top)),
        {
          timeout: 10_000,
        },
      )
      .toBeLessThan(200);
  });

  test("home: o botão flutuante do WhatsApp aponta para o número oficial", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: a home pública é substituída pela landing do SaaS");

    await gotoPublicPage(page, "/");

    const fab = page.getByRole("link", { name: "Fale conosco pelo WhatsApp" });
    await expect(fab, "a home deve ter o botão flutuante de WhatsApp").toBeVisible();
    await expect(fab, "o botão flutuante deve usar wa.me com o número oficial").toHaveAttribute(
      "href",
      new RegExp(`^https://wa\\.me/${WHATSAPP_NUMBER}(\\?|$)`),
    );
    await expect(fab, "o botão flutuante não deve abrir no mesmo contexto").toHaveAttribute(
      "target",
      "_blank",
    );
  });

  test("rodapé: nenhum link vazio, '#' ou javascript:", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: a home pública é substituída pela landing do SaaS");

    await gotoPublicPage(page, "/");

    const footer = page.getByRole("contentinfo");
    await expect(footer, "a home deve ter rodapé").toBeVisible();

    const hrefs = await footer
      .getByRole("link")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""));

    expect(hrefs.length, "o rodapé deve ter links").toBeGreaterThan(0);

    for (const href of hrefs) {
      expect(href, `link do rodapé com href inválido: "${href}"`).not.toBe("");
      expect(href, `link do rodapé com href inválido: "${href}"`).not.toBe("#");
      expect(href.startsWith("javascript:"), `link do rodapé com href inválido: "${href}"`).toBe(
        false,
      );
    }
  });

  test("rodapé: os links internos levam para páginas que existem", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: a home pública é substituída pela landing do SaaS");

    await gotoPublicPage(page, "/");

    const hrefs = await page
      .getByRole("contentinfo")
      .getByRole("link")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""));

    const internalPaths = [
      ...new Set(
        hrefs
          .filter((href) => href.startsWith("/"))
          .map((href) => href.split("#")[0])
          .filter((path) => path.length > 0),
      ),
    ];

    expect(internalPaths.length, "o rodapé deve ter links internos").toBeGreaterThan(0);

    for (const path of internalPaths) {
      await page.goto(path);
      await expect(
        page.getByText("Erro 404"),
        `o link "${path}" do rodapé não pode cair na página 404`,
      ).toHaveCount(0);
    }
  });

  test("rodapé: o link de WhatsApp usa o número oficial", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: a home pública é substituída pela landing do SaaS");

    await gotoPublicPage(page, "/");

    const whatsapp = page.getByRole("contentinfo").getByRole("link", { name: "WhatsApp" });
    await expect(whatsapp, "o rodapé deve ter o link social de WhatsApp").toHaveAttribute(
      "href",
      new RegExp(`^https://wa\\.me/${WHATSAPP_NUMBER}(\\?|$)`),
    );
  });

  test("rodapé: os links do WhatsApp aparecem também em /consultas e /resultados", async ({
    page,
  }) => {
    test.skip(
      pilotMode,
      "modo piloto ligado: as páginas públicas redirecionam para /workspace/login",
    );

    for (const path of ["/consultas", "/resultados"]) {
      await gotoPublicPage(page, path);

      const fab = page.getByRole("link", { name: "Fale conosco pelo WhatsApp" });
      await expect(fab, `${path} deve ter o botão flutuante de WhatsApp`).toHaveAttribute(
        "href",
        new RegExp(`^https://wa\\.me/${WHATSAPP_NUMBER}(\\?|$)`),
      );

      const whatsapp = page.getByRole("contentinfo").getByRole("link", { name: "WhatsApp" });
      await expect(
        whatsapp,
        `${path} deve ter o link social de WhatsApp no rodapé`,
      ).toHaveAttribute("href", new RegExp(`^https://wa\\.me/${WHATSAPP_NUMBER}(\\?|$)`));
    }
  });
});
