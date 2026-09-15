# vinothnataraj.com — Personal Portfolio Site

## Purpose

Replace pointing hiring managers (Senior Manager, Analytics / Senior Manager,
AI Strategy / CX Automation / Platform Strategy roles) at the Firstbloc
brand site with a personal portfolio under Vinoth's own name. Must read as both
a senior AI/analytics leader (quantified impact, e.g. $27M/Verizon-scale work,
13 yrs experience) and an active builder (7 shipped/in-flight AI projects during
the current 9-month period since last full-time role). The 9-month span must
never be presented as a gap — it is reframed as a continuous builder period via
a timeline of shipped work.

## Tech stack

- **React + MUI v7**, built with Vite. MUI v7 (2026) ships native, full Material
  Design 3 theming — verified, not assumed (see below). Static build output,
  deployable to any static host.
- Rejected: `@material/web` (Google's Lit-based M3 components) — confirmed in
  maintenance mode pending new maintainers as of 2025/2026, no active roadmap.
  Too much long-term risk for a site meant to be maintained for years.
- Rejected: Astro + hand-built components — best raw performance, but shifts
  all component-correctness/accessibility risk onto hand-built work, for a site
  that is a first impression to hiring managers. MUI v7's tested, accessible
  components are the safer trade for this use case.
- Color system seeded once, then run through **Google's official
  `@material/material-color-utilities`** (HCT color space) at build time to
  generate the full tonal palette — not hand-picked hex values per role.

Sources verified during design: MUI v7 native M3 support
(mui.com/blog/material-ui-v7-is-here), `@material/web` maintenance status
(material-web.dev, material-components/material-web roadmap.md),
`material-color-utilities` (github.com/material-foundation/material-color-utilities).

## Visual system

- **Seed color:** Quiet Graphite `#2B2620` — warm near-black, paired with
  warm bone/sand neutrals rather than pure grey (2026 "quiet luxury" trend,
  chosen over 3 other trend-grounded options after visual comparison).
- Full M3 tonal palette (primary/secondary/tertiary containers, surface tones)
  generated from that seed via material-color-utilities — light and dark
  schemes both required.
- Typography: two roles minimum — a body/UI face and a data/mono face for
  hex-like or numeric content (stats, dates). Exact faces chosen at
  implementation time via Google Fonts, avoiding default Inter-everywhere.
- Both light and dark themes required (system-preference aware), consistent
  with MUI's theming and this user's stated visual taste (rich, mixed-pigment
  tones — never flat/generic swatches).

## Navigation & structure

- **Desktop:** persistent M3 navigation rail (left).
- **Mobile:** M3 bottom navigation bar (not a hamburger menu).
- Section-to-section transitions use the View Transitions API.

### Sections

1. **Hero** — name, target positioning (Senior Manager, Analytics / Senior
   Manager, AI Strategy / CX Automation / Platform Strategy), one-line
   thesis balancing leadership + builder identity (per user: "both, roughly
   balanced").
2. **Experience/Impact** — quantified leadership track record, kept visually
   separate from the project grid so it reads as proven work, not a project.
3. **Projects** — grid of 7 projects (Firstbloc excluded, per standing
   preference), each an M3 card with a status chip and a status filter control.
4. **About** — bio + vertical timeline spanning ~last 2 years plotting project
   milestones continuously through the current period. This is the gap-reframe
   mechanism — no explicit "gap" language anywhere on the site.
5. **Contact/footer** — email, LinkedIn, GitHub.

## Project inventory

| Project | Status | Notes |
|---|---|---|
| Telecom Call Intelligence | Live | v4.1.1 shipped 2026-06-11, 342 tests, executive deck |
| PulseGuard AI | In Progress | Post Phase-0 pivot merge (2026-09-10) |
| SignalHarvest AI | Live | 5-agent lead-intel pipeline; CFPB tool folded in as a component, not a separate card |
| RAG Portfolio | Live | 5 deployed RAG apps, live at rag-portfolio-web.vercel.app |
| Clearspend | Prototype | Kotlin/Android budget app, no deployment found |
| Shanti News | Live | Deployed on Render, github.com/vindon/shanti-news |

Status taxonomy: **Live / In Progress / Prototype / Archived** (4-state, shown
as a small badge on each card).

## Content

User will supply real resume/bio copy after this spec is approved (not
drafted as placeholder — avoids throwaway copywriting work). Project
descriptions beyond the one-liners above also come from the user at that
point, pulled from the actual project READMEs found on disk where possible.

## Hosting

**Vercel**, chosen after a 3-way comparison (Vercel / Cloudflare Pages /
GitHub Pages) for best fit with a React+Vite static build: zero-config builds,
automatic preview deployments per push, free tier sufficient for a personal
site, easy custom-domain + free SSL.

Domain registration (`vinothnataraj.com`) is separate from hosting and not yet
done — needs a registrar (e.g. Namecheap, Cloudflare Registrar, Porkbun), then
DNS pointed at Vercel.

## Out of scope

- CMS/blog — no dynamic content roadmap was requested; Next.js was rejected
  for this reason.
- Firstbloc content/branding — explicitly excluded from this site.
