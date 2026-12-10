# Paste-in GitHub Action

Once `design-review-checks` is on npm, a product repo can fail a pull request with three lines:

```yaml
- uses: actions/checkout@v4
- uses: actions/setup-node@v4
- run: npx design-review-checks --baseline --format github
```

Drop `--baseline` when the tree is already clean and every blocker should fail. Exit code 1 fails the job. Exit code 0 passes. Warnings print either way.

`setup-node` with no version uses the Node that is already on the runner. GitHub's ubuntu-latest image readme for 8 Dec 2026 lists Node 24 as that default. The image before it defaulted to Node 22. This package asks for Node 20 or newer, because the published files are compiled JavaScript. I have not run these three lines on a GitHub-hosted runner. I did run the same bin from a local install of the packed tarball, on Node 20, 22, and 24, and a planted raw hex failed the run.

`design-review-checks init` writes a config, a starter `tokens.css`, and `guidelines.yml` when those files are missing.
