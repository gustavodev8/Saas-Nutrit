import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * SEC-5 — Content-Security-Policy sem `script-src 'unsafe-inline'`.
 *
 * Remover `'unsafe-inline'` de `script-src` so e seguro se NENHUM script
 * inline e NENHUM handler inline existirem no codigo servido. Este teste
 * e de CONTRATO sobre o fonte: le `vercel.json` e o codigo em `src/` e
 * falha se a diretiva regredir ou se um script/handler inline aparecer.
 */

const ROOT = process.cwd();
const SRC = join(ROOT, "src");
const UI_DIR = join("src", "components", "ui");

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "node_modules") continue;
      walk(full, out);
    } else if (/\.tsx?$/.test(entry)) {
      out.push(full);
    }
  }
  return out;
}

const FILES = walk(SRC);

function cspDirectives(): Record<string, string> {
  const config = JSON.parse(readFileSync(join(ROOT, "vercel.json"), "utf8")) as {
    headers: Array<{ headers: Array<{ key: string; value: string }> }>;
  };
  const header = config.headers
    .flatMap((h) => h.headers)
    .find((h) => h.key === "Content-Security-Policy");
  expect(header, "vercel.json precisa ter o header Content-Security-Policy").toBeDefined();

  const map: Record<string, string> = {};
  for (const part of header!.value.split(";")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const space = trimmed.indexOf(" ");
    if (space === -1) map[trimmed] = "";
    else map[trimmed.slice(0, space)] = trimmed.slice(space + 1);
  }
  return map;
}

describe("SEC-5 — CSP sem script inline", () => {
  it("script-src nao permite 'unsafe-inline'", () => {
    const directives = cspDirectives();
    expect(directives["script-src"]).toBeDefined();
    expect(directives["script-src"]).not.toContain("'unsafe-inline'");
  });

  it("style-src mantem 'unsafe-inline' (React usa style inline)", () => {
    const directives = cspDirectives();
    expect(directives["style-src"]).toContain("'unsafe-inline'");
  });

  it("script-src mantem os hosts do SDK do Mercado Pago", () => {
    const directives = cspDirectives();
    expect(directives["script-src"]).toContain("https://sdk.mercadopago.com");
    expect(directives["script-src"]).toContain("https://http2.mlstatic.com");
  });

  it("as outras diretivas de seguranca permanecem", () => {
    const directives = cspDirectives();
    expect(directives["default-src"]).toBe("'self'");
    expect(directives["object-src"]).toBe("'none'");
    expect(directives["frame-ancestors"]).toBe("'none'");
    expect(directives["base-uri"]).toBe("'self'");
  });

  it("nenhum <script> inline no codigo-fonte", () => {
    const offenders: string[] = [];

    for (const file of FILES) {
      const rel = file.slice(ROOT.length + 1);
      if (rel.includes(UI_DIR)) continue;
      if (rel.endsWith(".test.ts") || rel.endsWith(".test.tsx")) continue;

      const source = readFileSync(file, "utf8");
      // Comentarios mencionam o padrao removido — remove antes de varrer.
      const code = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
      // <script ...> sem src = script inline. O JSON-LD do index.html e
      // dado, nao codigo, e vive fora de src/.
      if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(code)) {
        offenders.push(rel);
      }
    }

    expect(
      offenders,
      `Script inline encontrado (bloqueado por script-src sem 'unsafe-inline'):\n${offenders.join("\n")}`,
    ).toEqual([]);
  });

  it("nenhum handler de atributo inline (onclick=, onerror=, onload=)", () => {
    const offenders: string[] = [];
    // Atributos HTML de evento. Nao confundir com props React (onClick=).
    const inlineHandler =
      /\son(?:click|error|load|mouseover|submit|change|focus|blur|keydown|keyup)\s*=\s*"/i;

    for (const file of FILES) {
      const rel = file.slice(ROOT.length + 1);
      if (rel.includes(UI_DIR)) continue;
      if (rel.endsWith(".test.ts") || rel.endsWith(".test.tsx")) continue;

      const source = readFileSync(file, "utf8");
      const code = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
      // Procura o atributo dentro de uma string HTML (template literal).
      for (const match of code.matchAll(/`[\s\S]*?`/g)) {
        if (inlineHandler.test(match[0])) {
          offenders.push(rel);
          break;
        }
      }
    }

    expect(offenders, `Handler inline encontrado:\n${offenders.join("\n")}`).toEqual([]);
  });

  it("index.html so tem script inline de dados (JSON-LD), que a CSP nao bloqueia", () => {
    const html = readFileSync(join(ROOT, "index.html"), "utf8");
    const scripts = [...html.matchAll(/<script\b[^>]*>/gi)].map((m) => m[0]);

    expect(scripts.length).toBeGreaterThan(0);

    for (const tag of scripts) {
      const isDataBlock = /type=["']application\/ld\+json["']/i.test(tag);
      const hasSrc = /\bsrc=/.test(tag);
      // `script-src` so se aplica a script com MIME type JavaScript, "module"
      // ou "importmap". Um data block (JSON-LD) nao e bloqueado (CSP3,
      // "Should element be blocked a priori").
      expect(
        isDataBlock || hasSrc,
        `Script inline executavel no index.html: ${tag}`,
      ).toBe(true);
    }
  });
});
