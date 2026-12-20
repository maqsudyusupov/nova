<div align="center">

# NØVA

**An independent mind in a digital universe.**

An experimental, cinematic personal website — a 3D shader sculpture, particle fields, glitch typography and five working interactive experiments. Pure static HTML/CSS/JS. No build step.

![HTML5](https://img.shields.io/badge/HTML5-050609?style=flat-square&logo=html5&logoColor=00CFFF)
![CSS3](https://img.shields.io/badge/CSS3-050609?style=flat-square&logo=css3&logoColor=7545FF)
![JavaScript](https://img.shields.io/badge/JavaScript-050609?style=flat-square&logo=javascript&logoColor=E9E1FF)
![Three.js](https://img.shields.io/badge/Three.js-r128-050609?style=flat-square&logo=threedotjs&logoColor=315BFF)
![GSAP](https://img.shields.io/badge/GSAP-3.12-050609?style=flat-square&logo=greensock&logoColor=00CFFF)

![Hero](docs/screenshots/01-hero.jpg)

</div>

---

## Table of contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Quick start](#quick-start)
- [Customizing your content](#customizing-your-content)
- [Project structure](#project-structure)
- [Technical overview](#technical-overview)
- [Performance and accessibility](#performance-and-accessibility)
- [Browser support](#browser-support)
- [Deploying](#deploying)
- [Roadmap](#roadmap)

---

## Features

| Section | What it does |
|---|---|
| **Entry (Hero)** | Loading sequence, animated headline reveal, custom GLSL iridescent sculpture that reacts to the mouse, 6,500-particle depth field, live coordinate readout |
| **Identity** | Editorial about section, procedural dithered portrait placeholder, horizontal timeline |
| **Laboratory** | Floating project compositions with 3D tilt, glow and hover effects; full-screen project detail view with GitHub and live-demo links |
| **Archive** | Searchable, filterable, expandable discoveries across 7 categories |
| **Transmission** | Journal with article list, markdown rendering, tags, search and slide-in article view |
| **Playground** | 5 working experiments (see below) |
| **Last Signal** | Cinematic contact section with a dithered orbiting orb and configurable social links |

**Playground experiments**

1. **Particle Universe** — 4,000 particles that scatter from the pointer; hold to attract.
2. **Gravity** — click/tap to launch bodies that orbit a central mass; adjustable gravity.
3. **Generative Art** — procedural rose-curve patterns with sliders for petals, layers, twist and hue.
4. **Glitch Lab** — type any text and distort it with RGB splitting and slice glitches.
5. **Audio Visualizer** — radial spectrum from the microphone (only after you click and grant permission) or an uploaded audio file.

**Interface**: smooth scrolling (Lenis), GSAP ScrollTrigger reveals and parallax, custom cursor, magnetic buttons, full-screen navigation overlay, sound toggle (off by default, generative drone), scroll-velocity glitch on headlines.

---

## Screenshots

| | |
|---|---|
| ![About](docs/screenshots/02-about.jpg) | ![Laboratory](docs/screenshots/03-lab.jpg) |
| **Identity** — editorial about section | **Laboratory** — floating project compositions |
| ![Archive](docs/screenshots/04-archive.jpg) | ![Transmission](docs/screenshots/05-transmission.jpg) |
| **Archive** — searchable discoveries | **Transmission** — journal |
| ![Particles](docs/screenshots/06-playground-particles.jpg) | ![Generative](docs/screenshots/07-generative.jpg) |
| **Playground** — particle universe | **Playground** — generative art |
| ![Glitch](docs/screenshots/08-glitch.jpg) | ![Contact](docs/screenshots/09-contact.jpg) |
| **Playground** — glitch lab | **Last Signal** — contact |

![Menu](docs/screenshots/10-menu.jpg)

> Screenshots were captured in a headless browser without web fonts. With Google Fonts available the site uses Syne, Cormorant Garamond and IBM Plex Mono.

---

## Quick start

No installation or build step is required.

```bash
git clone <your-repo-url>
cd <your-repo-folder>
```

Then either open `index.html` directly in a browser, or serve it locally:

```bash
# Python
python3 -m http.server 8080

# or Node
npx serve .
```

Visit `http://localhost:8080`.

---

## Customizing your content

**All content lives in one file: [`js/config.js`](js/config.js).**

```js
const CFG = {
  name: 'NØVA',            // site name (shown in loader, nav, title)
  intro: '...',            // about paragraph
  facts: [[label, text]],  // interests / philosophy / focus / location
  timeline: [[year, text]],
  projects: [{ t, d, y, tech, gh, live, hue }],
  archive:  [{ c, t, b }],            // category, title, body
  articles: [{ t, date, min, tags, md }], // markdown in `md`
  links: [[label, url]]    // contact buttons
};
```

> Everything marked `[placeholder]` is sample text and is **not** real information. Replace it before publishing.

**Design tokens** (colors, fonts) are CSS variables at the top of [`css/main.css`](css/main.css):

```css
:root {
  --bg: #050609;  --bg2: #090C16;  --navy: #101A35;
  --blue: #315BFF; --cyan: #00CFFF; --uv: #7545FF;
  --lav: #E9E1FF;  --w: #F5F3FF;
}
```

To change the hero sculpture colors, edit the fragment shader in [`js/hero.js`](js/hero.js).

---

## Project structure

```
.
├── index.html              # markup and script loading order
├── css/
│   └── main.css            # design tokens, layout, components, responsive rules
├── js/
│   ├── config.js           # all editable content (start here)
│   ├── core.js             # helpers, custom cursor, magnetic buttons, Lenis
│   ├── content.js          # renders projects, archive, journal; markdown parser
│   ├── nav.js              # full-screen overlay navigation
│   ├── sound.js            # Web Audio generative drone (off by default)
│   ├── hero.js             # Three.js scene, GLSL shaders, particles
│   ├── procedural.js       # canvas portrait and dithered orb
│   ├── playground.js       # the 5 interactive experiments
│   └── main.js             # loader, GSAP ScrollTrigger timeline, failsafes
├── vendor/                 # local copies: three r128, GSAP, ScrollTrigger, Lenis
└── docs/screenshots/       # images used by this README
```

Scripts are plain classic scripts that share one global scope, so **load order in `index.html` matters** (`config.js` first, `main.js` last).

---

## Technical overview

- **Rendering**: a single fixed WebGL canvas behind the page. The hero object is an `IcosahedronGeometry` displaced in a custom vertex shader (layered sine noise + mouse offset) and shaded with a fresnel/iridescent fragment shader. Particles are additive-blended `THREE.Points`.
- **Scroll**: Lenis provides inertial scrolling and drives GSAP's ticker; ScrollTrigger handles reveals, parallax and a scroll-velocity glitch effect.
- **Playground**: experiments share one 2D canvas and a single `requestAnimationFrame` loop, run only while the section is visible (IntersectionObserver), and re-initialize on tab switch. The glitch lab is DOM-based (three layered text elements with clip-paths).
- **Audio**: the visualizer uses `AnalyserNode` on a `MediaStreamSource` (microphone) or `MediaElementSource` (uploaded file). Microphone access is requested only after an explicit click.
- **Procedural visuals**: project covers, the portrait placeholder and the contact orb are generated in code, so there are no image assets to host.
- **Dependencies** (bundled in `vendor/`): three.js r128, GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13. No package manager or bundler needed.

---

## Performance and accessibility

- **Mobile**: lower pixel ratio, ~1,800 particles instead of 6,500, lower sculpture detail, fewer playground particles, no cursor-dependent features, magnetic/tilt effects disabled on touch devices.
- **Reduced motion**: `prefers-reduced-motion` disables Lenis smooth scrolling, grain animation, and slows or stops generative motion.
- **Fallback**: if WebGL is unavailable, the hero falls back to a CSS gradient.
- **Resilience**: a failsafe timer removes the loader and reveals all text if any script fails.
- **Pausing**: the render loop pauses when the tab is hidden; playground loops pause when off-screen.
- **Sound**: off by default; browsers require a user gesture before audio starts.

---

## Browser support

Latest Chrome, Edge, Firefox and Safari (desktop and mobile). Requires WebGL for the 3D hero (a fallback is provided) and `getUserMedia` for the optional microphone experiment (HTTPS or `localhost` only).

---

## Deploying

It is a static site, so any static host works:

- **GitHub Pages**: Settings → Pages → deploy from the `main` branch, root folder.
- **Netlify / Vercel / Cloudflare Pages**: point to the repository; no build command, publish directory `.`

---

## Roadmap

- [ ] Migrate to Next.js (App Router) + TypeScript + React Three Fiber
- [ ] Per-project and per-article URLs
- [ ] Image displacement shader on project covers
- [ ] Post-processing (bloom, chromatic aberration) in the hero
- [ ] Optional CMS/Markdown file loading for articles

---

<div align="center">

**END OF TRANSMISSION.** · *There is always more beyond the edge.*

</div>
