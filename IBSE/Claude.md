# CLAUDE.md — IB Schools of Europe

> Project context and rules for Claude Code. Read this before writing or editing any file.

## What we're building

An interactive directory of **International Baccalaureate (IB) schools across Europe**. The hero/about story is that our school (PGKPI, Burgas, Bulgaria) just became the **first public IB school in Bulgaria**.

**Important — the interaction model.** This is NOT a read-only directory. The site ships with a seeded dataset of ~15 real European IB schools, and the **user can add their own schools, edit them, delete them, and mark favorites** — all persisted in `localStorage`. Search, filter, and sort run on the combined list (seeded + user-added). This dual nature is deliberate: it satisfies the project's CRUD requirements while keeping the IB-directory concept.

This is a **team project** (3–4 people). Every member must have visible commits in GitHub throughout the two weeks — not one big dump at the end.

Deadline: **10 June 2026**. Deployed via **GitHub Pages** (static files, no build step).

## Tech constraints

- **Vanilla HTML5, CSS3, JavaScript (ES6+).** No build tooling — GitHub Pages serves the files as-is, so everything must work by opening `index.html` directly.
- Prefer vanilla JS over frameworks. The whole team must be able to _explain_ every line in the presentation; don't introduce abstractions nobody can defend.
- Allowed resources: Google Fonts, Font Awesome (or similar icons), our own images, free assets if properly credited, a CSS reset/normalize, and small JS libraries only if genuinely needed.
- Separate concerns into separate files. No giant single files.

## Required file structure

```
project-root/
├── index.html            # home / directory
├── pages/
│   ├── about.html        # "First public IB school in Bulgaria" story
│   ├── add.html          # or a modal on index — form to add a school
│   └── details.html      # single-school detail view
├── css/
│   └── style.css         # (split further if it gets long)
├── js/
│   ├── data.js           # seeded school array (objects)
│   ├── store.js          # localStorage read/write
│   ├── filters.js        # search + filter + sort (pure functions)
│   ├── render.js         # DOM rendering + FLIP animation
│   └── main.js           # wiring / event listeners
├── images/
└── README.md
```

## Data model

Schools are an array of objects. Each school:

```js
{
  id: "uuid-or-slug",
  name: "PGKPI",
  city: "Burgas",
  country: "Bulgaria",
  programmes: ["PYP", "MYP", "DP"],   // any of PYP / MYP / DP / CP
  type: "public",                      // "public" | "private"
  language: "English",
  yearAuthorized: 2024,
  favorite: false,
  userAdded: false                     // true for entries the user created
}
```

## Design direction — portfolio-style, editorial (Telha Clarke reference)

The goal is **original, professional, looks human-designed**. Reference feel: Telha Clarke (telhaclarke.com.au). Treat each school like an architecture project in a studio showcase. We deliberately reject the default "AI startup website" look.

### Palette

- Paper / background: `#F5F3EE`
- Ink / text: `#161616`
- Signal accent (active states, links, filter chips — used sparingly): `#E2463C`
- Muted (secondary text, borders): `#6B6B66`
- Hairline (dividers, card edges): `#DCD9D1`

Dark mode (if implemented): ink `#111110` background, paper-tone text, same accent.

### Typography (Google Fonts)

- **Display / headlines:** `Fraunces` — characterful variable serif. Use for hero, page titles, school names.
- **Body / UI:** `IBM Plex Sans`.
- **Metadata / labels:** `IBM Plex Mono` — use for programme codes (PYP / MYP / DP / CP), years, country tags, counts.

Strong typographic hierarchy. Big confident headlines, generous line-height in body, uppercase mono for labels.

### Page layout (top to bottom)

1. **Hero** — Large headline: "the first public IB school in Bulgaria." Full-bleed background image. Minimal nav: Home / Schools / Story / Contact.
2. **Story/About** — Short editorial section.
3. **Schools directory** — Each school is a project card: large image, school name in large serif type, city + programme codes as small monospace metadata. Search bar, filter controls (country, programme, public/private), and sort control above the grid.
4. **Footer** — Minimal.

