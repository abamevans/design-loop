import type { Finding, Severity, SourceFile } from "./types.ts";

export function report(files: SourceFile[], findings: Finding[], failOn: Severity): boolean {
  const ordered = dedupe(findings).sort(byLocation);
  const blockers = ordered.filter((item) => item.severity === "blocker").length;
  const warnings = ordered.length - blockers;
  const failed = failOn === "warn" ? ordered.length > 0 : blockers > 0;

  console.log("design-review");
  console.log(`Scanned ${count(files.length, "file")}.`);
  console.log("");

  if (ordered.length === 0) {
    console.log("No findings.");
  } else {
    let current = "";
    for (const item of ordered) {
      if (item.file !== current) {
        if (current.length > 0) console.log("");
        current = item.file;
        console.log(item.file);
      }
      const line = String(item.line).padStart(4, " ");
      console.log(`  ${paint(item.severity, item.severity.padEnd(7, " "))}  ${line}  ${item.rule}`);
      console.log(`           ${item.message}`);
    }
  }

  console.log("");
  console.log(`${count(blockers, "blocker")}, ${count(warnings, "warning")}.`);
  if (failed) {
    console.log(
      failOn === "blocker"
        ? "Pass failed. One blocker fails the pass."
        : "Pass failed. Warnings fail the pass.",
    );
  } else {
    console.log("Pass.");
  }

  if (process.env.GITHUB_ACTIONS === "true") {
    for (const item of ordered) annotate(item);
  }

  return failed;
}

function dedupe(findings: Finding[]): Finding[] {
  const seen = new Set<string>();
  const unique: Finding[] = [];
  for (const item of findings) {
    const key = `${item.file}:${item.line}:${item.rule}:${item.message}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }
  return unique;
}

function byLocation(a: Finding, b: Finding): number {
  const severity = (a.severity === "blocker" ? 0 : 1) - (b.severity === "blocker" ? 0 : 1);
  return (
    a.file.localeCompare(b.file) ||
    a.line - b.line ||
    severity ||
    a.rule.localeCompare(b.rule) ||
    a.message.localeCompare(b.message)
  );
}

function annotate(item: Finding): void {
  const kind = item.severity === "blocker" ? "error" : "warning";
  const file = escapeAnnotation(item.file);
  const title = escapeAnnotation(item.rule);
  const message = escapeAnnotation(item.message);
  console.log(`::${kind} file=${file},line=${item.line},title=${title}::${message}`);
}

function escapeAnnotation(value: string): string {
  return value.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
}

function count(amount: number, noun: string): string {
  return `${amount} ${noun}${amount === 1 ? "" : "s"}`;
}

function paint(severity: Severity, text: string): string {
  if (!process.stdout.isTTY || process.env.NO_COLOR) return text;
  const code = severity === "blocker" ? "31" : "33";
  return `\u001b[${code}m${text}\u001b[0m`;
}
