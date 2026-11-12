# GL Dining Website

Multi-venue restaurant site for **GL Dining** — home of **Blu** and **The Library**. MIS 4013, Group 6.

**Live:** `https://kendall-cousins.github.io/gl_dining_website/` *(work in progress)*

---

## Overview

One group site with two venue sub-brands. Visitors land on the group homepage, then branch into Blu (navy, modern, wine-focused) or The Library (burgundy, historic pub).

**Goals:** drive foot traffic, promote events/specials, generate catering & private-event revenue.
**Audience:** OU students 21+, locals, alumni, game-day crowds, event planners, job applicants.

**Key constraints:**
- Menus as **real web text** — no PDFs or menu images.
- **No online reservations.** No "Reserve" button anywhere. Guests must call.
- Events calendar with venue filters; gallery pages per venue.
- WCAG 2.1 AA accessibility.
- Click-to-call, click-for-directions, embedded maps, social links.

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Markup | Semantic HTML5 |
| Styling | **Bootstrap 5.3 via CDN** + `assets/css/styles.css` |
| Behavior | **Vanilla JS** only |
| Icons | Bootstrap Icons (CDN) |
| Fonts | Google Fonts |
| Hosting | **GitHub Pages** (deploy from `main`, root) |
| Build step | **None** |

**No build step** — every teammate edits and reloads; deploys with zero config. Nothing in the design requires a compiler.

---

## Dependencies (all CDN, no `package.json`)

Load in every page's `<head>`:

- Bootstrap 5.3 CSS — `https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css`
- Bootstrap Icons — `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css`
- Google Fonts — `https://fonts.googleapis.com/css2?family=FAMILY:wght@400;600;700&display=swap`
- Project styles, **always last** — `../assets/css/styles.css`

Before `</body>`:

- Bootstrap JS bundle — `https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js` (with `defer`)

> **Use relative paths** (`../assets/...`) from `blu/` and `library/`. Root-absolute paths (`/assets/...`) 404 on GitHub Pages project sites.

---

## Project Structure

~~~text
gl_dining_website/
├── index.html             
├── about.html
├── events.html
├── catering.html
├── private-events.html
├── careers.html
├── contact.html
├── privacy.html
├── accessibility.html
├── faq.html
├── blu/
│   ├── index.html         
│   ├── menus.html
│   ├── gallery.html
│   └── events.html
├── library/
│   ├── index.html         
│   ├── menus.html
│   ├── gallery.html
│   └── events.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── main.js
│   │   └── events-filter.js
│   └── images/
│       ├── blu/
│       ├── library/
│       └── shared/
├── .nojekyll
└── README.md
~~~

**Shared chrome** (header/nav/footer) is duplicated across pages. Copy the block
exactly, change only `aria-current` / `.active`. Shared styles live in
`styles.css` as classes (`.gld-btn`, `.venue-card`, `.menu-section`) — never
inline styles.

---

## Local Development

1. `git clone https://github.com/kendall-cousins/gl_dining_website.git`
2. `cd gl_dining_website`
3. `python3 -m http.server 8000` → visit `http://localhost:8000`

Or use the VS Code **Live Server** extension. Don't test via `file://` — maps, galleries, and mobile nav behave differently when served.

---

## Deployment (GitHub Pages)

**One-time setup** (owner: @kendall-cousins): Settings → Pages → Source: **Deploy from a branch** → Branch: **`main`**, Folder: **`/ (root)`**.

**Deploy:** merge PR into `main` → Pages rebuilds in ~1 minute → hard-refresh live URL.

---

## Git Workflow

- **Never commit directly to `main`.** Branch: `feature/<area>-<desc>`, `fix/<area>-<desc>`, `content/<page>`.
- Open a PR into `main`; have a teammate or bot reviewer review it; squash-merge.
- `git pull --rebase origin main` before pushing.

---

## Design System

**Colors** (define as CSS custom properties in `styles.css`. No hardcoded hex in HTML):

| Token | Use | Value |
|-------|-----|-------|
| `--gld-beige` | Group backgrounds | *TBD* |
| `--blu-navy` | Blu accents | *TBD* |
| `--library-burgundy` | Library accents | *TBD* |
| `--library-brick` | Library secondary | *TBD* |

**Typography:** one consistent font across all pages. Body ≥ 16px. Heading scale: h1 2.5rem → h2 2rem → h3 1.5rem.

**Buttons:** boxy, **outlined**. No borderless buttons, no arrow chevrons. Visible `:focus-visible` outline.

**Patterns:**
- **Homepage order:** GL Dining intro → Blu & Library cards side by side (hours, address, menu button) → shared content.
- Hours, phone, address visible **within 10 seconds** on every venue page.
- Venue CTA = call + directions only.
- Every background image needs a contrast scrim behind overlaid text.
- Footer: no duplicated links, no unexpected external jumps.
- **Empty states required.** No blank gaps (e.g., "no current openings").

---

## Team & Responsibilities

| Name | GitHub | Responsibilities |
|------|--------|------------------|
| Anna Zhang | [@azhang1025](https://github.com/azhang1025) | *TBD* |
| Ari Vega | [@ari3vega](https://github.com/ari3vega) | *TBD* |
| Cadence Walton | [@cadwalt](https://github.com/cadwalt) | *TBD* |
| Pierce Ogle | [@pierceogle](https://github.com/pierceogle) | *TBD* |
| Kendall Cousins | [@kendall-cousins](https://github.com/kendall-cousins) | Repo owner, Pages setup |

*Fill in at next team meeting. Suggested split: group pages · Blu pages · Library pages · shared components + styles · content/images/QA.*
