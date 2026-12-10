import path from "node:path";
import { fileURLToPath } from "node:url";

import type { TokenSet } from "../src/tokens.ts";
import type { Config, SourceFile, TokenPrefixes } from "../src/types.ts";

export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function source(filePath: string, text: string): SourceFile {
  return { path: filePath, text };
}

export function prefixes(partial: Partial<TokenPrefixes> = {}): TokenPrefixes {
  return { color: [], spacing: [], fontSize: [], radius: [], ...partial };
}

export function tokens(partial: Partial<TokenSet> = {}): TokenSet {
  return {
    display: "tokens.css",
    color: new Map(),
    spacing: new Map(),
    font: new Map(),
    colorsByName: new Map(),
    radiusPrefixes: ["--radius-", "--radii-", "--rounded-"],
    ...partial,
  };
}

export function baseConfig(theme: string[] = []): Config {
  return {
    path: "/tmp/design-review.config.yml",
    failOn: "blocker",
    scan: {
      roots: ["/tmp"],
      extensions: new Set([".tsx", ".jsx", ".html", ".css"]),
      ignore: [],
    },
    designSystem: {
      tokensPath: "/tmp/tokens.css",
      tokensDisplay: "tokens.css",
      prefixes: prefixes(),
      theme,
      rules: [
        { id: "hardcoded-color", severity: "blocker" },
        { id: "hardcoded-spacing", severity: "blocker" },
        { id: "hardcoded-font-size", severity: "blocker" },
        {
          id: "unknown-component",
          severity: "warn",
          allow: ["Button", "Text", "Stack", "TextField", "Heading"],
        },
      ],
    },
    accessibility: {
      rules: [
        { id: "missing-label", severity: "blocker" },
        { id: "missing-alt", severity: "blocker" },
        { id: "clickable-div", severity: "blocker" },
        { id: "contrast", severity: "warn", minRatio: 4.5 },
      ],
    },
    copy: {
      guidelinesPath: "/tmp/guidelines.yml",
      guidelinesDisplay: "guidelines.yml",
      rules: [
        { id: "lorem-ipsum", severity: "blocker" },
        { id: "placeholder-text", severity: "warn" },
        { id: "banned-phrase", severity: "blocker" },
        { id: "terminology", severity: "warn" },
      ],
    },
  };
}

export function messages(findings: Array<{ rule: string; message: string }>, rule?: string): string[] {
  return findings.filter((item) => (rule ? item.rule === rule : true)).map((item) => item.message);
}
