import { loadEnv, type Plugin } from "vite";

const TITLE = "Nutrit — Seu consultório organizado";
const DESCRIPTION = "Pacientes, agenda, consultas e planos alimentares em um só lugar.";

/** O index.html é o do site legado; no build do SaaS troca título e metadados. */
export function toNutritHtml(html: string): string {
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${TITLE}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, `$1${DESCRIPTION}`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, `$1${TITLE}`)
    .replace(/(<meta name="author" content=")[^"]*/, "$1Nutrit")
    .replace(/\s*<link rel="canonical"[^>]*>/, "")
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
}

export function createSaaSHtmlPlugin({ mode, envDir }: { mode: string; envDir: string }): Plugin {
  const enabled = loadEnv(mode, envDir, "VITE_").VITE_SAAS_PILOT_MODE === "true";
  return {
    name: "nutrit-saas-html",
    transformIndexHtml: (html) => (enabled ? toNutritHtml(html) : html),
  };
}
