# Structure Drafting

A generator that draws project folder structures like blueprints. Pick a stack (Flutter,
Spring Boot, NestJS, Next.js), pick an architecture variant, and download a real,
runnable scaffold as a zip.

## Stacks included

- **Flutter** — screens hold state, services own HTTP (Dio), controllers handle
  navigation (Provider + GoRouter)
- **Spring Boot** — layered: controller → service → repository → entity, with DTOs
  at the boundary and `@JsonIgnoreProperties` on bidirectional JPA relations
- **NestJS** — feature modules, each owning its own controller/service/entities,
  TypeORM + JWT auth
- **Next.js** — App Router with route groups, NextAuth credentials provider, Mongoose

Each stack has a "Standard" variant and a "Standard + Testing & CI" variant that adds
test scaffolding, Docker, and a GitHub Actions workflow.

## Running it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Notes

- Fonts are set via CSS font-stacks (IBM Plex Mono / Inter with system fallbacks).
  This sandbox couldn't reach Google Fonts to self-host them at build time — if you
  want the exact webfonts, add `next/font/google` back in `app/layout.tsx` and it'll
  just work once you have normal internet access.
- The zip download runs entirely client-side (JSZip + file-saver) — nothing is sent
  to a server.
- To add a new stack: add an entry to `STACKS` in `lib/structures.ts` following the
  existing pattern (`variants` + `buildTree`).
