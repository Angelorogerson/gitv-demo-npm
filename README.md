**gitv-demo-npm**

Test data for [GitV](../gitv-platform). This small Express app **intentionally uses outdated dependencies with known vulnerabilities**. Do not use it, do not deploy it.

| Dependency | Version | Kind |
|---|---|---|
| express | 4.17.1 | direct, production |
| lodash | 4.17.20 | direct, production |
| minimist | 1.2.5 | direct, development |
| qs, body-parser, path-to-regexp, cookie, send | via express | indirect, production |

The tag `baseline` marks the vulnerable state. GitV's nightly loop resets the repository to it.

Dependabot security updates are disabled on purpose: fixing the vulnerabilities is GitV's job.

Run: `npm ci && npm test`
