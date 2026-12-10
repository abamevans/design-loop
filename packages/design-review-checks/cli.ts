#!/usr/bin/env node
import { cli } from "./src/run.ts";
import { ReviewError } from "./src/errors.ts";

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
