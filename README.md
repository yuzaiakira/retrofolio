# Retrofolio — Retro React Developer Portfolio Template

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Build and deploy portfolio](https://github.com/yuzaiakira/retrofolio/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/yuzaiakira/retrofolio/actions/workflows/pages.yml)

**Retrofolio** is a free, open-source, responsive React developer portfolio template with a retro editorial aesthetic, original pixel art, animated typography, dark mode, and GitHub Pages deployment.

Created by [Akira Yuzai](https://github.com/yuzaiakira), it combines vintage computing and minimalist developer-journal design with modern, familiar navigation. Use it as a personal website, software engineer portfolio, programmer resume, project showcase, or creative coding blog.

**[Live demo — Retrofolio](https://yuzaiakira.github.io/retrofolio/)** · [Source code](https://github.com/yuzaiakira/retrofolio) · [Report an issue](https://github.com/yuzaiakira/retrofolio/issues)

## Features

- **Responsive, mobile-first portfolio:** flexible layouts for phones, tablets, laptops, and desktop displays.
- **Retro pixel-art design:** original SVG illustrations, paper and graphite palettes, editorial typography, and hard-edged UI details.
- **Animated interface:** staggered headline reveals, page transitions, scroll animations, interactive project cards, and a replayable interactive CRT workstation.
- **Five retro themes:** Classic Paper, Graphite, Game Boy, Amber CRT and Vintage Macintosh; persistent selection.
- **Project showcase:** searchable, filterable projects with detailed case studies, technology tags, repository links, and project navigation.
- **Developer journal:** searchable articles, category filters, reading progress, and article navigation.
- **Interactive creative coding lab:** advanced pixel painter, palette explorer, Pong, safe simulated terminal and an original chiptune sequencer.
- **Printable resume:** project-based resume with browser print and PDF export.
- **Accessibility-aware UI:** keyboard navigation, visible focus states, semantic markup, and reduced-motion support.
- **Static deployment:** React, Vite, CSS, and GitHub Actions; no backend, database, external fonts, analytics, or API keys required.
- **Open source:** MIT-licensed source code that can be customized for another personal portfolio.

## Pages

The home page includes a public GitHub activity snapshot. Press Ctrl/Cmd+K (or use Search site) to find pages, projects, articles and themes.

| Page | Route | Description |
| --- | --- | --- |
| Home | `#/` | Developer introduction, selected projects, focus areas, and journal |
| Works | `#/works` | Searchable project archive |
| Project details | `#/works/:slug` | Project case study, technical stack, and source |
| Journal | `#/journal` | Searchable developer articles |
| Article details | `#/journal/:slug` | Article content and table of contents |
| Lab | `#/lab` | Pixel editor, palettes, Pong, terminal and chiptune sequencer |
| About | `#/about` | Personal introduction and development approach |
| Contact | `#/contact` | Public profile links and contact FAQ |
| Resume | `#/resume` | Printable project-based resume |
| Not found | Unknown hash route | Friendly recovery navigation |

## Technology stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| Vite | Development server and production bundling |
| JavaScript (ES modules) | Content, navigation, and interaction logic |
| CSS | Responsive layout, design tokens, themes, and motion |
| SVG and Canvas | Original pixel illustrations and PNG export |
| CSS and React state | Two-stage page transitions without browser-specific APIs |
| Node.js test runner | Content and routing tests |
| Playwright / Chromium | Browser interaction and responsive-layout tests |
| GitHub Actions / Pages | Automated build, verification, and static hosting |

## Getting started

Requirements: Node.js 22 or newer and npm.

```bash
git clone https://github.com/yuzaiakira/retrofolio.git
cd retrofolio
npm install
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`).

### Build and preview

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

### Testing

```bash
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

On Linux CI runners, use `npx playwright install --with-deps chromium` to install supported system dependencies. The browser suite covers five viewport widths (320, 390, 768, 1024, and 1440 pixels), navigation, project filters, theme persistence, lab interactions, animation, and reduced motion.

## Customize your portfolio

1. Edit [src/content.js](src/content.js) to replace the author name, biography, GitHub link, projects, skills, and journal entries.
2. Update the design tokens and layout in [src/styles.css](src/styles.css) and [src/editorial.css](src/editorial.css).
3. Adjust typography reveals and page animations in [src/motion.css](src/motion.css).
4. Customize the pixel illustrations in [src/PixelArt.jsx](src/PixelArt.jsx) and interactive components in [src/Editorial.jsx](src/Editorial.jsx).
5. Update [index.html](index.html), including the title, description, canonical URL, and social-sharing metadata, plus the favicon and deployment URLs for your own site.
6. Review the starter journal entries, public project descriptions, and resume before publishing. Replace author-specific content and links with your own verified information.

## Deploy to GitHub Pages

Retrofolio is built for static hosting under a GitHub repository subpath.

1. Fork or clone the repository.
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Push your changes to `main`, or manually run the **Build and deploy portfolio** workflow from the Actions tab.
5. After a successful deployment, open the Pages URL shown in the deployment details.

The workflow installs dependencies, runs tests, creates a production build, and publishes the generated `dist/` directory. Hash routing and relative asset paths support direct links on GitHub Pages without custom server rewrite rules.

Other static hosting services can serve the same production directory.

## Project structure

```text
retrofolio/
├── .github/workflows/pages.yml
├── browser-tests/portfolio.spec.js
├── public/favicon.svg
├── src/
│   ├── content.js
│   ├── main.jsx
│   ├── routes.js
│   ├── usePageTransition.js
│   ├── PixelArt.jsx
│   ├── Editorial.jsx
│   ├── styles.css
│   ├── editorial.css
│   └── motion.css
├── tests/content.test.js
├── index.html
├── package.json
├── playwright.config.js
├── vite.config.js
├── LICENSE
└── README.md
```

## Accessibility and performance

Motion is optional and respects the operating system's reduced-motion preference. Page navigation uses a visible 260 ms exit followed by a 540 ms entrance, driven by React state and CSS animation events, with bounded recovery timers. Reduced-motion navigation is immediate. The website avoids external font downloads, tracking scripts, and animation libraries. Pixel painting and palette experiments run locally in the browser.

The template includes homepage search and social-sharing metadata. Its hash-based routes are client-side views rather than independently prerendered pages, so search engines may not index individual articles and projects separately.

## Contributing

Issues and focused pull requests are welcome. Describe the problem, reproduction steps, and expected behavior. Run the tests and production build before submitting changes.

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Akira Yuzai. You may use, modify, and redistribute the software subject to the license notice requirements. Third-party dependencies retain their respective licenses.

The included project illustrations are conceptual artwork, not screenshots. Personal content and sample journal articles should be reviewed before reuse.

## Author

[Akira Yuzai](https://github.com/yuzaiakira) — software development, developer tools, web applications, and creative technology.

Made with ♥️ and a little ☕ by [Akira](https://github.com/yuzaiakira).

## Public GitHub activity

Run `npm run snapshot:github` before building to generate a static public-only activity snapshot for the GitHub profile in `src/content.js`. GitHub Actions refreshes it at deployment and daily. No visitor-side API calls or tokens are needed. The contribution heatmap reads GitHub's signed-out public profile calendar, with exact daily counts and intensity levels, and supports 28-day, 90-day and one-year views. It may include anonymized private counts only when GitHub already displays them publicly; no private repository data or credentials are fetched. The public HTML endpoint is not a versioned API, so changed or unavailable markup is shown as unavailable rather than replaced with estimated zeros. Other API limits are explicitly shown. The home workstation and Lab share a browser-only simulated terminal with command history and explicit site navigation (try `open works`). The home CRT provides a continuous Linux-style prompt, Enter submission, Tab completion, arrow-key history, Ctrl+C line cancellation, Ctrl+L screen clearing, and a native touch keyboard. No command buttons interrupt the screen. The CSS-built CRT case needs no image. The terminal does not execute operating-system commands. The audio sequencer only starts on user interaction.
