# Retrofolio

A React developer portfolio for Akira Yuzai, inspired by vintage computer journals and pixel art. English-only, responsive, accessible, and designed for static hosting.

## Pages

Home, Works with search and category filters, project detail pages, Journal with search and article pages, Lab with a working pixel painter and PNG export, About, Contact, printable Resume, and a not-found page.

## Development

Requires Node.js 22+.

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

## GitHub Pages

In repository Settings > Pages, select GitHub Actions as the source. The included workflow builds and deploys on pushes to main (or manual dispatch). The expected address is https://yuzaiakira.github.io/retrofolio/. Hash routing and relative Vite assets allow deep links without server rewrites.

## Customize

- Edit src/content.js for profile, public project links and journal entries.
- Edit src/styles.css for themes, layout and typography.
- Edit src/PixelArt.jsx for the original inline pixel illustrations.
- Add verified contact links and full resume details when available. The included resume is project-based; journal entries are starter content and should be reviewed before publication.

No external fonts, analytics, backend, or API keys are required. The contact page links to public GitHub resources instead of a nonfunctional form. The pixel painter runs entirely in the browser.

## Content

Public project descriptions are based on the linked repositories. Pixel illustrations are conceptual artwork, not screenshots. Review all personal copy before publishing. 

## Editorial edition

The expanded portfolio includes an index strip, focus areas, article categories, case-study contents and next-entry links, a palette explorer, contact FAQ, and restrained route/section animation. Motion respects reduced-motion preferences. Journal entries are editorial starter copy, not verified historical publications.

## Motion edition

The home headline uses staggered, clipped typography reveals. The workstation has a replayable startup animation. Hash navigation progressively uses native View Transitions with an immediate CSS entrance fallback; browser history and direct links are preserved. Motion is disabled for reduced-motion preferences. Browser tests exercise the motion states, fallback, history, and rapid navigation.
