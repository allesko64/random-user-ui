# Random User UI · Profile directory

Ten **random user profiles** in one scroll-friendly layout—avatars, demographics, and stable React keys derived from each record’s UUID. Ideal for demonstrating **list rendering**, **empty/error contracts**, and integration with a paginated random-user API.

## Highlights

- **Paged API awareness** — Hook targets `page` and `limit` query parameters so scaling to more pages is a small change.
- **Stable identity** — `key={user.login.uuid}` avoids reconciliation surprises when the upstream shuffles data.
- **`ProfileCard` abstraction** — Keeps `App.jsx` readable and invites Storybook-style isolation later.

## Stack

- React 19 · Vite 8 · ESLint

## Getting started

```bash
npm install
npm run dev
```

Scripts: `dev`, `build`, `preview`, `lint`.

## Layout

```
src/
├── components/ProfileCard.jsx
├── hooks/useUsers.js
├── App.jsx
└── main.jsx
```

## API

Profiles load from FreeAPI’s random users endpoint (`randomusers` with pagination params).

## Logical next steps

- “Load more” or infinite scroll using the same hook pattern
- Skeleton cards mirroring `ProfileCard` dimensions
- Snapshot tests for loading → success → error transitions

---

*Shows I can ship readable list UIs against messy real-world JSON without hiding failure modes.*