### Layout rules

- A real **12-column grid** with generous outer margins and a baseline rhythm.
- **Asymmetric and left-aligned** — do NOT center everything.
- School cards are **editorial index entries** (think a printed catalogue), not glossy SaaS cards. Hairline borders, lots of whitespace, name in serif, metadata in mono.

### Motion (functional only)

- **FLIP animation** when sort/filter changes — cards smoothly travel to new positions instead of snapping. Ties motion directly to the required filter/sort feature.
- **Staggered entrance** of cards on load via `IntersectionObserver` + transition delays.
- Hover: subtle — an accent underline or small offset, not 3D tilt.
- Always respect `prefers-reduced-motion: reduce`.

### Do NOT

- ❌ Purple-to-blue (or any) decorative gradients
- ❌ Glassmorphism / frosted blur
- ❌ Drop-shadow soup; heavy uniform rounded corners on everything
- ❌ Emoji used as UI elements
- ❌ Centered-everything layouts
- ❌ Generic gradient-blob hero
- ❌ Decorative animation that doesn't serve the data

---

## Hard requirements — the grading rubric (100 pts)

Treat this as the source of truth. The big blocks are **JavaScript (30)** and **GitHub workflow + Projects + Pages (25)**, NOT visual polish. Hit these first.

### JavaScript — 30 pts (all 8 must work)

- [ ] **Add** a school via a form (5)
- [ ] **Delete** a school (4)
- [ ] **Edit** a school OR toggle status/favorite (4)
- [ ] **Search or filter** — we do both (4)
- [ ] **Form validation** with clear error messages — empty fields, too-short name, invalid year, missing programme (4)
- [ ] Data organized in **arrays/objects** (3)
- [ ] **localStorage** persistence — data survives reload (4)
- [ ] **Clear user messages** — success, error, and empty-state ("no schools match") (2)

Keep filter/search/sort as **pure functions** chained as `sort(filter(search(list)))` so they're trivial to explain and test.

### HTML — 15 pts

- [ ] Correct document structure
- [ ] Semantic tags: `header`, `nav`, `main`, `section`, `article`, `footer`
- [ ] Working navigation between pages/sections
- [ ] At least one form
- [ ] Content that genuinely relates to IB schools

### CSS — 15 pts

- [ ] Cohesive finished visual style (4)
- [ ] Layout via Flexbox and/or Grid (3)
- [ ] Responsive across screen sizes (4)
- [ ] Styled buttons, cards, menus, forms (3)
- [ ] At least one hover/transition effect (1) ← only 1 pt; don't over-invest

### GitHub + Projects + Pages — 25 pts

- [ ] Clean, organized repo with sensible folders (2 + 2)
- [ ] Regular, meaningful commits (3) — e.g. "Add search functionality", not "fix"
- [ ] Visible contribution from **every** member (3)
- [ ] Kanban board (To Do / In Progress / Review / Done) with real movement (10 total across board criteria)
- [ ] Deployed on GitHub Pages, link in README, working live build (5)

### README — 5 pts

Project name, description, technologies, features, Pages link, team + roles, run instructions.

### Presentation — 10 pts

Each member explains their own contribution and the JS features they built.

## Bonus features (extra points — add only after the above is solid)

dark/light mode · modal dialog · dropdown filters · sorting · stat counters · confirm-before-delete · empty state · success/error toasts · stronger mobile layout · extra info page.

---

## Coding conventions

- Semantic HTML; one `<main>` per page.
- Keep search/filter/sort pure and side-effect free.
- All user-facing copy goes through one place so it's consistent.
- Always render an **empty state** when no results.
- Validate on the client and show inline, specific error messages.
- Comment the _why_, not the _what_ — and only where a teammate would need it to explain the code aloud.