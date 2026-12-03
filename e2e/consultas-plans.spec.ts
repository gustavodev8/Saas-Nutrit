import { expect, test } from "@playwright/test";
import {
  disableLeadPopup,
  gotoPublicPage,
  isPilotMode,
  WHATSAPP_NUMBER,
} from "./support/public-site";

/**
 * Jornada 2: a página de consultas/planos (`/consultas`).
 *
 * Cobre o que o visitante precisa antes de agendar: ver os planos, ver o
 * preço, achar o CTA que abre o agendamento e saber as formas de pagamento.
 */

const DESKTOP = { width: 1440, height: 900 } as const;

test.describe("página de consultas e planos", () => {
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

  test("/consultas mostra os planos com preço e CTA de agendamento", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: /consultas redireciona para /workspace/login");

    await gotoPublicPage(page, "/consultas");

    const planCtas = page.getByRole("link", { name: "Contratar agora" });
    const planCount = await planCtas.count();
    expect(planCount, "/consultas deve listar ao menos um plano").toBeGreaterThan(0);

    const hrefs = await planCtas.evaluateAll((els) =>
      els.map((el) => el.getAttribute("href") ?? ""),
    );
    for (const href of hrefs) {
      expect(href, `todo plano deve ter CTA para o agendamento público: "${href}"`).toMatch(
        /^\/agendar\/\d+$/,
      );
    }
  });

  test("/consultas exibe o preço de cada plano", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: /consultas redireciona para /workspace/login");

    await gotoPublicPage(page, "/consultas");

    const planCtas = page.getByRole("link", { name: "Contratar agora" });
    const planCount = await planCtas.count();
    expect(planCount, "/consultas deve listar ao menos um plano").toBeGreaterThan(0);

    for (const cta of await planCtas.all()) {
      // O preço vive no mesmo container do CTA do plano.
      const card = cta.locator("xpath=..");
      await expect(card, "todo plano deve exibir um preço em reais").toContainText(/R\$\s*\d/);
    }
  });

  test("/consultas mostra o link de dúvida no WhatsApp de cada plano", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: /consultas redireciona para /workspace/login");

    await gotoPublicPage(page, "/consultas");

    const whatsappLinks = page.getByRole("link", { name: /Tirar dúvidas no WhatsApp/i });
    const count = await whatsappLinks.count();
    expect(count, "todo plano deve ter um link de dúvida no WhatsApp").toBeGreaterThan(0);

    for (const link of await whatsappLinks.all()) {
      await expect(link, "o link do plano deve usar wa.me com o número oficial").toHaveAttribute(
        "href",
        new RegExp(`^https://wa\\.me/${WHATSAPP_NUMBER}(\\?|$)`),
      );
    }
  });

  test("/consultas informa as formas de pagamento", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: /consultas redireciona para /workspace/login");

    await gotoPublicPage(page, "/consultas");

    await expect(
      page.getByText("Pix", { exact: true }),
      "deve informar o Pix como forma de pagamento",
    ).toBeVisible();
    await expect(
      page.getByText("Cartão de crédito/débito", { exact: true }),
      "deve informar o cartão como forma de pagamento",
    ).toBeVisible();
    await expect(
      page.getByText("Link de pagamento", { exact: true }),
      "deve informar o link de pagamento como forma de pagamento",
    ).toBeVisible();
  });

  test("/consultas explica o passo a passo do acompanhamento", async ({ page }) => {
    test.skip(pilotMode, "modo piloto ligado: /consultas redireciona para /workspace/login");

    await gotoPublicPage(page, "/consultas");

    await expect(
      page.getByText("1. Entre em contato", { exact: true }),
      "a página deve descrever o primeiro passo do agendamento",
    ).toBeVisible();
    await expect(
      page.getByText("2. Agende sua consulta", { exact: true }),
      "a página deve descrever o segundo passo do agendamento",
    ).toBeVisible();
  });
});
