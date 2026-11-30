# Security policy

## Reporting a vulnerability

Please report security issues privately through GitHub's "Report a vulnerability" button on the Security tab, rather than opening a public issue. You will get a response within a few days.

## Dependency policy

- Production dependencies are kept free of known high and critical advisories (`npm audit --omit=dev`).
- CI fails on any high or critical advisory, including in development tooling.
- Dependabot opens weekly update pull requests for npm packages and GitHub Actions.
- Moderate advisories in development-only tooling that has no upstream fix are tracked and revisited when upstream releases a fix.