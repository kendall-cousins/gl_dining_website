GL Dining website - project export

Pages (each .dc.html file holds its own HTML, CSS and JavaScript inline)
- GL Site.dc.html                 The full website: GL Dining home, blu, The Library, menus, bar/on tap, careers, contact
- GL Dining Final Design.dc.html  Prototype frame that shows GL Site at desktop and mobile size (entry page)
- GL Design System.dc.html        Colors, type and components
- GL Dining Sitemap.dc.html       Sitemap
- GL Dining Wireframes.dc.html    Wireframes (v1)
- GL Dining Wireframes v2.dc.html Wireframes (v2)

Shared scripts
- support.js     Runtime that renders the .dc.html pages (templating, state, components)
- image-slot.js  Image placeholder component used for photos

Content folders
- menus/    blu and The Library menu PDFs (linked from the Download PDF buttons)
- scraps/   Canvas image scraps
- uploads/  Team wireframes and design review documents

Notes
- The pages were authored in the Claude design editor. To view them in a browser, serve the folder
  from a local web server (for example: python3 -m http.server) rather than opening the files directly.
- Photos placed in image slots inside the editor are stored with the online project, not in these files.
- Fonts load from Google Fonts, so an internet connection is needed for the intended typography.
