# Ekqio — Initial Technology Decisions

## Confirmed

- **Application framework:** Nuxt 4 with Vue.
- **Language:** TypeScript for Nuxt application and configuration files.
- **Architecture:** Modular monolith.
- **Repository:** `Tunzi-tech/Vekq`.
- **Product name:** Ekqio.

Nuxt 4 is the selected application framework. The initial project scaffold uses the Nuxt 4 application directory convention and keeps dependencies intentionally minimal.

## Deferred decisions

These choices remain open and must be discussed before implementing the corresponding infrastructure:

- Backend and API strategy.
- Authentication provider and account lifecycle.
- Database and authorization model.
- Media and file storage.
- Hosting and deployment.
- UI component system and final visual language.

## Development principles

- Keep the first application runnable with a minimal dependency set.
- Build the social platform in small, reviewable increments.
- Keep Characters, Content, Relationships, and Communities as distinct product domains.
- Keep private account ownership separate from public Character identity.
- Do not add a backend provider, UI framework, or third-party service before its role is understood and agreed.

## Local requirements

Use a currently supported Node.js LTS release compatible with Nuxt 4. Install dependencies with the package manager selected by the project contributor, then run:

```bash
npm install
npm run dev
```

The development server opens at `http://localhost:3000`.

For a production build:

```bash
npm run build
npm run preview
```
