# Contributing

Use Node.js 24 and `npm ci` from the root. Keep each change scoped to one behavior and follow the existing JavaScript/function-component conventions.

Run `npm run format`, `npm run lint`, the relevant tests, and affected builds. For changes across UI/API boundaries, run the browser workflow too. Use synthetic data and disposable test databases.

Commit messages follow `<type>(<scope>): <specific action>`, such as `fix(listings): reject stale owner edits`. Describe the problem, implementation, actual checks and limitations in the PR. Do not mark unrun tests as passing. Avoid unrelated lockfile changes, generated build output, real credentials, and unnecessary abstractions.

Keep examples explainable. Comments should clarify invariants and tradeoffs, not restate each line. Document imported/adapted source and preserve its attribution. Keep roadmap ideas separate from implemented features.

## Branch and review discipline

Create a short-lived branch from the latest `main`, using a name such as `feat/campushub-filters`, `fix/api-validation`, or `docs/react-hooks-lab`. Prefer one conceptual change per commit. The repository's `.github/pull_request_template.md` is the review contract: explain the affected project, expected behavior, exact commands, and any check that could not run.

## Full-stack regression expectations

- For route or controller changes, test valid requests, malformed input, missing resources, and authorization failures.
- For ownership-sensitive operations, prove that a user cannot read or mutate another user's listing by changing only a request identifier.
- For persistence changes, run against a disposable MongoDB instance and cover unique-index and atomic-update behavior where relevant.
- For React changes, check keyboard interaction, form feedback, loading/error states, and cleanup of asynchronous work.
- For API/UI contract changes, run the affected browser workflow in addition to isolated unit tests.

The disposable demo account and its known password are intended only for the local loopback demo. Never reuse them in a hosted environment or store real credentials in the repository.
