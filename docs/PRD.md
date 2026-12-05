# Product Requirements

## Goal
A fun, shareable site showing a developer's abandoned projects.

## Features (v1)
- Input accepts a username, `@username`, a profile URL or a repo URL
- Graveyard page with a tombstone per dead repo
- Project page with details of one repo
- Stats section: total buried, average lifespan, top language
- Sort and language filter through URL params
- Shareable URLs
- States: loading, not found, rate limited, no dead repos

## Dead repo rule
Public, owned by the user, not a fork, and `pushed_at` older than 365 days.

## Out of scope
Login, database, adoption, candles, private repos, image download.

## Tone
Playful and friendly. Never insult the developer.