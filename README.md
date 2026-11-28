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

The homepage includes a static snapshot of the public GitHub profile configured in `retrofolio.config.js`:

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

## Customize your portfolio — one configuration file

Open **[retrofolio.config.js](retrofolio.config.js)** at the repository root. This is the single source of truth for personal identity, content and appearance. You do not need to edit React components, CSS or HTML to replace the original author's details.

| Section | Configuration |
| --- | --- |
| `site` | Site name, public URL, repository URL, language metadata, description, social description, favicon, initial theme, storage key and GitHub dashboard |
| `profile` | Name, credit name, GitHub URL, introduction, biography, interests, contact links, experience, education and resume text |
| `home` | Hero headline, issue/edition labels, workstation visibility and caption, focus areas, development process and contact headline |
| `footer` | Tagline, attribution prefix and optional attribution link |
| `terminal` | Username, hostname, directory, machine labels, boot messages, status, Lab greeting and custom text commands |
| `themes` | Theme names, CSS palette tokens, light/dark color scheme and CRT colors |
| `pixelArt` | Illustration colors |
| `lab` | Drawing colors, default paint color and palette explorer palettes |
| `projects`, `articles` | Complete project case studies and journal content |

### Quick personalization

Edit the corresponding values in the existing configuration. For example:

```js
// In the existing profile object:
name: 'Your Name',
creditName: 'Your Name',
github: 'https://github.com/your-username',
links: [
  { label: 'Email', url: 'mailto:you@example.com' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-profile/' }
],

// In site:
name: 'My Portfolio',
url: 'https://your-username.github.io/your-repository/',
repository: 'https://github.com/your-username/your-repository',
defaultTheme: 'light',

// In terminal:
username: 'developer',
hostname: 'portfolio',
directory: '~',
bootMessages: ['PORTFOLIO BIOS', 'Welcome to my workspace.'],
customCommands: { hello: 'Hello, visitor!' },
```

Replace the example projects and articles declared near the top of the file. Empty arrays are supported. Set optional GitHub or repository URLs to an empty string to remove their links. Set `site.githubActivity: false` to hide the dashboard and skip public data retrieval, or `home.showWorkstation: false` to hide the CRT. Extra contact links accept HTTPS and mailto URLs. All configuration is public: never store API keys, passwords or private data.

### Customize colors

Each theme contains `id`, `name`, `scheme`, `tokens` and `crt`. Copy an existing palette to add a theme with a unique ID, or edit the supplied palettes. Keep the required light and dark IDs for system preference and the quick toggle. Color values must be valid hexadecimal colors. Theme tokens control the page background, surface, text, muted text, accent, borders, strong surfaces, button text, drawing canvas, artwork backgrounds and shadows. CRT tokens control the case, edge, highlights, case text, screen and phosphor. The theme selector, startup theme and theme-color metadata are derived from the configuration. Check contrast and mobile layouts after changing colors.

### Validate and publish

```bash
npm run validate:config
npm run snapshot:github
npm run build
npm run preview
```

The Vite build generates the homepage SEO metadata, social tags, canonical URL, favicon link and theme CSS from the configuration. The GitHub snapshot is tied to the configured account; a snapshot from another user is not displayed. Rebuild after changing configuration; restart the development server if build-time metadata or theme settings change.

The regression suite uses a frozen demo configuration and a separate alternate-profile fixture, so changing your name, projects or themes does not invalidate demo-specific tests. Test builds use separate output directories and never modify the live configuration or production `dist/`.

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
├── retrofolio.config.js       # Edit this file to personalize the site
├── customization-tests/configuration.spec.js
├── scripts/
│   ├── contribution-calendar.mjs
│   ├── github-activity.mjs
│   └── test-builds.mjs
├── src/
│   ├── content.js             # Configuration exports
│   ├── configSchema.js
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
│   ├── terminal.test.js
│   ├── config.test.js
│   └── fixtures/              # Test-only configurations
├── index.html
├── package.json
├── playwright.config.js
├── vite.config.js
├── LICENSE
└── README.md
```

## Accessibility, performance and discoverability

Retrofolio provides semantic content, keyboard navigation, visible focus states, touch-friendly controls and reduced-motion support. Page transitions use a 260 ms exit and 540 ms entrance, with immediate navigation for reduced-motion users. The contribution calendar has independent horizontal scrolling on small displays. Local experiments and the shell do not send visitor input to a server.

The homepage includes configuration-generated descriptive search metadata, a canonical URL and Open Graph/social-sharing tags. Hash-based routes are client-side views rather than individually prerendered documents; search engines may not index individual articles and projects separately.

## Contributing

Issues and focused pull requests are welcome. Describe the problem, reproduction steps and expected behavior. Run unit tests, production build and browser tests before submitting changes.

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Akira Yuzai. Use, modify and redistribute the software subject to the license notice requirements. Third-party dependencies retain their respective licenses.

The included project illustrations are conceptual artwork, not screenshots. Review personal content and sample journal articles before reuse.

## Author

[Akira Yuzai](https://github.com/yuzaiakira) — software development, developer tools, web applications and creative technology.

Made with ♥️ and a little ☕ by [Akira](https://github.com/yuzaiakira).
