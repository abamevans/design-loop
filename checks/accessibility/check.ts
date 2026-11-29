import { contrastRatio } from "../../src/color.ts";
import { jsxTags, readAttributes, staticString, tagStyleDeclarations } from "../../src/source.ts";
import type { Tag } from "../../src/source.ts";
import { resolveColor, type TokenSet } from "../../src/tokens.ts";
import { finding, type Config, type Finding, type Rule, type SourceFile } from "../../src/types.ts";

const LABELED = new Set(["input", "textarea", "select"]);
const SKIP_INPUT = new Set(["hidden", "submit", "button", "reset"]);

// Static checks in the spirit of axe-core and eslint-plugin-jsx-a11y.
export function runAccessibility(files: SourceFile[], config: Config, tokens: TokenSet): Finding[] {
  const rules = config.accessibility.rules;
  const label = ruleById(rules, "missing-label");
  const alt = ruleById(rules, "missing-alt");
  const clickable = ruleById(rules, "clickable-div");
  const contrast = ruleById(rules, "contrast");
  const minRatio = contrast?.minRatio ?? 4.5;
  const findings: Finding[] = [];

  for (const file of files) {
    if (!isMarkup(file.path)) continue;
    const tags = jsxTags(file.text);
    const linkedIds = forTargets(tags);

    for (const tag of tags) {
      const name = tag.name.toLowerCase();
      if (label && needsLabel(tag) && !hasAccessibleName(tag, linkedIds)) {
        findings.push(
          finding(
            label.severity,
            "accessibility",
            label.id,
            file.path,
            tag.line,
            `${controlName(tag)} has no label. Use a <label>, aria-label, or aria-labelledby.`,
          ),
        );
      }

      if (alt && needsAlt(tag) && !hasAlt(tag)) {
        findings.push(
          finding(
            alt.severity,
            "accessibility",
            alt.id,
            file.path,
            tag.line,
            "Image has no alt text. Add alt, or alt=\"\" if the image is decorative.",
          ),
        );
      }

      if (clickable && (name === "div" || name === "span") && hasAttribute(tag, "onClick")) {
        findings.push(
          finding(
            clickable.severity,
            "accessibility",
            clickable.id,
            file.path,
            tag.line,
            `${name} has onClick. Use a button.`,
          ),
        );
      }

      if (contrast) {
        const pair = colorPair(file.text, tag, tokens);
        if (!pair) continue;
        const ratio = contrastRatio(pair.foreground.hex, pair.background.hex);
        if (ratio === null || ratio >= minRatio) continue;
        findings.push(
          finding(
            contrast.severity,
            "accessibility",
            contrast.id,
            file.path,
            pair.foreground.line,
            `${pair.foreground.raw} on ${pair.background.raw} is ${ratio.toFixed(2)}:1. Minimum is ${minRatio}:1.`,
          ),
        );
      }
    }
  }

  return findings;
}

function needsLabel(tag: Tag): boolean {
  const name = tag.name.toLowerCase();
  if (!LABELED.has(name)) return false;
  if (name !== "input") return true;
  const type = inputType(tag);
  return type !== "image" && !SKIP_INPUT.has(type);
}

function needsAlt(tag: Tag): boolean {
  const name = tag.name.toLowerCase();
  return name === "img" || (name === "input" && inputType(tag) === "image");
}

function hasAlt(tag: Tag): boolean {
  if (!hasAttribute(tag, "alt")) return false;
  const text = staticString(attributeRaw(tag, "alt"));
  if (text === null) return true;
  return text.length === 0 || text.trim().length > 0;
}

function hasAccessibleName(tag: Tag, linkedIds: Set<string>): boolean {
  if (tag.ancestors.some((name) => name.toLowerCase() === "label")) return true;
  if (hasText(tag, "aria-label") || hasText(tag, "aria-labelledby")) return true;
  const id = staticString(attributeRaw(tag, "id"));
  return id !== null && id.length > 0 && linkedIds.has(id);
}

function hasText(tag: Tag, name: string): boolean {
  if (!hasAttribute(tag, name)) return false;
  const text = staticString(attributeRaw(tag, name));
  if (text === null) return true;
  return text.trim().length > 0;
}

function forTargets(tags: Tag[]): Set<string> {
  const ids = new Set<string>();
  for (const tag of tags) {
    for (const name of ["htmlFor", "for"]) {
      const value = staticString(attributeRaw(tag, name));
      if (value) ids.add(value);
    }
  }
  return ids;
}

function colorPair(source: string, tag: Tag, tokens: TokenSet) {
  let foreground: { raw: string; hex: string; line: number } | null = null;
  let background: { raw: string; hex: string; line: number } | null = null;
  for (const declaration of tagStyleDeclarations(source, tag)) {
    const property = declaration.property.replace(/-/g, "").toLowerCase();
    const resolved = resolveColor(declaration.value, tokens);
    if (!resolved) continue;
    if (property === "color") foreground = { ...resolved, line: declaration.line };
    if (property === "background" || property === "backgroundcolor") {
      background = { ...resolved, line: declaration.line };
    }
  }
  if (!foreground || !background) return null;
  return { foreground, background };
}

function inputType(tag: Tag): string {
  return (staticString(attributeRaw(tag, "type")) ?? "text").toLowerCase();
}

function controlName(tag: Tag): string {
  const name = tag.name.toLowerCase();
  if (name !== "input") return name;
  return `${inputType(tag)} input`;
}

function attributeRaw(tag: Tag, name: string): string | null {
  const found = readAttributes(tag.attributes).find(
    (attr) => attr.name.toLowerCase() === name.toLowerCase(),
  );
  return found ? found.value : null;
}

function hasAttribute(tag: Tag, name: string): boolean {
  return readAttributes(tag.attributes).some((attr) => attr.name.toLowerCase() === name.toLowerCase());
}

function isMarkup(filePath: string): boolean {
  return filePath.endsWith(".tsx") || filePath.endsWith(".jsx") || filePath.endsWith(".html");
}

function ruleById(rules: Rule[], id: string): Rule | undefined {
  return rules.find((rule) => rule.id === id);
}
