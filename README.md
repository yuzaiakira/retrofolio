# Retrofolio — Retro React Developer Portfolio Template

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Build and deploy portfolio](https://github.com/yuzaiakira/retrofolio/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/yuzaiakira/retrofolio/actions/workflows/pages.yml)

**Retrofolio** is a free, open-source, mobile-first React developer portfolio template inspired by vintage computers, pixel art and minimalist editorial design. It combines an animated personal website, project case studies, developer blog, GitHub contribution dashboard, five retro themes, a Linux-style interactive CRT terminal and a creative coding playground.

Created by [Akira Yuzai](https://github.com/yuzaiakira). Use it as a software engineer portfolio, programmer resume, personal website, open-source project showcase or developer journal. It runs on static hosting, including GitHub Pages, without a backend, database or API credentials.

**[Explore the live demo](https://yuzaiakira.github.io/retrofolio/)** · [Projects](https://yuzaiakira.github.io/retrofolio/#/works) · [Creative Lab](https://yuzaiakira.github.io/retrofolio/#/lab) · [Report an issue](https://github.com/yuzaiakira/retrofolio/issues)

## Highlights

| Feature | What you get |
| --- | --- |
| Retro editorial design | Original SVG pixel illustrations, vintage typography, a CSS-built CRT computer and cohesive design tokens |
| Responsive portfolio | Mobile-first layouts, accessible navigation and printable resume |
| Interactive workstation | Linux-style command prompt, native keyboard input, scrollback, history and Tab completion |
| GitHub activity | Public contribution calendar, repository statistics, primary languages and recent commits |
| Global command palette | Search pages, projects, journal articles and themes with Ctrl/Cmd+K |
| Five retro themes | Classic Paper, Graphite, Game Boy, Amber CRT and Vintage Macintosh |
| Creative coding lab | Pixel editor, palette explorer, Pong, terminal and chiptune sequencer |
| Motion | Staggered title animation, two-stage page transitions, scroll reveals and hover interactions |
| Static deployment | Vite production build, automated tests and GitHub Pages workflow |
| MIT license | Customize and redistribute the source under the license terms |

## Interactive CRT workstation

The homepage features a vintage computer built entirely with CSS. Inside the CRT screen, a browser-based shell offers a continuous Linux-style prompt, scanlines, command output, scrollback and replayable startup. It uses native text input for keyboard editing and mobile touch input without a separate Run button or command toolbar.

Click the screen, type a command and press Enter:

```text
akira@retrofolio:~$ whoami
Akira Yuzai
akira@retrofolio:~$ ls
home/  works/  journal/  lab/  about/  contact/  resume/
akira@retrofolio:~$ open works
Opening works…
```

### Supported commands

| Command | Action |
| --- | --- |
| `help` | List supported commands |
| `whoami`, `about` | Display the portfolio author's name and introduction |
| `projects`, `skills` | Explore projects and technologies |
| `ls`, `pwd` | Display the simulated directory listing and location |
| `open <page>` | Navigate to home, works, projects, journal, lab, about, contact or resume |
| `github`, `date` | Display the public profile URL or local date and time |
| `history` | Show recent commands in the home workstation |
| `clear` | Clear the screen |

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| Enter | Submit the command |
| Up / Down | Recall command history |
| Tab | Complete commands and supported page names |
| Ctrl+C | Cancel the current input when no text is selected |
| Ctrl+L | Clear the screen |
| Ctrl+U | Clear the current input |
| Shift+Tab | Leave the shell using normal keyboard navigation |

The workstation is an explicitly simulated shell, not a Linux VM or remote command execution service. It does not execute arbitrary programs or access local files. The Lab terminal shares the same safe command interpreter, with a simpler input-and-button interface.

## GitHub contribution dashboard

The homepage includes a static snapshot of the configured public GitHub profile:

- Repository count, stars on listed repositories and followers.
- A calendar based on GitHub's signed-out public profile contribution data, not a count of PushEvents.
- 28-day, 90-day and one-year views, with daily counts, intensity levels, month labels and keyboard-accessible date selection.
- Primary languages across public non-fork repositories and recent public commits.
- Build-time data collection and a scheduled daily refresh.

The one-year view displays the latest 365 available days. The calendar may include anonymized private contribution counts only when GitHub already exposes them publicly. No private repository details or personal access token are collected. The calendar's public HTML endpoint is not a versioned API; incomplete or unavailable data is reported as unavailable instead of inventing zeros.

To refresh the snapshot locally:

```bash
npm run snapshot:github
```

The generated `public/github-activity.json` is served as a static file. Visitors do not need to call GitHub's API. The rest of the portfolio remains usable if GitHub data cannot be retrieved.

## Search and navigation

Press **Ctrl+K** (or **Cmd+K** on macOS), or select **Search site** on mobile. The command palette searches pages, projects, journal entries and themes. Use the arrow keys to navigate results, Enter to select and Escape to close.

The interface also includes project and article filters, browser history support, direct hash links, a reading progress indicator and Back to top navigation.

## Retro themes

| Theme | Style |
| --- | --- |
| Classic Paper | Warm paper, graphite text and muted rust accents |
| Graphite | Dark charcoal with warm editorial accents |
| Game Boy | Olive-green monochrome handheld aesthetic |
| Amber CRT | Warm amber text on a dark terminal-inspired palette |
| Vintage Macintosh | Neutral grayscale inspired by classic computers |

Choose a theme from the header or command palette. The selection persists locally across visits, with the system light/dark preference used on the first visit.

## Creative coding lab

All five experiments run locally in the browser.

| Experiment | Capabilities |
| --- | --- |
| Pixel Editor | 8×8 or 16×16 canvas, continuous pointer drawing, pencil, fill, eraser, undo/redo and PNG export |
| Palette Explorer | Three retro color palettes, live previews and clipboard export |
| Retro Pong | Play against a computer opponent with pointer, touch or keyboard controls; pause and reset |
| Interactive Terminal | Explore portfolio information and navigate pages through simulated commands |
| Chiptune Studio | Eight-step square-wave sequencer with note selection, BPM control, playback and clearing |

Audio starts only after user interaction. No uploads, tracking or account are required for these experiments.

## Pages

| Page | Route | Description |
| --- | --- | --- |
| Home | `#/` | Animated introduction, CRT workstation, selected projects, focus areas, journal and GitHub activity |
| Works | `#/works` | Searchable project archive and category filters |
| Project details | `#/works/:slug` | Case studies, technology stack, source links and next project |
| Journal | `#/journal` | Searchable developer articles and category filters |
| Article details | `#/journal/:slug` | Article content, table of contents and next entry |
| Lab | `#/lab` | Five interactive creative coding experiments |
| About | `#/about` | Personal introduction and development approach |
| Contact | `#/contact` | Public profile links and contact FAQ |
| Resume | `#/resume` | Printable, project-based resume |
| Not found | Unknown hash route | Friendly recovery navigation |

## Technology stack

- **React 18 and Vite 6:** component-based frontend and production bundling.
- **JavaScript ES modules and CSS:** design system, responsive layout, themes, route transitions and interactive components.
- **SVG, Canvas and Web Audio API:** original artwork, pixel export, arcade game and audio synthesis.
- **Node.js:** build-time GitHub data collection and unit tests.
- **Playwright and Chromium:** end-to-end browser, interaction and responsive-layout tests.
- **GitHub Actions and GitHub Pages:** automated verification, deployment and scheduled snapshot refresh.

No external fonts, animation libraries, analytics scripts or backend services are required at runtime.

## Getting started

Requirements: Node.js 22 or newer and npm.

```bash
git clone https://github.com/yuzaiakira/retrofolio.git
cd retrofolio
npm install
npm run snapshot:github
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`). The snapshot command is optional for local development; it requires internet access to obtain public GitHub data.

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

On Linux CI runners, use `npx playwright install --with-deps chromium` to install supported system dependencies. The automated suite covers routing, content, contribution parsing, command handling, responsive layouts at 320, 390, 768, 1024 and 1440 pixels, theme persistence, motion, global search, terminal keyboard and touch interactions, Lab tools, contribution calendar and footer alignment.

## Customize your portfolio

1. Edit [src/content.js](src/content.js) for the author name, biography, public GitHub profile, projects, skills and journal entries.
2. Update the design tokens and layout in [src/styles.css](src/styles.css), [src/editorial.css](src/editorial.css) and [src/expansion.css](src/expansion.css).
3. Adjust the theme definitions and command palette in [src/NavigationTools.jsx](src/NavigationTools.jsx).
4. Customize the CRT prompt and boot messages in [src/Terminal.jsx](src/Terminal.jsx), its frame in [src/workstation.css](src/workstation.css), and the simulated commands in [src/terminalCommands.js](src/terminalCommands.js). Update author-specific prompt and screen labels when forking.
5. Modify artwork in [src/PixelArt.jsx](src/PixelArt.jsx), experiments in [src/CreativeLab.jsx](src/CreativeLab.jsx) and animations in [src/motion.css](src/motion.css).
6. Refresh GitHub data with `npm run snapshot:github` after changing the profile URL.
7. Update [index.html](index.html), including title, description, canonical URL and social-sharing metadata; replace the favicon, homepage and repository URLs for your own site.
8. Review the starter journal entries, public project descriptions, links and resume before publication. Replace author-specific content with your own verified information.

## Deploy to GitHub Pages

1. Fork or clone the repository.
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Push your changes to `main`, or manually run the **Build and deploy portfolio** workflow from the Actions tab.
5. After a successful deployment, open the Pages URL in the deployment details.

The workflow installs dependencies, runs unit tests, refreshes the public GitHub snapshot, builds the site, runs browser tests and publishes `dist/` only after successful verification. A daily scheduled workflow also refreshes the public activity data. Hash routing and relative asset paths support direct links on GitHub Pages without custom server rewrites.

Other static hosting services can serve the same production directory.

## Project structure

```text
retrofolio/
├── .github/workflows/pages.yml
├── browser-tests/portfolio.spec.js
├── public/
│   ├── favicon.svg
│   └── github-activity.json
├── scripts/
│   ├── contribution-calendar.mjs
│   └── github-activity.mjs
├── src/
│   ├── content.js
│   ├── main.jsx
│   ├── routes.js
│   ├── usePageTransition.js
│   ├── PixelArt.jsx
│   ├── Editorial.jsx
│   ├── NavigationTools.jsx
│   ├── GitHubActivity.jsx
│   ├── ContributionCalendar.jsx
│   ├── CreativeLab.jsx
│   ├── Terminal.jsx
│   ├── terminalCommands.js
│   ├── styles.css
│   ├── editorial.css
│   ├── motion.css
│   ├── expansion.css
│   └── workstation.css
├── tests/
│   ├── content.test.js
│   ├── contribution-calendar.test.js
│   └── terminal.test.js
├── index.html
├── package.json
├── playwright.config.js
├── vite.config.js
├── LICENSE
└── README.md
```

## Accessibility, performance and discoverability

Retrofolio provides semantic content, keyboard navigation, visible focus states, touch-friendly controls and reduced-motion support. Page transitions use a 260 ms exit and 540 ms entrance, with immediate navigation for reduced-motion users. The contribution calendar has independent horizontal scrolling on small displays. Local experiments and the shell do not send visitor input to a server.

The homepage includes descriptive search metadata, a canonical URL and Open Graph/social-sharing tags. Hash-based routes are client-side views rather than individually prerendered documents; search engines may not index individual articles and projects separately.

## Contributing

Issues and focused pull requests are welcome. Describe the problem, reproduction steps and expected behavior. Run unit tests, production build and browser tests before submitting changes.

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Akira Yuzai. Use, modify and redistribute the software subject to the license notice requirements. Third-party dependencies retain their respective licenses.

The included project illustrations are conceptual artwork, not screenshots. Review personal content and sample journal articles before reuse.

## Author

[Akira Yuzai](https://github.com/yuzaiakira) — software development, developer tools, web applications and creative technology.

Made with ♥️ and a little ☕ by [Akira](https://github.com/yuzaiakira).
