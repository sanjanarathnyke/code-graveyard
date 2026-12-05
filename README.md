<div align="center">

# 🪦 Code Graveyard

**Here lie the side projects we swore we'd ship next weekend.**

A playful, gothic, shareable web app that turns any developer's abandoned public GitHub repositories into a moonlit graveyard of carved tombstones.

[![Live Demo](https://img.shields.io/badge/Live%20Site-code--graveyard--five.vercel.app-b57bee?style=for-the-badge&logo=vercel&logoColor=white)](https://code-graveyard-five.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-1b1436?style=for-the-badge&logo=nextdotjs&logoColor=fff1b8)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-1b1436?style=for-the-badge&logo=typescript&logoColor=fff1b8)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-1b1436?style=for-the-badge&logo=tailwindcss&logoColor=fff1b8)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-1b1436?style=for-the-badge&labelColor=3a2d63&color=b57bee)](./LICENSE)

<br />

<a href="https://code-graveyard-five.vercel.app/">
  <img src="./image.png" alt="Code Graveyard Interface" width="100%" />
</a>

</div>

---

## ✨ Features

- **Flexible Input & `@` Prefix UX** — Type a GitHub username directly (the `@` handle prefix is pre-set) or paste a full `github.com/user` profile or `github.com/user/repo(.git)` URL.
- **3D Opening Cemetery Gates** — Entering a username triggers ornate wrought-iron double gates swinging open through rolling twilight-violet fog before revealing the graveyard.
- **Carved 3D Tombstones** — Every buried repository rises from the ground with staggered spring physics (`motion`), stepped-shoulder stone slabs, and playful epitaphs.
- **Unearthed from the Crypt (Repo Detail Page)** — Click any tombstone to inspect its full memorial, language alchemy breakdown, last commit whispers, and a generated gothic **Chronicle of the Tomb** summarizing what the project is about and what files it contains — plus a **Resurrect on GitHub** link.
- **Graveyard Stats & Shareable Filters** — Switch between **Graveyard** and **Stats** (`total buried`, `average lifespan`, `top language`, and language breakdown), sort by `newest`, `oldest`, or `stars`, and filter by language — all synced cleanly in shareable URL query params.
- **Gothic Atmosphere** — Twilight violet & harvest-moon castle backdrop, roaming ghosts, custom gravedigger shovel mouse cursor, typewriter hero, gothic whisper header carousel, and an ambient soundtrack (**Abyssal Echoes** / **Sealed Silence**).
- **Resilient States & Legal Pages** — Dedicated loading skeletons, empty ("no buried repos"), not found, rate-limited, and error views, plus `/privacy` and `/terms`.

---

## 🕯️ What Counts as a Buried Repo?

A repository gets a tombstone when it is:

- **Public**
- **Owned** by the searched user
- **Not a fork**
- Has **5 or fewer commits** (`commit count <= 5`)

*(Always playful and friendly — never a judgement of the developer.)*

---

## 🗺️ Routes & API

### Pages

| Route | Description |
| --- | --- |
| `/` | Moonlit landing page & search form |
| `/@username` | Developer's graveyard (`?section=graveyard\|stats&sort=newest\|oldest\|stars&lang=...`) |
| `/@username/public/repo` | Individual repository memorial & **Unearthed from the Crypt** chronicle |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Use |

### JSON Endpoints

| Endpoint | Response |
| --- | --- |
| `GET /api/users/{username}?sort=&lang=` | `{ user, buried[], stats }` |
| `GET /api/users/{username}/repos/{repo}` | `{ repo, status: "dead" \| "alive" \| "fork" }` |

Responses from GitHub are cached for **1 hour** (`next: { revalidate: 3600 }`), and error responses return `{ error }` with `400`, `404`, `429`, or `502`.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router, Cache Components & Partial Prerendering), React 19, TypeScript
- **Styling & Typography:** Tailwind CSS v4, Google Fonts via `next/font` (`Pirata One`, `Cinzel`, `Cormorant Garamond`)
- **Animation:** [Motion](https://motion.dev/) (`motion/react`) + GPU-accelerated CSS keyframes
- **Data:** GitHub REST API (no database)
- **Hosting:** [Vercel](https://code-graveyard-five.vercel.app/)

---

## 🚀 Getting Started Locally

### 1. Clone & install

```bash
git clone https://github.com/sanjanarathnyke/code-graveyard.git
cd code-graveyard
npm install
```

### 2. Configure environment variables (recommended)

Without a token, GitHub limits unauthenticated REST requests to **60/hour**. Create a `.env.local` file in the project root with a read-only GitHub Personal Access Token (public repositories only) to raise the limit to **5,000 requests/hour**:

```env
GITHUB_TOKEN=your_github_personal_access_token
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production build & lint

```bash
npm run lint
npm run build
npm run start
```

---

## 📁 Project Structure

```text
app/
  page.tsx                              # Home page + search form
  [handle]/page.tsx                     # /@username graveyard & stats
  [handle]/public/[repo]/page.tsx       # /@username/public/repo memorial
  privacy/page.tsx                      # Privacy Policy
  terms/page.tsx                        # Terms of Use
  api/users/[username]/route.ts         # JSON graveyard endpoint
  api/users/[username]/repos/[repo]/route.ts
components/                             # Tombstone, RepoMemorial, CryptRelicsSection,
                                        # DiggingSmokeOverlay, GothicAudioPlayer,
                                        # GraveyardBackground, FloatingGhosts, etc.
lib/
  github.ts                             # GitHub REST client, caching & error handling
  graveyard.ts                          # Buried rule (<= 5 commits), stats & sorting
  crypt-chronicle.ts                    # Repo narrative & file composition analyzer
  parse-input.ts                        # Username / @handle / GitHub URL parser
public/
  cursors/                              # Custom gravedigger shovel SVG cursors
  sound/                                # Ambient graveyard soundtrack
```

---

## 🌐 Live Deployment

Visit the live app at **[https://code-graveyard-five.vercel.app/](https://code-graveyard-five.vercel.app/)**.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

*Not affiliated with or endorsed by GitHub.*
