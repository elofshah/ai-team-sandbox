# Local verification

The checks below ran against bootstrap commit `ac7b87a848beb4954f9067eb0d59cca950b98cc6` using Node.js 24.22.3 and npm 11.19.1. The verified source and configuration were committed without further edits.

| Command or check | Result |
| --- | --- |
| `npm ci --ignore-scripts --no-audit --no-fund` | Passed |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run build` | Passed |
| `node --test dist/test/*.test.js` | 4 passed, 0 failed |
| `npm test` | 4 passed, 0 failed |
| Workflow YAML and security settings | Checked locally |

GitHub Actions was not triggered during verification.
