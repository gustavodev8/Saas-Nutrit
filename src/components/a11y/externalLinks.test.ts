import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const SRC_DIR = join(process.cwd(), "src");

function collectFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...collectFiles(full));
    } else if (/\.tsx?$/.test(entry) && !/\.test\.tsx?$/.test(entry)) {
      files.push(full);
    }
  }
  return files;
}

/**
 * Anchor tags opening in a new tab must carry `rel="noopener noreferrer"`.
 *
 * Without `noopener` the opened document gets a handle on `window.opener` and
 * can navigate this tab away (tabnabbing). `noreferrer` additionally strips
 * the Referer header. This is a source-level regression test because the
 * offending markup is spread across many components.
 */
describe("external links", () => {
  const files = collectFiles(SRC_DIR);

  it("finds source files to scan", () => {
    expect(files.length).toBeGreaterThan(50);
  });

  it("every target=\"_blank\" anchor has rel=\"noopener noreferrer\"", () => {
    const offenders: string[] = [];

    for (const file of files) {
      const source = readFileSync(file, "utf8");
      const lines = source.split("\n");

      lines.forEach((line, index) => {
        if (!line.includes('target="_blank"')) return;

        // The anchor's opening tag may span several lines; scan until the tag closes.
        const block = lines.slice(index, index + 8).join("\n");
        if (!block.includes("rel=")) {
          offenders.push(`${file}:${index + 1} (no rel attribute)`);
          return;
        }

        const relMatch = block.match(/rel=["']([^"']*)["']/);
        if (!relMatch) {
          offenders.push(`${file}:${index + 1} (unparseable rel attribute)`);
          return;
        }

        const rel = relMatch[1].split(/\s+/);
        if (!rel.includes("noopener")) {
          offenders.push(`${file}:${index + 1} (rel="${relMatch[1]}" is missing noopener)`);
        }
        if (!rel.includes("noreferrer")) {
          offenders.push(`${file}:${index + 1} (rel="${relMatch[1]}" is missing noreferrer)`);
        }
      });
    }

    expect(offenders).toEqual([]);
  });
});
