# Portfolio loop — essene.studio



`MODEL_TIER: Auto`



## Phase P0 — Scaffold (DONE)



- [x] Next.js app at `apps/web`

- [x] Routes: `/`, `/work`, `/work/[slug]`, `/essene`, `/about`, `/writing`, `/skills`

- [x] Content JSON under `content/`

- [x] Dark editorial theme + lightbulb toggle

- [x] Vendored fonts (no Stitch CDN)



## Phase P1 — Content + polish (DONE)



- [x] Hero rotator (14 statements → finale)

- [x] Work cards with hover reveal

- [x] Skills two-zone layout

- [x] Vitest + meta line-limit



## Phase P1.5 — UX (DONE)



- [x] Work-card footer — tags + links above swipe overlay

- [x] `BackLink` on work detail + about

- [x] About bento layout with hover-reveal image



## Phase P2 — Sync (DONE)



- [x] `npm run portfolio:sync` — merge public products from `essenei-ideas` DELIVERED.md

- [x] `content/work/_sync.json` slug map + default tags

- [x] `syncLock: true` on hand-authored flagship work JSON



## Phase P2.5 — Essene page (DONE)

- [x] `/essene` — mission, modals, savings stacks, feature grid, emergent cards
- [x] `content/essene.json` + `content/essene-metrics.json`
- [x] `npm run essene:metrics-sync` — optional pull from `essenei-template`

## Phase P2b — Deploy (PENDING)



- [ ] Vercel deploy + `essene.studio` DNS

- [ ] Real screenshots replace SVG placeholders

- [ ] Optional: mark more DELIVERED rows `public: true` in essenei-ideas to refresh excerpts



## Gates



- `npm test` green

- `npm run build` green

- `npm run test:meta` — 300-line cap



## Sync usage



```bash

npm run portfolio:sync -- --dry-run   # preview

npm run portfolio:sync                # write content/work/*.json

```



Set `ESSENE_IDEAS_ROOT` if essenei-ideas is not a sibling of `portfolio`.

```bash
npm run essene:metrics-sync -- --dry-run   # preview metrics copy
npm run essene:metrics-sync                # write content/essene-metrics.json
```

Set `ESSENE_METRICS_PATH` if essenei-template is not a sibling of `portfolio`.


