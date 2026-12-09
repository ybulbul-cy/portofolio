# Yahia Bulbul — portfolio

Personal portfolio of Yahia Bulbul, Cybersecurity Engineering student at UCAS (Gaza) on the DevSecOps track.
Live at **https://ybulbul-cy.github.io/portofolio/**.

Every project has its own case file under `work/`, and the bigger ones have sub-pages
(for example `work/lacasa-mall/money/`). Every page has a direct “Back to the portfolio” button.

## Edit the content

All text lives in one file: `src/content.mjs` — projects, their sub-pages, the evidence board,
the about page, academics and the lab notebook. After editing, rebuild:

```bash
node src/build.mjs
```

That regenerates every `index.html`, the sitemap and `robots.txt`. No dependencies are needed (Node 18+).

- Add a project: add an object to `projects` in `src/content.mjs` and put its slug in `home.workOrder`.
- Add a sub-page: add an entry to that project's `pages` array.
- Add links: fill `youtube` or `devpost` in `site` and they appear in the footer.
- Cover illustrations are SVG, drawn in `src/covers.mjs`; diagrams are in `src/diagrams.mjs`.

## Structure

```
index.html, about/, academics/, work/, lab/, colophon/   generated pages
assets/css/site.css    design system and motion
assets/js/site.js      menu, board, dock, reveals (no libraries)
assets/fonts/          self-hosted fonts (SIL Open Font License)
assets/img/            portrait, social image, topology screenshot
assets/files/          downloadable Packet Tracer file
src/                   content and the static generator
```

The previous retro CRT-terminal version of the site is kept in the `legacy-crt-site` branch.
