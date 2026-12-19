# Globomantics Helpdesk

> **This app is intentionally insecure.** It is the sample application for
> the Pluralsight course *Secure Coding in React*. It contains deliberate
> security flaws that the course finds and fixes, module by module. Do not
> deploy it, and do not reuse any of its code in a real project. Run it only
> on your own machine.

A helpdesk portal built with Next.js (App Router) and React 19, using a local
SQLite database. Customers raise tickets, agents reply, and admins manage users.

## Requirements

- Node.js 20 or newer
- Docker (only needed from Module 3, for Keycloak)

## Setup

```bash
npm install
npm run db:reset
npm run dev
```

Then open http://localhost:3000 and sign in.

## Test users

All passwords follow the pattern `<username>123`, for example `alice123`.

| Username | Role     |
|----------|----------|
| alice    | customer |
| mallory  | customer |
| sam      | agent    |
| ada      | admin    |

Run `npm run db:reset` any time to put the data back to its starting state.

## Project layout

- `app/` pages and API route handlers
- `app/api/` the JSON endpoints the pages call
- `components/` React components
- `lib/` database, auth and data helpers
- `scripts/` the database setup and seed script
- `attacker/` a local logging receiver used by some demos

## Branches

Each module has a start and an end branch, so you can jump to any point:

- `m0-start` the full weak app
- `m1-end` after Module 1 (XSS fixes)
- `m2-end` after Module 2 (Server Components and Actions)
- `m3-end` after Module 3 (auth, sessions, API)
- `m4-end` after Module 4 (supply chain and AI)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
