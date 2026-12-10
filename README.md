# Ekqio

**The first step to impacting is to listen.**

Ekqio is an independent social storytelling and listening platform where people can express experiences, be heard, exchange thoughtful responses, and build meaningful conversations.

Ekqio is built around a simple belief: people should be able to share their stories without having to compete for attention.

## What Ekqio makes possible

- Create expressive identities called **Characters** — real, pseudonymous, or fictional.
- Tell and preserve personal stories in text, audio, images, or video.
- Discover stories through a dedicated listening experience.
- Respond with acknowledgment, reflection, shared experience, questions, voice, or guidance.
- Continue conversations through story-based and character-based discussions.
- Choose who can see a story, participate, or contact a Character.

## Foundational product model

A Person owns an account and may create multiple Characters. Each Character can have its own identity, profile, stories, discussions, relationships, and history.

A Character is an expressive identity, not a separate account. Its public identity must not reveal the owner's real account identity unless the owner chooses to disclose that connection.

Stories are independent pieces of expression. They can be published, archived, or removed without making the Character itself meaningless. Discussions may begin around a story and continue as conversations in their own right.

## Four connected foundations

1. **Characters** — who participates.
2. **Content** — what is expressed and shared.
3. **Relationships** — how Characters connect.
4. **Communities** — where Characters gather and participate.

## Product principles

1. **Listening before impact** — understanding comes before advice, judgment, or action.
2. **People before popularity** — discovery must not reduce stories to a competition for likes or views.
3. **Choice and control** — storytellers control visibility, participation, and the boundaries of their spaces.
4. **Identity with privacy** — real, pseudonymous, and fictional expression are supported without accidental identity disclosure.
5. **Meaningful responses** — thoughtful acknowledgment and reflection matter more than reaction counts.
6. **Safety and dignity** — consent, moderation, reporting, blocking, and privacy are foundational.
7. **Continuity without pressure** — a Character remains meaningful even when its owner is not constantly publishing.

## Initial product scope

The first version will concentrate on the core social platform, beginning with:

1. Create and manage multiple Characters.
2. Switch between Characters.
3. Build each Character's independent profile and identity.
4. Tell and publish stories.
5. Listen, respond, and discuss.

## Technology

- **Full-stack application:** Nuxt 4 with Vue and TypeScript.
- **Application backend:** Nuxt server routes.
- **Backend infrastructure:** Supabase (PostgreSQL, Auth, RLS, Storage, and selected Realtime features).

Ekqio will use its own Supabase project, separate from other projects.

## Project documentation

- [Product foundation](docs/PRODUCT_FOUNDATION.md)
- [Social platform foundation](docs/SOCIAL_PLATFORM_FOUNDATION.md)
- [Architecture foundation](docs/ARCHITECTURE.md)
- [Technology stack](docs/TECH_STACK.md)
- [Development guide](docs/DEVELOPMENT_GUIDE.md)

## Project status

The Nuxt starter application and initial homepage are in the repository. The technology foundation is confirmed. The next milestone is designing the secure Person and Character ownership model before implementing account authentication and persistent Character data.
