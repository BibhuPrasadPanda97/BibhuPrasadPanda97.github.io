# Design backups

The live site uses the **Fluent** design (`src/App.tsx`, `src/styles.css`).

## Showcase (backup design)
A microsoft.com product-page style layout using the same data, theme (light by default, with dark mode) and
experience counter.

- Source: `src/backup/ShowcaseApp.tsx` and `src/backup/showcase.css`
- To preview it locally, in `src/main.tsx` change the App import to `import App from "./backup/ShowcaseApp";`
- It is not part of the live site unless you switch that import.

## canvas-source/
The original design-canvas mockups for both designs (`.dc.html`), kept for reference only. They are not used by the build.
