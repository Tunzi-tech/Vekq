# Ekqio — Technology Stack

## Confirmed foundation

- **Application framework:** Nuxt 4 with Vue.
- **Language:** TypeScript.
- **Application architecture:** Full-stack Nuxt modular monolith.
- **Backend infrastructure:** Supabase.
- **Database:** Supabase PostgreSQL.
- **Authentication:** Supabase Auth.
- **File and media storage:** Supabase Storage.
- **Database authorization:** PostgreSQL Row Level Security (RLS).
- **Live updates:** Supabase Realtime where needed.
- **Repository:** `Tunzi-tech/Vekq`.

## Responsibility boundaries

### Nuxt — the application

Nuxt owns the application experience and application-specific backend logic:

- Pages, layouts, components, and user interactions.
- Server routes and API endpoints.
- Input validation and application workflows.
- Business rules and orchestration.
- Server-side integration with Supabase.
- Application-level error handling and response shaping.

The first version is a modular monolith: one application with clear domain boundaries, not a collection of microservices.

### Supabase — managed backend infrastructure

Supabase provides:

- PostgreSQL for persistent structured data.
- Auth for account identity, sessions, and recovery.
- RLS for database-enforced access control.
- Storage for images, audio, video, and other files.
- Realtime for selected live updates.

Nuxt server routes will handle trusted workflows and business rules. Direct Supabase client access may be used for suitable operations when database policies safely enforce the required permissions. We should not duplicate the same business rules in multiple layers.

## Identity and privacy boundary

A Person owns the private account and may own multiple Characters. Characters are the social identities used in the platform.

The private Person-to-Character ownership relationship must not be exposed by public Character experiences or APIs by default. Every protected operation must verify the authenticated Person, the active Character, ownership or authority, and the resource's visibility and participation rules.

## Project isolation and secrets

Ekqio must use its **own Supabase project**. It must not reuse Si's Supabase project, database, authentication users, storage buckets, or authorization policies.

- Public client configuration may contain the Supabase project URL and publishable key.
- Secret/service-role keys must remain server-only.
- Never commit credentials, tokens, private keys, or production secrets.
- Keep local environment files out of Git. Provide safe example configuration without real values.

## Current repository scaffold

The repository already contains:

- Nuxt 4 and the Nuxt Supabase module in `package.json`.
- Nuxt configuration in `nuxt.config.ts`.
- The Nuxt application entry in `app/app.vue`.
- The initial homepage in `app/pages/index.vue`.
- Global styling in `app/assets/css/main.css`.

The current scaffold is a starting point, not a completed authentication or data implementation.

## Decisions still open

These require product or security design before implementation:

- Exact Person and Character database schema.
- Registration, verification, and account recovery rules.
- Character identity types and disclosure controls.
- Character visibility and participation settings.
- RLS policies and the permission matrix.
- Media upload limits, access, and moderation policies.
- Hosting, deployment, and production environment management.
- Final UI component system and visual language.

## Local development

Use a supported Node.js LTS release compatible with the installed Nuxt version.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For a production build:

```bash
npm run build
npm run preview
```

## Development principles

- Keep changes small and understandable.
- Preserve the separation between Person accounts and Character identities.
- Keep Characters, Content, Relationships, and Communities as distinct domains.
- Enforce access at the server and database layers, not only in the interface.
- Add dependencies only when they have a clear purpose.
- Test ownership, visibility, and permission boundaries.
- Avoid premature microservices and 3D-world engineering.
