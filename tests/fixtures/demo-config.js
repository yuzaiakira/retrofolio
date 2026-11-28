// Frozen regression-test fixture. Do not edit when personalizing the site.
// Retrofolio configuration. Edit this file to personalize the website.
// Everything here is public: never put credentials, tokens or private information in it.
// Project and journal entries below are examples from the original author's portfolio.
const profile = {
  name: 'Akira Yuzai',
  github: 'https://github.com/yuzaiakira',
  intro: 'Software developer exploring the intersection of practical engineering and creative technology.',
  interests: ['Rust', 'Python', 'JavaScript', 'React', 'Web development', 'Developer tools', 'Game technology', 'Open source'],
};
const projects = [
  {slug:'retro-browser-gaming', title:'Retro Browser Gaming', category:'Web', type:'Browser game launcher', status:'Source available', year:'', stack:['Next.js','Django','WebAssembly'], art:'arcade', url:'https://github.com/yuzaiakira/retro-browser-gaming', summary:'A browser launcher for legally redistributable retro and homebrew games.', sections:[['Overview','A browser-based library and launcher focused on local game storage, offline play and a portable web experience.'],['Engineering','The source combines a Django catalog API, a Next.js PWA, resumable downloads, browser storage and isolated WebAssembly emulator frames.'],['Design trade-offs','A browser-based approach prioritizes installation-free access, but local storage quotas, offline caching and input compatibility require careful testing.'],['Current scope','The public source includes a first-party HTML5 game. Some emulator payloads require separately authorized assets; physical gamepad, iOS Safari and staging HTTPS validation remain open.']]},
  {slug:'kourosh-py',title:'Kourosh.py',category:'Tools',type:'Desktop application framework',status:'Experimental alpha',year:'',stack:['Python','Rust','React','WebView2'],art:'terminal',url:'https://github.com/yuzaiakira/kourosh.py',summary:'A Python-first desktop application framework with a Rust host and web UI.',sections:[['Overview','Python owns the application logic while a small Rust host manages the Windows window and WebView2 lifecycle.'],['Engineering','The source includes a default-deny asynchronous bridge, embedded CPython, a Python SDK and CLI, and vanilla and React templates.'],['Design trade-offs','The desktop host is intentionally small while the Python and web layers handle application behavior. The bridge is bounded and default-deny rather than exposing arbitrary host operations.'],['Current scope','The project is experimental alpha software. Real Windows machine validation and publication to PyPI remain pending.']]},
  {slug:'retrofolio',title:'Retrofolio',category:'Web',type:'Personal portfolio',status:'Portfolio template',year:'2026',stack:['React','Vite','CSS'],art:'journal',url:'https://github.com/yuzaiakira/retrofolio',summary:'A responsive developer journal inspired by vintage computing and editorial design.',sections:[['Overview','A personal site designed around clear navigation, readable typography and original pixel illustrations.'],['Engineering','A static React application with hash-based navigation, responsive CSS, a persistent color theme and GitHub Pages deployment.'],['Accessibility and delivery','The portfolio uses semantic navigation, keyboard controls, responsive layouts, optional motion and static deployment.'],['Design','Paper tones, graphite surfaces, restrained accents and a journal-like visual system create a retro identity without sacrificing usability.']]}
];
const articles = [
  {slug:'designing-for-clarity',title:'Designing for clarity, not nostalgia',category:'Design',minutes:3,summary:'How retro-inspired interfaces can remain accessible and easy to navigate.',sections:[['Clarity first','A familiar navigation system gives readers a reliable starting point. Retro decoration should support the content rather than become a prerequisite for using the interface.'],['Make the small screen the baseline','Stack content before introducing wide layouts. Keep controls large, preserve reading order, and avoid interactions that only work on hover.'],['A restrained visual language','Pixel illustrations, a few hard-edged borders and a warm paper palette can establish a strong identity without affecting the legibility of body text.']]},
  {slug:'static-sites',title:'A small case for static websites',category:'Engineering',minutes:3,summary:'Why a portfolio does not always need a backend.',sections:[['Start with the problem','A portfolio primarily presents information. Static hosting makes it possible to ship content with fewer moving parts and minimal operational overhead.'],['Navigation matters','On a static host without rewrite rules, hash-based client routes are a straightforward way to support direct links and browser history.'],['Keep the escape hatch','Use structured content and reusable components so that adding a backend or moving to a different host remains a deliberate future decision.']]}
  ,{slug:'small-tools-big-ideas',title:'Small tools, big ideas',category:'Engineering',minutes:3,summary:'Keeping creative software approachable by starting with a small, useful core.',sections:[['Find the smallest useful workflow','A tool can begin with one reliable interaction. A pixel editor, for example, needs predictable drawing before it needs a long list of filters.'],['Keep feedback close','Make changes immediately visible and keep destructive actions reversible where possible. A small interface becomes more useful when its behavior is predictable.'],['Expand with intention','Add features when they solve a real workflow problem. A coherent set of tools is more valuable than a long list of incomplete controls.']]},
  {slug:'the-language-of-pixels',title:'The visual language of pixels',category:'Design',minutes:3,summary:'Using a limited visual vocabulary to build a recognizable identity.',sections:[['Shape before detail','A clear silhouette can communicate the purpose of an icon even with a small canvas. Keep pixel edges crisp and avoid details that disappear at mobile sizes.'],['A restrained palette','Choose a few colors with distinct roles: surface, ink, accent and supporting tones. Verify that text stays readable in both light and dark environments.'],['Motion with purpose','A brief transition can communicate a change of state. Avoid continuous decorative movement and respect reduced-motion preferences.']]}
];

