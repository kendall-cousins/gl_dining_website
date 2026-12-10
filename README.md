# The Library Bar & Grill website

Plain HTML, CSS and JavaScript. No build step, no frameworks. Every page works on GitHub Pages and also opens straight from your computer.

Contact and Careers are sections on the home page (`#contact` and `#apply`).

## Pages

| Page | File |
|---|---|
| Home (The Library), including Visit, Contact (`#contact`) and Careers application (`#apply`) | `index.html` |
| Menu | `menu/index.html` |
| On tap | `on-tap/index.html` |
| Not found | `404.html` |

Shared files: `assets/css/styles.css` (all styling) and `assets/js/site.js` (mobile menu, drink tabs, menu section bar, form checks, today's hours).
The menu PDF used by the View PDF buttons is in `menus/`.

## Publish on GitHub Pages

1. Put the contents of this folder at the top level of the repository branch (so `index.html` sits at the root), or in a `docs/` folder.
2. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**, then choose the branch and `/ (root)` or `/docs`.
3. After a minute the site is live at `https://kendall-cousins.github.io/gl_dining_website/`.

## Add photos

Photos live in `images/media/`. `images/PHOTO-LIST.txt` lists which file appears where on each page. To swap a photo, replace its file with one of the same name. Drink photos are set in `content/drinks.js`. Use landscape photos, about 1600px wide for large photos and 1000px for cards, and keep each under about 400 KB. If a home page food or flight photo is missing, its spot shows a labelled placeholder.

## Make the forms send

The contact form keeps the site's own design but sends its answers to a Google Form, which saves them to a linked Google Sheet and can email you for each new response. The Form's `formResponse` URL is in `FORM_ENDPOINTS.contact`, and each question's `entry.###` ID is in `GOOGLE_FORM_FIELDS`, both at the top of `assets/js/site.js`. If you add, delete or recreate a question in the Google Form, update its ID there.

The job application works the same way with its own Google Form ("Work at The Library"): its URL is in `FORM_ENDPOINTS.application` and its question IDs are in `GOOGLE_FORM_FIELDS.application`. Multiple-choice and checkbox answers on the site must match the Google Form's choices exactly (for example "Line Cook" and "18-20" with a plain hyphen).

Google Forms can't accept file uploads from the site, so applicants paste a link to their résumé instead.

## Editing content

**For the owner:** see [HOW-TO-UPDATE.md](HOW-TO-UPDATE.md), a step-by-step guide to changing the tap list and menu.

- **Drinks and food menu** live in `content/drinks.js` and `content/menu.js`. `site.js` builds the On tap and Menu pages from them, including the tab counts, the home page "beers on tap" count and the MIO flight list. Don't edit those rows in the page HTML. They're no longer there. If a data file has a syntax error, the page shows a "could not load" message with a link to the PDF, and logs the reason to the browser console.
- **Hours** come from the `HOURS` table at the top of `assets/js/site.js`. It fills the "Open today" box, the opening hours Google reads from the restaurant details in the home page `<head>`, and the weekly hours in the home page Visit section, grouping days in a row with the same hours (for example "Mon–Thu"). The hours typed in the Visit section's HTML only show if JavaScript doesn't run; update them too when hours change.
- **PDF menu:** replace `menus/the-library-menu.pdf` with a new PDF of the same name to update the downloads.
- Other text (happy hour wording, page intros) is written directly in each page's HTML.

## Things to check before launch

- **Custom domain:** if you use a custom domain or a `username.github.io` repository, set `SITE_ROOT` to `"/"` in the small script at the top of `404.html`.
- **Google restaurant details:** the JSON-LD block in the `<head>` of `index.html` has the address, phone, price range, social links and the site's web address. If any of those change, or the site moves to a custom domain, update the URLs there. Check it with Google's Rich Results Test (search.google.com/test/rich-results).
- **Link previews:** each page's `<head>` has `og:` tags with full web addresses (`og:url`, `og:image`) pointing at `kendall-cousins.github.io/gl_dining_website/`. If the site moves to a custom domain, update them. Check a preview with Facebook's Sharing Debugger (developers.facebook.com/tools/debug).
