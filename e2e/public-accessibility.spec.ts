import { expect, test, type Page } from "@playwright/test";
import { disableLeadPopup, gotoPublicPage, isPilotMode } from "./support/public-site";

/**
 * Jornada 4: acessibilidade básica das páginas públicas.
 *
 * O que é verificado:
 *  - exatamente um <h1> por página (a hierarquia de títulos não pode duplicar);
 *  - toda <img> tem `alt` não vazio, ou está marcada como decorativa;
 *  - todo link e todo campo de formulário expõe um nome acessível;
 *  - todo botão visível expõe um nome acessível.
 *
 * Observação sobre os botões: no viewport mobile os controles do carrossel do
 * hero (`src/components/HeroSection.tsx`) ficam `display:none` (a classe é
 * `hidden lg:block`), logo não entram na árvore de acessibilidade. No desktop
 * eles aparecem — e o nome acessível é garantido por `aria-label` ("Anterior",
 * "Próximo" e "Ir para o resultado N"), corrigido neste ciclo.
 */

const ROUTES = ["/", "/consultas", "/resultados"] as const;

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

type Route = (typeof ROUTES)[number];

async function assertSingleH1(page: Page, route: Route): Promise<void> {
  await expect(
    page.getByRole("heading", { level: 1 }),
    `${route} deve ter exatamente um <h1>`,
  ).toHaveCount(1);
}

async function assertImagesHaveAlt(page: Page, route: Route): Promise<void> {
  const images = await page.evaluate(() =>
    Array.from(document.querySelectorAll("img")).map((img) => ({
      alt: img.getAttribute("alt"),
      ariaHidden: img.getAttribute("aria-hidden"),
      src: img.getAttribute("src") ?? "",
    })),
  );

  for (const image of images) {
    const hasAlt = typeof image.alt === "string" && image.alt.trim().length > 0;
    const isDecorative = image.ariaHidden === "true";
    expect(
      hasAlt || isDecorative,
      `${route}: imagem sem alt e sem aria-hidden ("${image.src}")`,
    ).toBe(true);
  }
}

async function assertAccessibleNames(
  page: Page,
  route: Route,
  selector: "link" | "button",
): Promise<void> {
  const elements = page.getByRole(selector);
  const count = await elements.count();

  for (const element of await elements.all()) {
    await expect(
      element,
      `${route}: todo <${selector}> precisa de um nome acessível`,
    ).toHaveAccessibleName(/\S/);
  }
}

async function assertFormFieldsHaveAccessibleNames(page: Page, route: Route): Promise<void> {
  const fields = page.locator(
    'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, select',
  );
  const count = await fields.count();

  for (const field of await fields.all()) {
    await expect(
      field,
      `${route}: todo campo de formulário precisa de um nome acessível (label, aria-label ou placeholder)`,
    ).toHaveAccessibleName(/\S/);
  }
}

test.describe("acessibilidade das páginas públicas", () => {
  let pilotMode = false;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    pilotMode = await isPilotMode(page);
    await context.close();
  });

  test.beforeEach(async ({ page }) => {
    await disableLeadPopup(page);
  });

  for (const route of ROUTES) {
    for (const viewport of VIEWPORTS) {
      test(`${route} (${viewport.name}): um único h1 e imagens com alt`, async ({ page }) => {
        test.skip(
          pilotMode,
          "modo piloto ligado: as páginas públicas são substituídas pela landing do SaaS ou redirecionam para /workspace/login",
        );

        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await gotoPublicPage(page, route);

        await assertSingleH1(page, route);
        await assertImagesHaveAlt(page, route);
      });

      test(`${route} (${viewport.name}): links e campos de formulário com nome acessível`, async ({
        page,
      }) => {
        test.skip(
          pilotMode,
          "modo piloto ligado: as páginas públicas são substituídas pela landing do SaaS ou redirecionam para /workspace/login",
        );

        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await gotoPublicPage(page, route);

        await assertAccessibleNames(page, route, "link");
        await assertFormFieldsHaveAccessibleNames(page, route);
      });

      test(`${route} (${viewport.name}): botões com nome acessível`, async ({ page }) => {
        test.skip(
          pilotMode,
          "modo piloto ligado: as páginas públicas são substituídas pela landing do SaaS ou redirecionam para /workspace/login",
        );

        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await gotoPublicPage(page, route);

        await assertAccessibleNames(page, route, "button");
      });
    }
  }
});
