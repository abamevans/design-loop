import type { Finding, Severity, SourceFile } from "./types.ts";

export interface ReportOptions {
  /** Display path of the baseline file. Set when comparing or recording. */
  baseline?: string | null;
  /** Findings already in the baseline, omitted from the list above. */
  suppressed?: number;
  /** True when this run wrote the baseline and must not fail. */
  recorded?: boolean;
  /** Print GitHub Actions annotations even when GITHUB_ACTIONS is unset. */
  github?: boolean;
}

export function uniqueFindings(findings: Finding[]): Finding[] {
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

export function orderedFindings(findings: Finding[]): Finding[] {
  return uniqueFindings(findings).sort(byLocation);
}

export function report(
  files: SourceFile[],
  findings: Finding[],
  failOn: Severity,
  options: ReportOptions = {},
): boolean {
  const ordered = orderedFindings(findings);
  const blockers = ordered.filter((item) => item.severity === "blocker").length;
  const warnings = ordered.length - blockers;
  const comparing = Boolean(options.baseline) && !options.recorded;
  const failed = options.recorded
    ? false
    : failOn === "warn"
      ? ordered.length > 0
      : blockers > 0;

  console.log("design-review");
  console.log(`Scanned ${count(files.length, "file")}.`);
  if (comparing && options.baseline) {
    console.log(`Baseline: ${options.baseline}`);
  }
  console.log("");

  if (ordered.length === 0) {
    console.log(comparing ? "No new findings." : "No findings.");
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
  if (options.recorded && options.baseline) {
    console.log(
      `Recorded ${count(blockers, "blocker")} and ${count(warnings, "warning")} in ${options.baseline}.`,
    );
    console.log("Compare later with --baseline. This run does not fail.");
  } else if (comparing) {
    const kept = options.suppressed ?? 0;
    console.log(
      `${count(blockers, "new blocker")}, ${count(warnings, "new warning")}. ${count(kept, "baseline finding")} kept.`,
    );
    if (failed) {
      console.log(
        failOn === "blocker"
          ? "Pass failed. One new blocker fails the pass."
          : "Pass failed. New warnings fail the pass.",
      );
    } else {
      console.log("Pass.");
    }
  } else {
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
  }

  const annotateNow =
    options.github === true || (!options.recorded && process.env.GITHUB_ACTIONS === "true");
  if (annotateNow) {
    for (const item of ordered) annotate(item);
  }

  return failed;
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
