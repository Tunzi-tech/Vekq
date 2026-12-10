# Ekqio — Architecture Foundation

## 1. Architectural direction

The initial recommendation is a **modular monolith**: one deployable application with clearly separated product domains.

This keeps the first version understandable and economical to build while preserving boundaries that could support independent services later if real scale or operational needs justify them.

The technology stack is not finalized. Nuxt/Vue and Next.js remain candidates for the application layer. Backend, hosting, and storage choices should be confirmed before implementation.

## 2. Main domain boundaries

- **Identity and access:** account authentication, Person records, sessions, and authorization.
- **Characters:** Character ownership, identity type, public profile, settings, and lifecycle.
- **Stories and media:** story drafts, publication, visibility, media metadata, and archival behavior.
- **Listening and discovery:** story discovery, listening history, saved stories, and relevance signals. Listening duration must not be treated as proof of comprehension.
- **Responses:** acknowledgments, reflections, shared experiences, questions, guidance, and voice responses.
- **Discussions:** story discussions, character discussions, membership, messages, and discussion lifecycle.
- **Relationships:** following or connecting with Characters, subject to their privacy settings.
- **Safety and moderation:** reports, blocks, moderation actions, consent records, and safety enforcement.
- **Notifications:** notification delivery and user preferences.

## 3. Conceptual ownership model

The central relationship is:

Person → Character → Stories, Discussions, Relationships, and History

A Person owns Characters. A Character authors Stories and may host ongoing discussions. Other people participate through their own authorized identities.

The internal owner relationship must never be exposed by default through public Character APIs.

## 4. Conceptual data domains

The following is a planning map, not a finalized SQL schema.

- **People:** persons, person_private_data
- **Characters:** characters, character_profiles, character_settings
- **Stories:** stories, story_media, story_intentions
- **Listening:** listening_sessions, listening_history, saved_stories
- **Responses:** responses, response_media, response_reactions
- **Discussions:** discussions, discussion_members, discussion_messages
- **Relationships:** character_relationships, character_followers
- **Notifications:** notifications, notification_preferences
- **Safety:** reports, blocks, moderation_actions, consent_records

Names, constraints, indexes, enums, and foreign keys should be finalized through explicit schema design before migrations are written.

## 5. Authorization and privacy

Authorization must be enforced on the server and, where applicable, at the database layer.

Every protected operation should validate:

1. The authenticated Person.
2. The requested Character and its real owner.
3. The Story or Discussion involved.
4. The resource's visibility.
5. The participant's membership and role.
6. The owner's current participation settings.
7. Any applicable block, report, moderation, or consent restrictions.

A public Character identity is not permission to reveal its owner's account identity. Client-side hiding is not sufficient security.

## 6. Media handling

Media files should be stored in object storage, while the database stores metadata and ownership relationships.

The design should consider private versus public media access, signed or otherwise access-controlled URLs where needed, upload validation and size limits, audio playback and optional transcripts, consent and removal workflows, and moderation and abuse reporting.

## 7. API direction

A versioned API is recommended, with a provisional base path of `/api/v1`.

Illustrative resource groups:

- `/characters`
- `/stories`
- `/stories/:id/responses`
- `/stories/:id/listen`
- `/discussions`
- `/characters/:id/follow`

These are conceptual examples, not finalized endpoint contracts. Request and response schemas, error formats, pagination, idempotency, and authorization rules must be specified before implementation.

## 8. Technical principles

- Keep domain boundaries clear.
- Keep private account data separate from public Character profiles.
- Enforce authorization server-side.
- Treat media as protected user content.
- Make important actions auditable.
- Design deletion and archival behavior explicitly.
- Avoid premature microservices and unnecessary infrastructure.
- Add automated tests for ownership, visibility, and permission boundaries.

## 9. Decisions still open

- Frontend framework and application structure.
- Backend framework and API implementation style.
- Authentication provider.
- Database and row-level security strategy.
- Object storage and media processing.
- Hosting, deployment, and environment strategy.
- Analytics and discovery implementation.
