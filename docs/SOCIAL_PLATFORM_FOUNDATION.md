# Ekqio — Social Platform Foundation

## 1. Product direction

Ekqio is an interconnected social platform organized around four equally important foundations:

1. **Characters** — social identities through which people participate.
2. **Content** — stories, thoughts, media, questions, and other expressions.
3. **Relationships** — connections and interactions between Characters.
4. **Communities** — collective spaces where Characters gather and participate.

These foundations are connected. No single content format or social space defines the entire platform.

The guiding principle remains: **The first step to impacting is to listen.**

## 2. Person and multiple Characters

A Person owns one account and may create multiple Characters.

A Character is an independent social identity, not a separate login or account. A Person can switch between their Characters while using Ekqio.

Each Character has its own:
- Public identity and profile.
- Identity type: real, pseudonymous, or fictional.
- Content and stories.
- Relationships and interactions.
- Community memberships and participation.
- Activity history and settings.

The owner relationship is private by default. Public Character data must not reveal the real Person or other Characters owned by that Person unless explicitly disclosed.

Actions performed as a Character must be attributed to that Character. Account-level actions such as authentication, account recovery, billing, and security remain attached to the Person/account.

## 3. The four connected foundations

### Characters
Represent who participates. Characters can express identity, publish content, form relationships, join communities, and participate in activities.

### Content
Represents what Characters create and share. Initial content formats may include stories, text updates, questions, images, audio, and video. Content has its own author, visibility, lifecycle, and interaction settings.

### Relationships
Represent how Characters connect. The platform should distinguish one-way following from mutual connections and other relationship types. Relationship rules and privacy controls must be explicit.

### Communities
Represent collective participation. Communities have their own identity, purpose, membership rules, spaces, discussions, and activities. Characters participate in communities; account ownership remains private.

## 4. Connected social graph

Ekqio should model meaningful relationships between first-class objects. Examples:

- A Person owns a Character.
- A Character publishes Content.
- A Character responds to Content.
- Content can initiate a Discussion.
- Characters can follow or connect with other Characters.
- Characters can join Communities.
- Communities can host Discussions and Activities.
- Activities can generate Content and new Relationships.

Each object should have its own lifecycle and permissions. A post is not a substitute for a Character, Discussion, Community, or Activity.

## 5. Platform capabilities

The platform is expected to grow around these capabilities:

- Account registration, authentication, and security.
- Multiple Character creation and switching.
- Character profiles and identity settings.
- Content creation, publishing, editing, archiving, and deletion.
- Discovery of Characters, Content, and Communities.
- Following and mutual connections.
- Story and Character discussions.
- Private and group messaging.
- Community creation, membership, and management.
- Notifications and activity history.
- Blocking, reporting, moderation, and privacy controls.

## 6. First implementation sequence

Build in small, reviewable increments:

1. Confirm the application stack and repository structure.
2. Establish account identity and secure ownership boundaries.
3. Implement Character creation, listing, switching, and editing.
4. Implement Character profiles and visibility settings.
5. Implement the first Content publishing flow.
6. Implement discovery and basic interactions.
7. Add relationships and discussions.
8. Add Communities and messaging.
9. Expand notifications, moderation, and activity history.

The first usable milestone should let an authenticated Person create multiple Characters, switch between them, and manage each Character's independent public identity.

## 7. Product and engineering principles

- Do not expose account identity through a Character by default.
- Enforce ownership and permissions on the server and database, not only in the interface.
- Every action made as a Character must identify the active Character explicitly.
- Never assume that permission to view content grants permission to respond, message, or join.
- Keep Characters, Content, Relationships, and Communities as distinct domain concepts.
- Prefer a modular monolith for the first implementation.
- Avoid premature 3D-world, multiplayer, or game-progression engineering. Those may be explored after the social platform is working.
- Build small features, test them, document decisions, and commit them separately.

## 8. Collaborative development workflow

Development proceeds collaboratively:

1. Inspect the current repository and identify the next concrete milestone.
2. Present product or technical decisions when they materially affect the result.
3. Explain choices in accessible language and recommend a default.
4. Wait for the user's direction when a decision requires their preference.
5. Implement the approved scope in GitHub.
6. Commit focused changes and report the files and commit.
7. Review the result and choose the next milestone.

Do not silently make major product or technology decisions. Safe, reversible implementation details may use sensible defaults and should be explained.

## 9. Decisions still to confirm

- Frontend framework and application structure.
- Backend/API approach.
- Authentication provider.
- Database and authorization strategy.
- Media storage and delivery.
- Hosting and deployment.
- Exact first-release content and relationship behavior.
