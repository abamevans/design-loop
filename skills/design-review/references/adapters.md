# Other reviewers

`/design-review` checks the diff, or the paths in `design-loop/BUILD.md`, against your tokens, your accessibility bar, and your copy rules. It does not care which tool wrote the files.

## Always

Run design-review-checks. Record every finding with the file, the line, the severity, the rule, and the fix (the message the checker prints).

From a project, once the package is published:

```bash
npx design-review-checks --format json
```

`--format json` prints one object. `--format github` adds Actions annotations. `--format text` is the default, and it already has the file, the line, the severity, the rule, and the message.

In this repo the bin is `packages/design-review-checks/dist/cli.js` after `npm test` or `npm run build`. `npm run design-review` still runs the TypeScript source.

Put the counts in `LOOP.md`. Put the findings in `design-loop/REVIEW.md`.

## Impeccable

If `.impeccable/` exists, or the Impeccable skill is installed, you may run `npx impeccable detect --json` on the same paths and paste the output under `## Other reviewers`. I have not run that command, so I have not checked the JSON shape. Do not write a parser. Paste what came back, and say if the command failed. `critique` and `audit` are prompts. List them as a recommended next pass. Paste a paragraph and any blocker the person brings back. Do not invent findings.

Its own docs describe exit code 2 for findings and 1 when it could not scan. I have not confirmed those codes from here.

## Other prompt reviewers

Emil Kowalski's review skills and a Design Motion Principles audit are prompts, not programs. If they are installed, name them as a next pass. The result goes under `## Other reviewers` only when you or the person paste it.

## Human pass

Using it, clicking it, tabbing through it, and resizing it is still required. The sign-off records what the signer actually tried. This command does not sign.

## How a later ship step should read this

A design-review-checks blocker stays a blocker. Anything pasted from another reviewer stays in the list for the signer to place. Do not downgrade a blocker to a fast-follow in this file.
