# Ekqio — Development Guide

## 1. Current stage

The initial Nuxt 4 application scaffold is in the repository. The project has confirmed its full-stack architecture:

- Nuxt 4 with Vue and TypeScript for the application.
- Nuxt server routes for application-specific backend logic.
- Supabase for PostgreSQL, Auth, RLS, Storage, and selected Realtime features.

The next product milestone is the first working Character experience. Before connecting real user data, we will design the Person and Character ownership model and its permissions.

## 2. Working principles

- Prefer small, understandable changes.
- Avoid refactoring unrelated code.
- Keep product decisions and technical decisions documented.
- Do not introduce a dependency without a clear reason.
- Never commit secrets, API keys, private user data, or production credentials.
- Treat privacy and authorization as requirements, not optional enhancements.
- Keep the application runnable as it evolves.

## 3. Repository organization

The repository currently contains:

```text
/
├── app/
│   ├── app.vue
│   ├── assets/
│   │   └── css/
│   │       └── main.css
│   └── pages/
│       └── index.vue
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DEVELOPMENT_GUIDE.md
│   ├── PRODUCT_FOUNDATION.md
│   ├── SOCIAL_PLATFORM_FOUNDATION.md
│   └── TECH_STACK.md
├── nuxt.config.ts
├── package.json
└── README.md
```

New folders should be introduced when a real feature needs them, while keeping domain boundaries clear.

## 4. Git workflow

The default branch is `main`.

During the early scaffold stage, focused commits to `main` are acceptable. As the application grows, use feature branches and reviewed pull requests for larger changes.

Suggested commit message format:

- `docs: describe story intentions`
- `feat: add character creation`
- `fix: enforce story visibility`
- `test: cover character ownership rules`
- `refactor: isolate discussion domain`

Each commit should represent one clear, reviewable change. Do not overwrite unrelated user work.

## 5. Development sequence

1. Establish the Nuxt application scaffold.
2. Design the Person and Character ownership model.
3. Create the dedicated Ekqio Supabase project and configure local environment variables.
4. Define the initial database schema and RLS policies.
5. Implement secure account authentication.
6. Implement Character creation, listing, switching, and editing.
7. Implement Character profiles and visibility settings.
8. Implement the first content publishing flow.
9. Add discovery, relationships, discussions, and communities incrementally.

The first usable milestone should let an authenticated Person create multiple Characters, switch between them, and manage each Character's independent public identity.

## 6. Quality and security expectations

Every feature should be reviewed for:

- Correct account and Character ownership.
- Correct visibility and participation permissions.
- No accidental disclosure between Person and Character identities.
- Server-side validation and safe error handling.
- Accessible, understandable interface language.
- Useful loading, empty, and error states.
- Safe handling of user-generated text and media.
- Automated tests for critical authorization rules.

Database access must be protected with RLS where appropriate. Client-side hiding is not a security boundary. Supabase secret/service-role keys must never be exposed to browser code or committed to Git.

## 7. Definition of done

A feature is not complete merely because its interface works. It should also have validated permissions, appropriate error handling, relevant tests, and documentation for important behavior.
