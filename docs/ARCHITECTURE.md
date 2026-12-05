# Architecture

## Stack
- Next.js (App Router), TypeScript, Tailwind CSS
- Motion (`motion` package) for spring animations
- GitHub REST API, no database
- Hosted on Vercel

## Structure
```
app/
  page.tsx                              # home + input
  [handle]/page.tsx                     # /@john
  [handle]/public/[repo]/page.tsx       # /@john/public/prj
  api/users/[username]/route.ts
  api/users/[username]/repos/[repo]/route.ts
components/   # Tombstone, SearchForm, StatsPanel
lib/
  github.ts      # all GitHub calls
  graveyard.ts   # dead rule, stats, sorting
  parse-input.ts # URL or username -> route
```

## Data flow
Page (server component) -> lib/github.ts -> GitHub API -> lib/graveyard.ts -> UI.
Pages call lib/ directly, not the app's own /api routes.

## Notes
- Do NOT name a folder `@[handle]`: `@` means a parallel route in Next.js.
  Use `[handle]`, decode it (`%40` -> `@`), and return notFound() if it does not start with `@`.
- Components using Motion need "use client".