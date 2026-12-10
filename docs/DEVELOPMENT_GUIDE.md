# Ekqio — Development Guide

## 1. Current stage

Ekqio is in the foundation and product-design phase. Do not begin major implementation until the first-release scope, architecture, and core permissions have been reviewed.

## 2. Working principles

- Prefer small, understandable changes.
- Avoid refactoring unrelated code.
- Keep product decisions and technical decisions documented.
- Do not introduce a dependency without a clear reason.
- Never commit secrets, API keys, private user data, or production credentials.
- Treat privacy and authorization as requirements, not optional enhancements.

## 3. Repository organization

The documentation currently lives in:

```text
/
├── README.md
└── docs/
    ├── PRODUCT_FOUNDATION.md
    ├── ARCHITECTURE.md
    └── DEVELOPMENT_GUIDE.md
```

The application folder structure will be decided after the technology stack is selected.

## 4. Git workflow

The default branch is `main`.

For early documentation work, small direct commits to `main` are acceptable while the repository is being established. Once application development begins, prefer feature branches and reviewed pull requests.

Suggested commit message format:

- `docs: describe story intentions`
- `feat: add character creation`
- `fix: enforce story visibility`
- `test: cover character ownership rules`
- `refactor: isolate discussion domain`

Each commit should represent one clear, reviewable change.

## 5. Before implementation

Confirm these decisions:

1. Frontend framework.
2. Backend and API approach.
3. Authentication and account recovery.
4. Database and authorization strategy.
5. Media storage and delivery.
6. Deployment and environment management.
7. Initial moderation and reporting process.

## 6. Quality expectations

Every feature should be reviewed for correct ownership; correct visibility and participation permissions; privacy leaks between Person and Character identities; accessibility and understandable language; error and empty states; safe handling of user-generated text and media; and automated tests for critical authorization rules.

## 7. Definition of done

A feature is not complete merely because its interface works. It should also have validated permissions, appropriate error handling, relevant tests, and documentation for important behavior.
