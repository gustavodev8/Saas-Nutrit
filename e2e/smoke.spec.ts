import { expect, test } from "@playwright/test";
import { isPilotMode } from "./support/public-site";

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

let pilotMode = false;

test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  pilotMode = await isPilotMode(page);
  await context.close();
});

for (const viewport of viewports) {
  test(`public pages and protected route gates at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });

    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });

    // No modo piloto a home e a landing do SaaS, e `/consultas` e
    // `/resultados` sao redirecionados para `/workspace/login` — as paginas
    // publicas da clinica nao existem nesse regime. A checagem de overflow
    // continua valendo para a landing.
    const publicRoutes = pilotMode ? ["/"] : ["/", "/consultas", "/resultados"];

    for (const route of publicRoutes) {
      await page.goto(route);
      await expect
        .soft(page.locator("#root > *").first(), `${route} should mount the app`)
        .toBeAttached();
      if (route !== "/") {
        await expect
          .soft(page.getByRole("heading", { level: 1 }), `${route} should show its page heading`)
          .toBeVisible();
      }
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
      });
      const dimensions = await page.evaluate(() => ({
        contentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      }));
      expect
        .soft(
          dimensions.contentWidth,
          `${route} should fit its mobile viewport without horizontal overflow`,
        )
        .toBeLessThanOrEqual(dimensions.viewportWidth);
    }

    await page.goto("/admin");
    await expect
      .soft(page, "admin must redirect to login without a session")
      .toHaveURL(/\/admin\/login$/);
    await expect.soft(page.getByRole("heading", { name: "Painel Admin" })).toBeVisible();

    await page.goto("/portal/treinos");
    // No piloto, o gate manda qualquer rota fora da allowlist para
    // `/workspace/login`; fora dele, o guard do portal manda para
    // `/portal/login`.
    await expect
      .soft(page, "portal training must redirect to the login without a session")
      .toHaveURL(pilotMode ? /\/workspace\/login(?:\?|$)/ : /\/portal\/login(?:\?|$)/);

    expect.soft(pageErrors, `uncaught browser errors: ${pageErrors.join(" | ")}`).toEqual([]);
    expect.soft(consoleErrors, `console errors: ${consoleErrors.join(" | ")}`).toEqual([]);
  });
}
