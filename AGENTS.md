# Agents — essene-studio

**Site:** essene.studio · **Repo:** `portfolio` (package `@essene-studio/root`)

## Read first

- [`docs/design/DESIGN.md`](docs/design/DESIGN.md)
- [`docs/design/DESIGN.skills.md`](docs/design/DESIGN.skills.md)
- [`docs/loops/portfolio-loop.md`](docs/loops/portfolio-loop.md)
- [Essene TLDR](https://github.com/dancancode85/essenei-template/blob/main/docs/ESSENE_TLDR.md) · [AI tool evaluation](https://github.com/dancancode85/essenei-template/blob/main/docs/AI_TOOLING.md) · [Portfolio overview](https://github.com/dancancode85/essenei-template/blob/main/docs/PORTFOLIO.md)

## Hard rules

- TDD: failing test → minimal impl → `npm test` + `npm run build`
- 300-line max in `domain/`, `api/`, `components/`, `hooks/` + tests
- Content in `content/` — no hard-coded copy in components
- Vendored `@fontsource/*` only — no Google Fonts CDN
- Proper skills zone: **no fake bars** (see DESIGN.skills.md)

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Next.js dev server |
| `npm test` | Vitest + meta |
| `npm run build` | Production build |
| `npm run portfolio:sync` | Merge work JSON from essenei-ideas DELIVERED.md |
| `npm run portfolio:sync -- --dry-run` | Preview sync without writing |
| `npm run essene:metrics-sync` | Copy `essene-metrics.json` from essenei-template |
| `npm run essene:metrics-sync -- --dry-run` | Preview metrics copy |

## Active loop

P2.5 Essene page done. P2b deploy + screenshots per `portfolio-loop.md`.

## portfolio:sync

- Source: `essenei-ideas/docs/DELIVERED.md` (`public: true` + `kind: product` only)
- Override path: `ESSENE_IDEAS_ROOT=/path/to/essenei-ideas`
- Config: [`content/work/_sync.json`](content/work/_sync.json) — slug map + default tags
- Hand-tuned case studies: `"syncLock": true` in work JSON — sync skips these
- Never deletes manual work files

To refresh flagship project copy from DELIVERED, add `public: true` rows in essenei-ideas and remove `syncLock` (or set false) on the matching work JSON.

## Admin (`/admin`)

Password-gated private console — not linked from public nav.

| Env | Purpose |
|-----|---------|
| `PORTFOLIO_ADMIN_PASSWORD` | Login password |
| `PORTFOLIO_ADMIN_SECRET` | HMAC session signing (32+ chars) |

Copy [`apps/web/.env.example`](apps/web/.env.example) → `apps/web/.env.local`.

- `/admin/login` — sign in
- `/admin` — work list + sync commands (middleware-protected)
