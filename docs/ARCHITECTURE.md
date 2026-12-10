# Ekqio — Architecture Foundation

## 1. Architectural direction

The initial architecture is a **modular monolith**: one deployable application with clearly separated product domains.

This keeps the first version understandable and economical to build while preserving boundaries that could support independent services later if real scale or operational needs justify them.

**Nuxt 4 with Vue is the confirmed application framework.** The initial scaffold uses TypeScript and Nuxt's application directory structure. Backend, authentication, database, hosting, and storage choices remain open until their responsibilities are designed and agreed.

## 2. Main domain boundaries

- **Identity and access:** account authentication, Person records, sessions, and authorization.
- **Characters:** Character ownership, identity type, public profile, settings, and lifecycle.
- **Stories and media:** story drafts, publication, visibility, media metadata, and archival behavior.
- **Listening and discovery:** story discovery, listening history, saved stories, and relevance signals. Listening duration must not be treated as proof of comprehension.
- **Responses:** acknowledgments, reflections, shared experiences, questions, guidance, and voice responses.
- **Discussions:** story discussions, character discussions, membership, messages, and discussion lifecycle.
- **Relationships:** following or connecting with Characters, subject to their privacy settings.
- **Communities:** community identity, membership, governance, discussions, and activities.
- **Safety and moderation:** reports, blocks, moderation actions, consent records, and safety enforcement.
- **Notifications:** notification delivery and user preferences.

## 3. Conceptual ownership model

The central relationship is:

Person → Characters → Content, Discussions, Relationships, Communities, and Activity

A Person owns Characters. A Character participates in the social platform through its own public identity. The internal owner relationship must never be exposed by default through public Character APIs.

One Person may own multiple Characters and switch between them. Every Character has its own content, relationships, community participation, and activity history. Authentication and account security remain attached to the Person/account.

## 4. Conceptual data domains

The following is a planning map, not a finalized SQL schema.

- **People:** persons, person_private_data
- **Characters:** characters, character_profiles, character_settings
- **Content:** posts, stories, content_media, content_reactions
- **Discussions:** discussions, discussion_members, discussion_messages
- **Relationships:** character_relationships, character_followers
- **Communities:** communities, community_members, community_roles, community_activities
- **Notifications:** notifications, notification_preferences
- **Safety:** reports, blocks, moderation_actions, consent_records

Names, constraints, indexes, enums, and foreign keys should be finalized through explicit schema design before migrations are written.

## 5. Authorization and privacy

Authorization must be enforced on the server and, where applicable, at the database layer.

Every protected operation should validate:

1. The authenticated Person.
2. The requested Character and its real owner.
3. The resource involved.
4. The resource's visibility.
5. The participant's membership and role.
6. The owner's current participation settings.
7. Any applicable block, report, moderation, or consent restrictions.

A public Character identity is not permission to reveal its owner's account identity. Client-side hiding is not sufficient security.

Every action performed as a Character must explicitly identify the active Character and verify that the authenticated Person owns it or has the relevant authority.

## 6. Media handling

Media files should be stored in object storage, while the database stores metadata and ownership relationships.

The design should consider private versus public media access, signed or otherwise access-controlled URLs where needed, upload validation and size limits, audio playback and optional transcripts, consent and removal workflows, and moderation and abuse reporting.

## 7. API direction

A versioned API is recommended, with a provisional base path of `/api/v1`.

Illustrative resource groups:

- `/characters`
- `/content`
- `/discussions`
- `/relationships`
- `/communities`
- `/notifications`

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
- Keep the initial application runnable with a minimal dependency set.
- Do not introduce backend providers or third-party services before their roles are agreed.

## 9. Confirmed and open technology decisions

### Confirmed

- Application framework: Nuxt 4 with Vue.
- Application language: TypeScript.
- Architecture: modular monolith.

### Still open

- Backend and API implementation approach.
- Authentication provider and account lifecycle.
- Database and row-level security strategy.
- Object storage and media processing.
- Hosting and deployment.
- UI component system and visual language.
- Analytics and discovery implementation.

See [TECH_STACK.md](./TECH_STACK.md) for the technology decision record.
