# Ekqio — Architecture Foundation

## 1. Architectural direction

The initial architecture is a **modular monolith**: one deployable application with clearly separated product domains.

This keeps the first version understandable and economical to build while preserving boundaries that could support independent services later if real scale or operational needs justify them.

**Nuxt 4 with Vue is the confirmed application framework. Supabase is the confirmed backend platform.** The initial application uses TypeScript and Nuxt's application directory structure.

## 2. Main domain boundaries

- **Identity and access:** Supabase Auth, Person records, sessions, and authorization.
- **Characters:** Character ownership, identity type, public profile, settings, and lifecycle.
- **Content:** stories, thoughts, questions, media, publication, visibility, and lifecycle.
- **Relationships:** following or connecting with Characters, subject to their privacy settings.
- **Communities:** community identity, membership, governance, discussions, and activities.
- **Safety and moderation:** reports, blocks, moderation actions, consent records, and safety enforcement.
- **Notifications:** notification delivery and user preferences.

These are product boundaries inside the application, not separate deployable services.

## 3. Confirmed backend responsibilities

Supabase provides the initial managed backend:

- **Supabase Auth:** account registration, sign-in, sessions, and account recovery.
- **Supabase PostgreSQL:** structured application data.
- **Row Level Security (RLS):** database-enforced access rules for user-owned and shared data.
- **Supabase Storage:** media files, with access controlled according to each file's visibility and ownership.
- **Supabase Realtime:** selected live updates where the product needs them.

The Nuxt application uses the Nuxt Supabase integration. Public client configuration uses the project's URL and publishable key. Any Supabase secret key is server-only and must never be included in client code or committed to Git.

Ekqio must use its own Supabase project. It must not reuse Si's project, database, authentication users, storage buckets, or authorization policies.

## 4. Conceptual ownership model

The central relationship is:

Person → Characters → Content, Relationships, Communities, and Activity

A Person owns Characters. A Character participates in the social platform through its own public identity. The internal owner relationship must never be exposed by default through public Character APIs.

One Person may own multiple Characters and switch between them. Every Character has its own content, relationships, community participation, and activity history. Authentication and account security remain attached to the Person/account.

## 5. Conceptual data domains

The following is a planning map, not a finalized SQL schema.

- **People:** persons, person_private_data
- **Characters:** characters, character_profiles, character_settings
- **Content:** posts, stories, content_media, content_reactions
- **Relationships:** character_relationships, character_followers
- **Communities:** communities, community_members, community_roles, community_activities
- **Discussions:** discussions, discussion_members, discussion_messages
- **Notifications:** notifications, notification_preferences
- **Safety:** reports, blocks, moderation_actions, consent_records

Names, constraints, indexes, enums, foreign keys, and RLS policies must be finalized through explicit schema design before migrations are written.

## 6. Authorization and privacy

Authorization must be enforced on the server and at the database layer using RLS where appropriate.

Every protected operation should validate:

1. The authenticated Person.
2. The requested Character and its real owner.
3. The resource involved.
4. The resource's visibility.
5. The participant's membership and role.
6. The owner's current participation settings.
7. Any applicable block, report, moderation, or consent restrictions.

A public Character identity is not permission to reveal its owner's account identity. Client-side hiding is not sufficient security.

Every action performed as a Character must explicitly identify the active Character and verify that the authenticated Person owns it or has the relevant authority. RLS policies must protect ownership boundaries even if a user bypasses the interface and calls the database directly.

## 7. Media handling

Supabase Storage will hold media files, while PostgreSQL stores metadata and ownership relationships.

The design must consider private versus public media access, access-controlled URLs where needed, upload validation and size limits, audio playback and optional transcripts, consent and removal workflows, and moderation and abuse reporting.

## 8. API direction

The first version can use Supabase's generated Data API for appropriately protected database operations, together with Nuxt server routes for trusted server-side workflows and application-specific logic.

A versioned Nuxt API may use a base path of `/api/v1` when custom endpoints are needed. Request and response schemas, error formats, pagination, idempotency, and authorization rules must be specified before those endpoints are implemented.

## 9. Technical principles

- Keep domain boundaries clear.
- Keep private account data separate from public Character profiles.
- Enforce authorization at the database and server layers, not only in the interface.
- Treat media as protected user content.
- Make important actions auditable.
- Design deletion and archival behavior explicitly.
- Avoid premature microservices and unnecessary infrastructure.
- Add automated tests for ownership, visibility, and permission boundaries.
- Keep the initial application runnable with a minimal dependency set.
- Never commit credentials or secret keys.

## 10. Confirmed and open technology decisions

### Confirmed

- Application framework: Nuxt 4 with Vue.
- Application language: TypeScript.
- Architecture: modular monolith.
- Backend platform: Supabase.
- Database: Supabase PostgreSQL.
- Authentication: Supabase Auth.
- Media storage: Supabase Storage.
- Live updates: Supabase Realtime when needed.

### Still open

- Exact Person and Character schema.
- Account registration and verification rules.
- Character identity and visibility rules.
- RLS policies and permission matrix.
- Initial media limits and storage policies.
- Hosting and deployment.
- UI component system and final visual language.
- Analytics and discovery implementation.

See [TECH_STACK.md](./TECH_STACK.md) and [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for the implementation setup.
