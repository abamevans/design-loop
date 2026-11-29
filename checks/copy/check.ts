import { jsxText, lineOf, stringLiterals } from "../../src/source.ts";
import type { Snippet } from "../../src/source.ts";
import {
  finding,
  type Config,
  type Finding,
  type Guidelines,
  type Rule,
  type Severity,
  type SourceFile,
} from "../../src/types.ts";

// Flags lorem ipsum, placeholder copy, banned phrases, and off-list terminology.
export function runCopy(files: SourceFile[], config: Config, guidelines: Guidelines): Finding[] {
  const rules = config.copy.rules;
  const lorem = ruleById(rules, "lorem-ipsum");
  const placeholder = ruleById(rules, "placeholder-text");
  const banned = ruleById(rules, "banned-phrase");
  const terminology = ruleById(rules, "terminology");
  const findings: Finding[] = [];

  for (const file of files) {
    if (file.path.endsWith(".css")) continue;
    const snippets = [...stringLiterals(file.text), ...jsxText(file.text)].filter(
      (snippet) => snippet.text.trim().length > 0,
    );
    if (lorem) {
      findings.push(
        ...matchPhrases(file, snippets, guidelines.lorem, lorem.severity, lorem.id, (found) => {
          return `Dummy copy "${found}".`;
        }),
      );
    }
    if (placeholder) {
      findings.push(
        ...matchPhrases(
          file,
          snippets,
          guidelines.placeholders,
          placeholder.severity,
          placeholder.id,
          (found) => `Placeholder copy "${found}".`,
        ),
      );
    }
    if (banned) {
      findings.push(
        ...matchPhrases(file, snippets, guidelines.banned, banned.severity, banned.id, (found) => {
          return `Banned phrase "${found}".`;
        }),
      );
    }
    if (terminology) {
      for (const snippet of snippets) {
        for (const term of guidelines.terminology) {
          const at = findPhrase(snippet.text, term.avoid);
          if (at < 0) continue;
          const found = snippet.text.slice(at, at + term.avoid.length);
          findings.push(
            finding(
              terminology.severity,
              "copy",
              terminology.id,
              file.path,
              lineOf(file.text, snippet.start + at),
              `Guideline term is "${term.prefer}". Found "${found}".`,
            ),
          );
        }
      }
    }
  }

  return findings;
}

function matchPhrases(
  file: SourceFile,
  snippets: Snippet[],
  phrases: string[],
  severity: Severity,
  id: string,
  message: (found: string) => string,
): Finding[] {
  const findings: Finding[] = [];
  for (const snippet of snippets) {
    for (const phrase of phrases) {
      const at = findPhrase(snippet.text, phrase);
      if (at < 0) continue;
      const found = snippet.text.slice(at, at + phrase.length);
      findings.push(
        finding(severity, "copy", id, file.path, lineOf(file.text, snippet.start + at), message(found)),
      );
    }
  }
  return findings;
}

function findPhrase(text: string, phrase: string): number {
  const haystack = text.toLowerCase();
  const needle = phrase.toLowerCase();
  if (needle.length === 0 || needle.length > haystack.length) return -1;
  let from = 0;
  while (from <= haystack.length - needle.length) {
    const at = haystack.indexOf(needle, from);
    if (at < 0) return -1;
    const before = at === 0 ? "" : (haystack[at - 1] ?? "");
    const after = haystack[at + needle.length] ?? "";
    if (!isWord(before) && !isWord(after)) return at;
    from = at + needle.length;
  }
  return -1;
}

function isWord(character: string): boolean {
  return character.length > 0 && /[A-Za-z0-9_]/.test(character);
}

function ruleById(rules: Rule[], id: string): Rule | undefined {
  return rules.find((rule) => rule.id === id);
}
