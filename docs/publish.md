# Publish design-review-checks

I have not published this. The package is ready. The npm name `design-review-checks` was still free on 10 Dec 2026, and so was `design-loop`. Names can be taken between now and the publish. If the unscoped name is gone, publish `@adamevansdesign/design-review-checks` instead and say so in the README.

`packages/interaction-sdk` stays private. The npm name `interaction-sdk` belongs to someone else. Do not publish that package.

## What is in the tarball

`npm pack --dry-run` from `packages/design-review-checks` should list `dist/`, `templates/`, and the files npm always adds (`package.json`, `README.md`, `LICENSE`). It should not list `src/`, `test/`, or `packages/interaction-sdk/`.

The bin is `design-review-checks` at `dist/cli.js`. It needs Node 20 or newer.

## Publish from this machine

1. `cd packages/design-review-checks`
2. `npm test`
3. `npm login` (this is the account with 2FA)
4. `npm publish --access public`

Check the name first with `npm view design-review-checks`. A 404 means it is still free.

## Publish from GitHub with provenance

`.github/workflows/publish.yml` runs when I push a tag named `design-review-checks-v*`, for example `design-review-checks-v0.1.1`. It uses npm's trusted publishing (`id-token: write` and `npm publish --provenance`).

Before the first tag:

1. On npm, open the `design-review-checks` package (the first publish from this machine creates it) and add a trusted publisher for this GitHub repo.
2. The workflow file is the publisher. The tag is the version I mean to ship. The version in `package.json` has to match the release I want on npm. The workflow does not rewrite the version.
3. Push the tag. Watch the workflow. If trusted publishing is not set up yet, the job fails, and nothing is published.

I do not want a long-lived npm token in the repo. Trusted publishing is the path. If I have to use a token once, it is `NODE_AUTH_TOKEN` on the workflow, and I delete it after.
