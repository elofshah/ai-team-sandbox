# ai-team-sandbox

This public repository is exclusively for synthetic AI agent integration and GitHub security testing. Use fictional inputs and keep project code, real personal or organizational data, and credentials out of the repository.

The TypeScript module exports `sum` for numeric totals and `normalizeLabels` for trimming, lowercasing, and deduplicating synthetic labels in first-seen order.

## Run locally

Use Node.js 24.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run lint
npm run typecheck
npm run build
npm test
```

Sandbox CI runs on pull requests targeting `main` using a standard GitHub-hosted Linux runner, read-only repository access, and a five-minute job timeout.

See [GitHub test scenarios](docs/test-scenarios.md) and the [local verification record](docs/local-verification.md).
