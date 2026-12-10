# The Library website: design standards

This is the reference for how the site looks and behaves. Read it before adding a page, a section or a button. When something here and the code disagree, fix one of them so they match again.

All styling lives in `assets/css/styles.css`. The current look is the **dark theme** block at the end of that file. It overrides the original light styles above it (see [How the CSS is organised](#how-the-css-is-organised)).

---

## 1. Look and feel

The Library is an English-style pub in a 1920s house: dark wood, green walls, brass lamps, a maroon sign under a green awning. The site should feel like being inside it:

- **Warm and dark, not black.** Backgrounds are dark brown with a subtle grain, like worn leather or an old wall.
- **Three brand colours, each with one job.** Red frames the page, green marks features and selections, gold marks actions and small details. See [Colour](#2-colour).
- **Calm.** One accent per element, no movement on hover, no decoration for its own sake. Photos of food, beer and the interior do the heavy lifting.

---

## 2. Colour

### Palette

| Role | Token | Value | Where it's used |
|---|---|---|---|
| Page background | `--bg` | `#211b16` | The page itself, form fields |
| Panel | `--surface` | `#2a231d` | Info strip, happy hour section, cards, form card |
| Raised panel | `--surface2` | `#332a22` | Selected drink row, photo placeholders |
| Divider | `--line` | `#463b31` | Borders and rules between rows |
| Text | `--ink` | `#efe6d6` | Headings and main text (cream, never pure white) |
| Secondary text | `--ink2` | `#d2c7b4` | Lead paragraphs, notes |
| Quiet text | `--muted` | `#a69a88` | Descriptions, small labels |
| **Red** (oxblood) | — | `#5c1a24` | Header and footer only |
| **Green** | `--lib` | `#264621` | Feature panels, selected states, badges |
| **Gold** | `--gold2` | `#c9a45c` | Buttons, labels, underlines, small accents |
| Light gold | `--gold3` | `#d9bb7c` | Gold text and links on dark backgrounds |
| Error | `--err` | `#e5776d` | Form errors |
| Success | `--ok` | `#4f9a6c` | Form success ticks, completed steps |

### What each brand colour is for

**Red is a frame, not an accent.** It's used for the header and footer, and nothing else. No red buttons, borders, tags or selected states. (`--ox`/`--maroon` still exist in the CSS from earlier versions; don't use them for new work.)

**Green means "featured" or "selected":**
- Feature panels: the home page hero, the On Tap happy hour banner.
- Selected state of tabs and menu sections (On Tap tabs, menu section bar).
- Badges like "Updated monthly".
- Small trims, like the strip under each "Inside The Library" photo.

**Gold means "you can act on this" or "look here":**
- Every primary button and every secondary button outline (see [Buttons](#4-buttons)).
- Small uppercase labels above headings ("FROM THE KITCHEN").
- The nav's current-page underline and hover underline.
- Lines under menu section headings, the marker on the selected drink row, the strip across the top of the drink card.
- Selected form options (Contact topic, Careers days and age).

**If you're unsure:** dark panel + cream text + one gold detail is always safe.

---

## 3. Texture

The page background, header, footer, and the dark and green panels all carry the same two-layer texture: a fine grain plus faint darker patches. Both are generated in CSS (`--grain` and `--blotch`), so there are no image files to manage.

- Any new **panel or band** gets the texture: add its selector to the "grungy texture" rule.
- **Photos and buttons never** get the texture.

---

## 4. Buttons

### The rules

1. **Primary = solid gold with dark text**, on every background. It's the one thing we most want people to do in that spot.
2. **Secondary = outline only, no fill.** The outline is gold on the dark page and cream on green or red panels.
3. **One primary per group, always first**, followed by up to two secondaries. Never two solid buttons side by side.
4. **No red buttons.** Red is reserved for the header and footer.
5. **All buttons are 48px tall.** Don't add one-off heights or padding with inline styles.

### Which class to use

The HTML still uses several class names from earlier designs. They're mapped to two styles:

| Style | Use these classes | Examples |
|---|---|---|
| Primary | `btn btn-dark` (preferred). Also mapped: `btn-goldfill`, `btn-gold2`, `btn-solid` | View menu, See the tap list, Find us, Get directions, Send message |
| Secondary | `btn btn-line` (preferred). Also mapped: `btn-ghost`, `btn-white` | View PDF, View full menu, Brewer website, Call The Library |

For new buttons, use `btn btn-dark` and `btn btn-line`. On a green or red panel, `btn-line` automatically switches to the cream outline once that panel is in the button rules (the home hero and happy hour banner already are).

### Examples

```html
<div class="btn-row">
  <a class="btn btn-dark" href="../index.html#visit">Get directions</a>
  <a class="btn btn-line" href="tel:+14053667465">Call The Library</a>
</div>
```

### Wording

- Start with a verb, keep it short: "View menu", "Get directions", "Send message".
- Mark links that leave the site with ↗ ("Brewer website ↗").
- Phone actions say "Call", plus the number where there's room.

### The header Call button

The Call button in the header is gold and solid, like a primary button, but it's styled with the nav: small uppercase letters and 42px tall. On narrower screens it shortens to "CALL". On phones, the Call button in the header, the menu and the bottom bar are all gold too.

---

## 5. Hover, focus and selected states

### Hover

Every interactive element uses one of these, and they all fade in over 0.15s. **Nothing moves, grows, tilts or changes colour family on hover.**

| Element | Hover |
|---|---|
| Solid buttons (primary, header Call, selected tab/section/option) | Slightly brighter (`filter: brightness(1.15)`) |
| Gold outline buttons, photo arrows | Faint gold fill, border lightens |
| Cream outline buttons (on green or red) | Faint white fill, border turns white |
| Unselected tabs and menu sections | Faint green fill, green border (preview of their green selected state) |
| Unselected form options | Faint gold fill, gold border (preview of their gold selected state) |
| Drink rows | Very faint highlight |
| Nav links | Text turns white, gold underline slides in |
| Plain text links | Light gold |

**Rule of thumb:** an element's hover previews the colour it turns when selected. Don't introduce a new hover colour.

### Selected and current states

| Element | Selected look |
|---|---|
| Nav link for the current page | White text, gold underline |
| On Tap tab, menu section button | Solid green |
| Form option (topic, days, age) | Solid gold with a ✓ |
| Drink row | Raised panel, gold marker on the left, gold arrow |
| Breadcrumb current page | Light gold |

### Focus

Keyboard focus shows a 3px gold outline (`:focus-visible`). Never remove it.

---

## 6. Typography

| Font | Used for |
|---|---|
| **Libre Caslon Text** (serif, `--serif`) | Page titles, section headings, dish and drink names in large type, the footer wordmark |
| **Hanken Grotesk** (sans, `--sans`) | Body text, buttons, forms, nav, labels, prices |

- **Headings** are serif, regular weight, in sentence case: "Regulars' favorites", "Hours & location".
- **Labels above headings** (`.eyebrow`, `.label`) are small uppercase sans with wide letter spacing, in gold. The nav uses the same style.
- **Nav links** are written in normal case in the HTML ("On Tap") and turned uppercase by CSS. Don't type them in capitals.
- **Page names are title case** wherever they're used as names: "On Tap", "Menu", "Careers". In ordinary sentences, "beers on tap" stays lowercase.
- Sizes come from the tokens `--h1`, `--h1r`, `--h2` and `--h3`, which shrink automatically on phones. Use those instead of fixed sizes.

---

## 7. Layout and spacing

- **Side margins:** `--px` (64px on desktop, widening on large screens; 20px on phones).
- **Space between sections:** `--sec` (96px desktop, 56px phone). **Gap inside grids:** `--gap`.
- **Phone layout** starts at **820px wide and below.** Columns stack, the nav becomes a menu button, and a Call / Directions bar is fixed to the bottom of the screen.
- **Nav breakpoints:** below 1180px the header Call button drops the phone number; below 1000px the nav links tighten.
- Square corners everywhere. No rounded buttons or cards.

---

## 8. Header, footer and logo

- **Header:** oxblood with texture and a thin gold line underneath. Logo on the left, nav links and the gold Call button on the right. Nav order: Home, Menu, On Tap, Visit, Contact, Careers.
- **Footer:** matches the header (oxblood, texture, thin gold line on top).
- **Logo:** use `images/library-logo-badge.png`. It has a transparent background, so it sits cleanly on the textured header. The older `.jpg` versions have the old green background baked in and will show as a box on anything else.

---

## 9. Content conventions

These keep the site from contradicting itself.

- **Drinks live in one place:** `content/drinks.js`. It fills the On Tap page, its tab counts, the beer flight list and the "beers on tap" count on the home page. Never type drinks or tap counts into the HTML.
- **Happy hour wording** must match on the home page and On Tap.
- **Hours live in one place:** the `HOURS` table in `assets/js/site.js`. It fills the "Open today" box, the weekly hours in the home page Visit section and the opening hours in the Google restaurant details (JSON-LD) in the home page `<head>`. The hours typed in the Visit section's HTML are only a fallback for when JavaScript doesn't run, so keep them roughly in step.
- **Phone number:** written as (405) 366-7465, linked as `tel:+14053667465`.
- **Photos** always have descriptive alt text (what's in the picture, not "photo of food").

---

## 10. Accessibility

Contrast was checked against the WCAG AA level (4.5:1 for normal text):

| Pair | Ratio |
|---|---|
| Cream text on page background | 13.8 |
| Quiet text on panels | 5.6 |
| Light gold text on page background | 9.2 |
| Dark text on gold buttons | 7.8 |
| Cream text on green | 8.8 |
| Nav text on red header | 9.6 |
| Gold on green | 4.5 (just passes; use light gold or cream for small text on green) |

- Keep the gold focus outline.
- Animations are switched off for people who ask their device for reduced motion (already handled in the CSS).
- Tabs, the drink list and forms use proper button, tab and label markup. Keep it that way when adding new ones.

---

## 11. How the CSS is organised

`assets/css/styles.css` has two layers:

1. **The original light styles** (top of the file). These still define layout, sizes and structure for every component.
2. **The dark theme** (from the "DARK THEME" comment to the end). This overrides colours, adds the texture, and holds the button and hover rules described above.

Known clean-up for later:
- Fold the dark theme into the base styles so each component is defined once.
- Rename the legacy button classes in the HTML to just two (`btn-dark` and `btn-line`, or new `btn-primary` and `btn-secondary`).
- Move remaining inline `style="…"` colours in the HTML into the stylesheet.

Until then, **put new styles in the dark theme block**, and check them against this document.

### Checklist for new work

- [ ] Uses palette tokens, not new hex values.
- [ ] Red only in the header/footer; green for featured or selected; gold for actions and details.
- [ ] Buttons: one gold primary first, outline secondaries after, 48px tall.
- [ ] Hover uses one of the patterns in section 5; nothing moves.
- [ ] Panels have the texture; photos and buttons don't.
- [ ] Headings in sentence case, page names in title case.
- [ ] Checked at phone width (820px and below).
- [ ] Contrast of any new text/background pair is at least 4.5:1.
