import { chmodSync, readFileSync, writeFileSync } from "node:fs";

const file = new URL("../dist/cli.js", import.meta.url);
let text = readFileSync(file, "utf8");
if (!text.startsWith("#!")) text = `#!/usr/bin/env node\n${text}`;
writeFileSync(file, text);
chmodSync(file, 0o755);
