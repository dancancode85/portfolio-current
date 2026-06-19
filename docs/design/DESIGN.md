---
name: Essene Studio
colors:
  bg-dark: '#0f0e0c'
  surface-dark: '#161412'
  accent: '#c4a35a'
  muted-dark: '#9a9488'
  border-dark: rgba(255,255,255,0.08)
  bg-light: '#faf7f2'
  text-light: '#1a1816'
  muted-light: '#5c5650'
  accent-light: '#2d5a4a'
typography:
  display: Fraunces
  body: Source Sans 3
  meta: IBM Plex Mono
spacing:
  grid-max-width: 72rem
  prose-max-width: 42rem
---

## Brand & Style

Dark Editorial aesthetic for essene.studio — quiet authority, monospace metadata, gold accent `#c4a35a` on `#0f0e0c`.

**Key Principles:**
- Monastic focus — prose and craft first
- 2px hover lift on cards
- No gradients; solid fills only

## Typography

1. **Fraunces** — headlines and display
2. **Source Sans 3** — body (max `42rem` prose width)
3. **IBM Plex Mono** — labels, dates, HUD

Fonts vendored via `@fontsource/*` — no CDN.

## Theme toggle

Lightbulb control switches dark ↔ light (`data-theme` on `<html>`).

## Components

See Stitch-approved layouts for home hero rotator, work hover reveal, and skills two-zone page.

### Prohibited (Proper skills zone)

- Fake skill bars — typographic lists only
- Circular avatars
- Stock photography

Interests zone may use joke bars per [`DESIGN.skills.md`](./DESIGN.skills.md).

## Essene page (`/essene`)

- Mission hero + lore teaser; long copy in native `<dialog>` modals
- Savings stacks: gold bar fills, mono values; illustrative metrics from `content/essene-metrics.json`
- Feature grid: emoji tile + caption; 2px hover lift; 4-col at `960px`
- Emergent iteration cards open modals (problem → shipped)
- Animation: 200–320ms ease-out; count-up on viewport enter; `prefers-reduced-motion: reduce` disables motion
