import path from "node:path";
import { pathToFileURL } from "node:url";

import { runAccessibility } from "../checks/accessibility/check.ts";
import { runCopy } from "../checks/copy/check.ts";
import { runDesignSystem } from "../checks/design-system/check.ts";
import { applyBaseline, loadBaseline, saveBaseline } from "./baseline.ts";
import { loadConfig } from "./config.ts";
import { ReviewError } from "./errors.ts";
import { collectFiles } from "./files.ts";
import { loadGuidelines } from "./guidelines.ts";
import { initProject } from "./init.ts";
import { orderedFindings, report, uniqueFindings } from "./report.ts";
import { loadTokens } from "./tokens.ts";
import type { Finding, Severity, SourceFile } from "./types.ts";

const USAGE = `Usage: design-review-checks [init]
       design-review-checks [--config design-review.config.yml]
       design-review-checks [--update-baseline [file]]
       design-review-checks [--baseline [file]]
       design-review-checks [--format text|github|json]

init writes design-review.config.yml, tokens.css, and guidelines.yml
when they are missing. It does not overwrite a file you already have.

--format text is the default. github adds Actions annotations.
json prints one object on stdout.`;

export interface Evaluation {
  files: SourceFile[];
  findings: Finding[];
  reported: Finding[];
  suppressed: number;
  failed: boolean;
  recorded: boolean;
  baselinePath: string | null;
  baselineDisplay: string | null;
  failOn: Severity;
}

export function evaluate(cwd: string, argv: string[]): Evaluation {
  const configFlag = argv.indexOf("--config");
  const configArg = configFlag >= 0 ? argv[configFlag + 1] : "design-review.config.yml";
  if (!configArg || configArg.startsWith("-")) throw new ReviewError("Pass a file after --config.");

  const update = readOption(argv, "--update-baseline");
  const baseline = readOption(argv, "--baseline");
  const config = loadConfig(path.resolve(cwd, configArg));
  const tokens = loadTokens(
    config.designSystem.tokensPath,
    config.designSystem.tokensDisplay,
    config.designSystem.prefixes,
  );
  const guidelines = loadGuidelines(config.copy.guidelinesPath, config.copy.guidelinesDisplay);
  const files = collectFiles(config, cwd);
  const findings = [
    ...runDesignSystem(files, config, tokens),
    ...runAccessibility(files, config, tokens),
    ...runCopy(files, config, guidelines),
  ];

  if (!update.present && !baseline.present) {
    return {
      files,
      findings,
      reported: findings,
      suppressed: 0,
      failed: fails(findings, config.failOn),
      recorded: false,
      baselinePath: null,
      baselineDisplay: null,
      failOn: config.failOn,
    };
  }

  const baselinePath = resolveBaselinePath(cwd, config.path, update.value ?? baseline.value);
  const baselineDisplay = displayPath(cwd, baselinePath);
  if (update.present) {
    saveBaseline(baselinePath, findings);
    return {
      files,
      findings,
      reported: findings,
      suppressed: 0,
      failed: false,
      recorded: true,
      baselinePath,
      baselineDisplay,
      failOn: config.failOn,
    };
  }

  const loaded = loadBaseline(baselinePath, baselineDisplay);
  const applied = applyBaseline(findings, loaded);
  return {
    files,
    findings,
    reported: applied.fresh,
    suppressed: applied.suppressed,
    failed: fails(applied.fresh, config.failOn),
    recorded: false,
    baselinePath,
    baselineDisplay,
    failOn: config.failOn,
  };
}

export function cli(argv: string[]): number {
  if (argv.includes("--help") || argv.includes("-h")) {
    console.log(USAGE);
    return 0;
  }

  const major = Number(process.versions.node.split(".")[0]);
  if (!Number.isFinite(major) || major < 20) {
    throw new ReviewError("design-review-checks needs Node 20 or newer.");
  }

  if (argv[0] === "init") {
    initProject(process.cwd());
    return 0;
  }

  const formatFlag = readOption(argv, "--format");
  if (
    formatFlag.present &&
    (formatFlag.value === null || !["text", "github", "json"].includes(formatFlag.value))
  ) {
    throw new ReviewError("Pass text, github, or json after --format.");
  }
  const format = formatFlag.value ?? "text";

  const evaluation = evaluate(process.cwd(), argv);
  if (format === "json") {
    const ordered = orderedFindings(evaluation.reported);
    const blockers = ordered.filter((item) => item.severity === "blocker").length;
    console.log(
      JSON.stringify(
        {
          failed: evaluation.failed,
          blockers,
          warnings: ordered.length - blockers,
          suppressed: evaluation.suppressed,
          recorded: evaluation.recorded,
          findings: ordered.map((item) => ({
            file: item.file,
            line: item.line,
            severity: item.severity,
            rule: item.rule,
            message: item.message,
          })),
        },
        null,
        2,
      ),
    );
    return evaluation.failed ? 1 : 0;
  }

  const failed = report(evaluation.files, evaluation.reported, evaluation.failOn, {
    baseline: evaluation.baselineDisplay,
    suppressed: evaluation.suppressed,
    recorded: evaluation.recorded,
    github: format === "github",
  });
  return failed ? 1 : 0;
}

function readOption(argv: string[], name: string): { present: boolean; value: string | null } {
  const index = argv.indexOf(name);
  if (index < 0) return { present: false, value: null };
  const next = argv[index + 1];
  if (next === undefined || next.startsWith("-")) return { present: true, value: null };
  return { present: true, value: next };
}

function resolveBaselinePath(cwd: string, configPath: string, given: string | null): string {
  if (given) return path.resolve(cwd, given);
  return path.join(path.dirname(configPath), "design-review.baseline.json");
}

function displayPath(cwd: string, absolute: string): string {
  const relative = path.relative(cwd, absolute);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return absolute;
  return relative.split(path.sep).join("/");
}

function fails(findings: Finding[], failOn: Severity): boolean {
  const unique = uniqueFindings(findings);
  if (failOn === "warn") return unique.length > 0;
  return unique.some((item) => item.severity === "blocker");
}

function isDirectRun(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  return import.meta.url === pathToFileURL(path.resolve(entry)).href;
}

if (isDirectRun()) {
  try {
    process.exit(cli(process.argv.slice(2)));
  } catch (error) {
    if (error instanceof ReviewError) {
      console.error(error.message);
    } else if (error instanceof Error) {
      console.error(error.stack ?? error.message);
    } else {
      console.error(String(error));
    }
    process.exit(2);
  }
}