export default {
  site: {
    name: 'Retrofolio',
    url: 'https://yuzaiakira.github.io/retrofolio/',
    repository: 'https://github.com/yuzaiakira/retrofolio',
    language: 'en',
    description: 'Explore a developer portfolio, software projects, engineering journal and pixel-art experiments.',
    socialDescription: 'A personal journal of code, tools and creative experiments.',
    favicon: './favicon.svg',
    defaultTheme: 'system', // system, light, dark, or another theme ID
    storageKey: 'retrofolio-theme',
    githubActivity: true,
  },
  profile: {
    ...profile,
    creditName: 'Akira',
    // Optional additional public links (HTTPS or mailto:).
    links: [],
    bio: 'I explore software engineering through personal projects, developer tools, web applications and game-related technology. I care about readable interfaces, thoughtful architecture and learning by building.',
    aboutSummary: 'I enjoy making software that feels intentional — from web experiences to desktop tools and experiments in game technology.',
    resumeSummary: 'Focused on software engineering, responsive web interfaces, developer tooling and creative technology.',
    experience: [], // { title: 'Role', organization: 'Company', period: '2024–2026', description: 'What you did' }
    education: [], // same fields as experience
    resumeNote: 'This project-based résumé includes public work; formal employment and education details are not listed.',
  },
  home: {
    headline: ['THINK.', 'CODE.', 'CREATE.'],
    issue: 'Independent developer / Personal portfolio',
    edition: 'VOL. 01 — 2026',
    contactTitle: "Let's build something together.",
    workstationTitle: 'THE WORKSTATION',
    workstationCaption: 'A little corner of the past, built for the web.',
    showWorkstation: true,
    focusAreas: [
      {title:'Software engineering',description:'Thoughtful architecture, maintainable code and practical developer tooling.',art:'terminal'},
      {title:'Web experiences',description:'Responsive interfaces that remain clear, fast and approachable.',art:'journal'},
      {title:'Creative technology',description:'Game-related tools, pixel experiments and unusual ideas worth exploring.',art:'arcade'}
    ],
    process: [
      ['Understand','Define the problem and the people using the software.'],
      ['Build','Start with a small working solution and iterate deliberately.'],
      ['Refine','Test behavior, improve the interface and document trade-offs.'],
      ['Share','Make the work understandable through source and clear explanations.']
    ]
  },
  footer: {
    tagline: 'Designed for people. Inspired by pixels.',
    creditPrefix: 'Made with ♥️ and a little ☕ by ',
    creditUrl: '', // empty = profile.github
  },
  terminal: {
    username: 'akira', hostname: 'retrofolio', directory: '~',
    machineName: 'RETRO / 86', machineLabel: 'PERSONAL COMPUTER',
    screenLabel: 'TTY 1 / SHELL', status: 'SYSTEM READY',
    bootMessages: ['RETROFOLIO BIOS  v1.0','[OK] Portfolio shell loaded.','Welcome, visitor. Type help to explore.'],
    labWelcome: 'Retrofolio shell 1.0',
    // Extra commands return plain text, never executable code.
    customCommands: {},
  },
  // Every palette includes the same CSS color tokens and CRT colors.
  themes: [
  {
    "id": "light",
    "name": "Classic Paper",
    "scheme": "light",
    "tokens": {
      "bg": "#f3f0e5",
      "surface": "#e9e5d7",
      "ink": "#30352e",
      "muted": "#62685b",
      "accent": "#925039",
      "line": "#aaa99a",
      "strong": "#343a31",
      "button-text": "#f3f0e5",
      "canvas": "#e6dfce",
      "art": "#dcd8c7",
      "shadow": "#30352e21"
    },
    "crt": {
      "case": "#c7bda3",
      "edge": "#766f5f",
      "light": "#f0e5c7",
      "text": "#403b31",
      "screen": "#18231c",
      "phosphor": "#c5d8ad"
    }
  },
  {
    "id": "dark",
    "name": "Graphite",
    "scheme": "dark",
    "tokens": {
      "bg": "#20231f",
      "surface": "#2b3028",
      "ink": "#eee9da",
      "muted": "#b7bcaa",
      "accent": "#e0a17e",
      "line": "#666d60",
      "strong": "#c3caac",
      "button-text": "#20231f",
      "canvas": "#393f34",
      "art": "#505648",
      "shadow": "#0000003d"
    },
    "crt": {
      "case": "#81796a",
      "edge": "#504a40",
      "light": "#a59a85",
      "text": "#f5ebd6",
      "screen": "#18231c",
      "phosphor": "#c5d8ad"
    }
  },
  {
    "id": "gameboy",
    "name": "Game Boy",
    "scheme": "light",
    "tokens": {
      "bg": "#cbd59b",
      "surface": "#b9c68a",
      "ink": "#263b22",
      "muted": "#354c2c",
      "accent": "#3d582b",
      "line": "#819357",
      "strong": "#263b22",
      "button-text": "#e3eac1",
      "canvas": "#d7e0ad",
      "art": "#a9ba77",
      "shadow": "#263b2229"
    },
    "crt": {
      "case": "#a9b879",
      "edge": "#52633a",
      "light": "#dbe4a9",
      "text": "#403b31",
      "screen": "#18231c",
      "phosphor": "#c5d8ad"
    }
  },
  {
    "id": "amber",
    "name": "Amber CRT",
    "scheme": "dark",
    "tokens": {
      "bg": "#201b14",
      "surface": "#362b1c",
      "ink": "#f0d09a",
      "muted": "#d0aa72",
      "accent": "#f0ad55",
      "line": "#836640",
      "strong": "#e9bd77",
      "button-text": "#201b14",
      "canvas": "#44321e",
      "art": "#4a3924",
      "shadow": "#0005"
    },
    "crt": {
      "case": "#81796a",
      "edge": "#504a40",
      "light": "#a59a85",
      "text": "#f5ebd6",
      "screen": "#201a12",
      "phosphor": "#f0c27d"
    }
  },
  {
    "id": "macintosh",
    "name": "Vintage Macintosh",
    "scheme": "light",
    "tokens": {
      "bg": "#e7e5df",
      "surface": "#d8d6cf",
      "ink": "#292929",
      "muted": "#505050",
      "accent": "#414141",
      "line": "#92918c",
      "strong": "#292929",
      "button-text": "#f2f1eb",
      "canvas": "#f2f1eb",
      "art": "#c9c7c0",
      "shadow": "#0002"
    },
    "crt": {
      "case": "#c8c6bf",
      "edge": "#77756f",
      "light": "#eeede7",
      "text": "#403b31",
      "screen": "#222222",
      "phosphor": "#efeee8"
    }
  }
],
  pixelArt: {ink:'#343b32',shadow:'#797b68',case:'#c2b9a2',screen:'#a9b393',accent:'#a45d43',paper:'#ece4ce'},
  lab: {
    paintColors: ['#343b32','#a45d43','#a9b393','#c2b9a2','#f3f0e5','#617b93','#d6a64f',''],
    defaultPaint: '#a45d43',
    palettes: [
      {name:'Paper & graphite',colors:['#F3F0E5','#30352E','#925039','#A9B393','#E9E5D7']},
      {name:'Midnight terminal',colors:['#20231F','#EEE9DA','#E0A17E','#C3CAAC','#505648']},
      {name:'Copper arcade',colors:['#E8D8B8','#3B342E','#A85F3D','#617B72','#D1AA6A']}
    ]
  },
  projects,
  articles,
};
