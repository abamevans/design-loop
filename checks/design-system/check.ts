import { colorLiterals, lengthLiterals } from "../../src/color.ts";
import { cssDeclarations, jsxTags, styleDeclarations } from "../../src/source.ts";
import type { TokenSet } from "../../src/tokens.ts";
import { finding, type Config, type Finding, type Rule, type SourceFile } from "../../src/types.ts";

const SPACING = new Set([
  "padding",
  "paddingtop",
  "paddingright",
  "paddingbottom",
  "paddingleft",
  "paddinginline",
  "paddingblock",
  "paddinginlinestart",
  "paddinginlineend",
  "margin",
  "margintop",
  "marginright",
  "marginbottom",
  "marginleft",
  "margininline",
  "marginblock",
  "gap",
  "rowgap",
  "columngap",
  "inset",
  "insetinline",
  "insetblock",
  "top",
  "right",
  "bottom",
  "left",
]);

const FONT_SIZE = new Set(["fontsize", "font"]);

// Flags hard-coded color, spacing, and font-size, and JSX tags outside the allow list.
export function runDesignSystem(
  files: SourceFile[],
  config: Config,
  tokens: TokenSet,
): Finding[] {
  const rules = config.designSystem.rules;
  const findings: Finding[] = [];
  const color = ruleById(rules, "hardcoded-color");
  const spacing = ruleById(rules, "hardcoded-spacing");
  const fontSize = ruleById(rules, "hardcoded-font-size");
  const unknown = ruleById(rules, "unknown-component");
  const allow = new Set(unknown?.allow ?? []);

  for (const file of files) {
    if (color || spacing || fontSize) {
      for (const declaration of declarations(file)) {
        if (declaration.property.startsWith("--")) continue;
        const property = normalize(declaration.property);
        if (color) {
          for (const literal of colorLiterals(declaration.value)) {
            const token = literal.hex ? tokens.color.get(literal.hex) : undefined;
            const message = token
              ? `${literal.raw} is hard-coded. Use var(${token}).`
              : `${literal.raw} is hard-coded. It is not in ${tokens.display}.`;
            findings.push(
              finding(color.severity, "design-system", color.id, file.path, declaration.line, message),
            );
          }
        }
        if (spacing && SPACING.has(property)) {
          for (const length of lengthLiterals(declaration.value)) {
            findings.push(
              finding(
                spacing.severity,
                "design-system",
                spacing.id,
                file.path,
                declaration.line,
                lengthMessage(length, tokens.spacing.get(length), "spacing", tokens.display),
              ),
            );
          }
        }
        if (fontSize && FONT_SIZE.has(property)) {
          for (const length of lengthLiterals(declaration.value)) {
            findings.push(
              finding(
                fontSize.severity,
                "design-system",
                fontSize.id,
                file.path,
                declaration.line,
                lengthMessage(length, tokens.font.get(length), "font-size", tokens.display),
              ),
            );
          }
        }
      }
    }

    if (unknown && isJsx(file.path)) {
      for (const tag of jsxTags(file.text)) {
        if (!/^[A-Z]/.test(tag.name) || allow.has(tag.name)) continue;
        findings.push(
          finding(
            unknown.severity,
            "design-system",
            unknown.id,
            file.path,
            tag.line,
            `${tag.name} is not a known component.`,
          ),
        );
      }
    }
  }

  return findings;
}

function declarations(file: SourceFile) {
  if (file.path.endsWith(".css")) return cssDeclarations(file.text);
  if (isJsx(file.path)) return styleDeclarations(file.text);
  return [];
}

function lengthMessage(
  length: string,
  token: string | undefined,
  kind: string,
  display: string,
): string {
  if (token) return `${length} is hard-coded. Use var(${token}).`;
  return `${length} is hard-coded. It is not a ${kind} token in ${display}.`;
}

function normalize(property: string): string {
  return property.replace(/-/g, "").toLowerCase();
}

function isJsx(filePath: string): boolean {
  return filePath.endsWith(".tsx") || filePath.endsWith(".jsx");
}

function ruleById(rules: Rule[], id: string): Rule | undefined {
  return rules.find((rule) => rule.id === id);
}
