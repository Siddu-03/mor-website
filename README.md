# Ministry of Occult Research — Website Architecture v1

## Stack
- **Next.js 15** App Router · **TypeScript** · **TailwindCSS** · **Framer Motion** (ready)
- Dark mode only · No external UI libraries · All fonts: IBM Plex Mono + Space Mono

---

## Route Map

| Route | File | Purpose |
|---|---|---|
| `/` | `app/page.tsx` | Homepage — boot sequence, hero, incident grid, regions |
| `/archives` | `app/archives/page.tsx` | Archive DB — search, filter by region/status/category |
| `/archives/[id]` | `app/archives/[id]/page.tsx` | Incident file — testimony, investigation, timeline |
| `/media` | `app/media/page.tsx` | Recovered media — audio, images, signals, scans |
| `/submit` | `app/submit/page.tsx` | Submit incident — encrypted transmission form |
| `/clearance` | `app/clearance/page.tsx` | ARG clearance terminal — access codes |
| `/hidden` | `app/hidden/page.tsx` | Hidden node — decryption terminal, lore fragments |
| `/departments` | `app/departments/page.tsx` | MOR divisions overview |
| `/departments/[slug]` | department sub-pages | Individual division records |

---

## Component System

### `/components/effects/`
- `CRTOverlay.tsx` — Scanlines + vignette + noise grain (persistent, fixed position)
- `BootSequence.tsx` — Terminal boot animation on first visit
- `GlitchText.tsx` — Character scramble glitch effect with intensity control

### `/components/layout/`
- `SiteHeader.tsx` — Sticky nav with MOR sigil, active route highlighting
- `SiteTicker.tsx` — Scrolling classified feed (auto-pauses on hover)
- `SiteFooter.tsx` — Archive status + navigation

### `/components/terminal/`
- `TerminalWindow.tsx` — Reusable terminal panel, animated or static, line types: default/active/warn/error/dim/input

### `/components/archive/`
- `ArchiveCard.tsx` — Incident summary card with threat badge, tags, status

### `/components/ui/`
- `ThreatBadge.tsx` — CRITICAL / HIGH / MODERATE / LOW / UNKNOWN / REDACTED
- `RedactedText.tsx` — █████ blocks, optionally hoverable to reveal
- `ClassifiedStamp.tsx` — Rotated classification stamp

---

## Data Layer

### `/data/incidents/index.ts`
Central incident registry (type: `IncidentSummary[]`). Add new incidents here.
Each entry: `id, title, location, region, date, status, threatLevel, tags, excerpt, redacted?`

Detailed file content lives in the incident `[id]` page as `INCIDENT_DETAIL` until a CMS/DB is added.

---

## Design System

CSS variables in `app/globals.css`:
```css
--bg: #050505       /* page background */
--panel: #111111    /* card backgrounds */
--border: #1e1e1e   /* borders */
--text: #d6d6d6     /* primary text */
--text2: #7d7d7d    /* secondary text */
--accent: #8b0000   /* MOR red */
--green: #00ff9f    /* terminal active */
--font-mono: IBM Plex Mono
--font-alt: Space Mono
```

Global utility classes: `.glitch`, `.redacted`, `.corrupted`, `.cursor`, `.status-dot`, `.archive-card`, `.ticker-track`, `.threat-*`, `.page-flicker`

---

## ARG System

**Working access codes** (enter at `/clearance`):
- `VARANASI-1978` → Level 2 clearance
- `SUNDARBANS` → Level 3 clearance
- `18.98HZ` → Level 1 (easter egg)

**Hidden node** `/hidden`:
- Terminal commands: `REVEAL`, `STATUS`, `HELP`, `WHO`, `CLEAR`
- 7 lore fragments recoverable via `REVEAL`

---

## Development Order (Next Phases)

- [ ] **Phase 3** — 3 full incident files with rich testimony + evidence
- [ ] **Phase 4** — Department pages (SID, RDB, ECO, ARU) with full content
- [ ] **Phase 5** — Framer Motion page transitions
- [ ] **Phase 6** — Real audio player with waveform visualization
- [ ] **Phase 7** — Image evidence viewer with corruption effects
- [ ] **Phase 8** — Supabase/Postgres for incident DB + submissions
- [ ] **Phase 9** — Expand ARG system (steganography, hidden URLs, metadata clues)

---

## Adding New Incidents

1. Add summary to `/data/incidents/index.ts`
2. Add detail object to `INCIDENT_DETAIL` in `/app/archives/[id]/page.tsx`
3. Add media items to `/app/media/page.tsx`
4. Optionally add related clearance clues to `/app/clearance/page.tsx`
