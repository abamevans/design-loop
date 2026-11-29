import path from "node:path";

import { runAccessibility } from "../checks/accessibility/check.ts";
import { runCopy } from "../checks/copy/check.ts";
import { runDesignSystem } from "../checks/design-system/check.ts";
import { loadConfig } from "./config.ts";
import { ReviewError } from "./errors.ts";
import { collectFiles } from "./files.ts";
import { loadGuidelines } from "./guidelines.ts";
import { report } from "./report.ts";
import { loadTokens } from "./tokens.ts";

function main(): number {
  const argv = process.argv.slice(2);
  if (argv.includes("--help") || argv.includes("-h")) {
    console.log("Usage: npm run design-review [-- --config design-review.config.yml]");
    return 0;
  }

  const major = Number(process.versions.node.split(".")[0]);
  if (!Number.isFinite(major) || major < 22) {
    throw new ReviewError("design-review needs Node 22 or newer.");
  }

  const configFlag = argv.indexOf("--config");
  const configArg = configFlag >= 0 ? argv[configFlag + 1] : "design-review.config.yml";
  if (!configArg) throw new ReviewError("Pass a file after --config.");

  const cwd = process.cwd();
  const config = loadConfig(path.resolve(cwd, configArg));
  const tokens = loadTokens(config.designSystem.tokensPath, config.designSystem.tokensDisplay);
  const guidelines = loadGuidelines(config.copy.guidelinesPath, config.copy.guidelinesDisplay);
  const files = collectFiles(config, cwd);
  const findings = [
    ...runDesignSystem(files, config, tokens),
    ...runAccessibility(files, config, tokens),
    ...runCopy(files, config, guidelines),
  ];
  return report(files, findings, config.failOn) ? 1 : 0;
}

try {
  process.exit(main());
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
