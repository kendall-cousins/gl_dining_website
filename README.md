# The Library Bar & Grill website

Plain HTML, CSS and JavaScript. No build step, no frameworks. Every page works on GitHub Pages and also opens straight from your computer.

## Pages

| Page | File |
|---|---|
| Home (The Library) | `index.html` |
| Menu | `menu/index.html` |
| On tap | `on-tap/index.html` |
| Visit (hours, map, parking) | `visit/index.html` |
| Contact form | `contact/index.html` |
| Careers (job application) | `careers/index.html` |
| Not found | `404.html` |

Shared files: `assets/css/styles.css` (all styling) and `assets/js/site.js` (mobile menu, drink tabs, menu section bar, form checks, today's hours).
The menu PDF used by the Download PDF buttons is in `menus/`.

Old links to `index.html#visit`, `#contact` and `#apply` automatically forward to the new pages.

## Publish on GitHub Pages

1. Put the contents of this folder at the top level of the repository branch (so `index.html` sits at the root), or in a `docs/` folder.
2. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**, then choose the branch and `/ (root)` or `/docs`.
3. After a minute the site is live at `https://<username>.github.io/<repository>/`.

## Add photos

Every photo spot shows a labelled placeholder until a matching file exists. Put JPG files in `images/` using the exact names in `images/PHOTO-LIST.txt`. Use landscape photos, about 1600px wide for the hero and 1000px for cards, and keep each under about 400 KB.

## Make the forms send

Both the contact form and the job application send through FormSubmit. Each form's address is set in `FORM_ENDPOINTS` at the top of `assets/js/site.js`. If you clear an address, that form still checks what people type and shows its confirmation, but sends nothing.

Send a test application with a résumé attached and check that the file arrives.

## Editing content

Text, prices and hours are written directly in each page's HTML.

- **Hours** appear on the Visit page. The "Open today" box uses the `HOURS` table at the top of `assets/js/site.js`, so update that too when hours change.
- **Food** is on the menu page. **Drinks** are only on the on tap page (the menu's Drinks section just links there). Replace `menus/the-library-menu.pdf` with a new PDF of the same name to update the downloads.
- **Tap count:** the home page says how many beers are on tap in three places (page description, hero text, and the "on tap" heading). Keep it equal to the Drafts count on the on tap page.

## Things to check before launch

- **Form inbox:** both forms currently send to a personal address. Point `FORM_ENDPOINTS` at the restaurant's inbox before launch.
- **Custom domain:** if you use a custom domain or a `username.github.io` repository, set `SITE_ROOT` to `"/"` in the small script at the top of `404.html`.
