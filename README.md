# Position Xero experience

An independent, AI-assisted implementation of the [Position Xero experience](https://www.positionxero.com/experience) for local review. Page code, shaders, geometry and vector artwork were written for this project. No source bundle, models, stylesheets or textures from the reference page are included. The reference is part of a hiring exercise. Review the authorship requirement before sharing any submission.

[Launch and scroll recording](docs/motion.mp4) · [Desktop preview](docs/desktop.jpg) · [Phone preview](docs/phone.jpg)

## Run locally

Use Node 22.18 or later and npm. Run these commands from the project root.

```sh
npm ci
npm run dev
```

Open [localhost:5173/experience](http://localhost:5173/experience). The root URL also serves the experience. Other routes, client links, contact links and WhatsApp point to the real external destinations. The page has no backend, tracking integration or stored form data.

For a production preview with offline support, run the following commands.

```sh
npm run build
npm run preview
```

Allow the first load to finish before testing offline mode. In development only the disconnected notice is active, which keeps the service worker from caching edited modules. The production service worker precaches this build’s files and uses the app shell for both local routes. A fresh browser without a cached visit needs connectivity. External destinations require connectivity as well.

## How the page works

- [Position Xero’s project description](https://www.positionxero.com/work) identifies Vite, GSAP and Three.js. React 19 and TypeScript handle the UI and input state. Vite serves the app and emits a static build.
- On a fresh load at the top, an SVG trace and scrambled caption give way to a circular lens and a 3D camera pullback. The sequence takes about three seconds and can wait at the drawing if the renderer needs more time. Scroll, press Escape or Tab to skip it. To replay it, return to the top and reload.
- The native scrollbar drives a sticky stage. Each animation stop is in viewport units. GSAP smooths updates between scroll events and synchronises the DOM and WebGL renderer. There is no wheel or touch interception.
- The glass X is a beveled extrusion. A first pass renders the room and signage to a texture. A second pass samples this texture through the moving faces with per-channel distortion, highlights and grain. The viewport and device pixel ratio determine the render resolution, capped at two million pixels.
- Desktop chapter buttons jump to the six stops. The gallery advances with the scrollbar. Click a calculator value to type an amount, press Enter to apply or Escape to cancel. The period selector changes the reporting interval. Each amount follows the same limits and increment as its slider.
- Reduced motion skips the intro, continuous effects and scroll easing. Without WebGL 2, the drawing still opens onto a CSS scene with the same chapter controls and a simpler zoom. Press Tab at the top to reach the skip link.

## Project map

| Location | Responsibility |
| --- | --- |
| `src/app` | Page composition, global typography, theme and accessibility defaults |
| `src/features/experience` | Hero, chapter navigation, project gallery, calculator and services |
| `src/features/experience/timeline.ts` | Chapter stops, visibility curves, gallery interpolation and settling |
| `src/features/experience/launchTimeline.ts` | Opening trace, lens strength, camera zoom and copy reveal |
| `src/features/experience/transitions.ts` | Gallery orbit, chapter crossfades, diagonal wipe and service screens |
| `src/features/experience/motion.ts` | Shared animation clock, renderer lifecycle and input listeners |
| `src/features/experience/scene` | Geometry, GLSL shaders, Three.js resources and fallback |
| `src/features/company` | Company sections, card collections, article links and closing animation |
| `src/shared/ui` | Action links, labelled input and select, range editor, loader and offline notice |
| `src/shared/links.ts` | Shared destinations and contact links |
| `build` | Production service worker and Vite precache plugin |
| `tests` | Playwright checks against the production preview |

Keep section data in each feature’s `content.ts`. Shared controls have no dependencies on the experience or company features. When changing the number of gallery entries, adjust the gallery window and later chapter stops in `timeline.ts` to match the new duration.

## Verify

```sh
npx playwright install chromium
npm run verify
```

The Chromium install is optional on Windows with standard desktop Chrome. Set `PLAYWRIGHT_CHANNEL` to select an installed Chrome or Edge channel. The verification command runs strict TypeScript checks, ESLint, a production build, and Playwright against port 4173. Run `npm test` independently against an existing build, or `npm run format` to format the source.

## Scope and media

- The glass material, light cycle, scroll timings and transitions are visual approximations. The lower-page text is adapted. The founders graphic is an original SVG illustration.
- Portfolio stills were captured directly from [Cognexa](https://cognexa.co.za/), [Tiny Homes SA](https://tinyhomesa.com/), [Cajee Botes](https://cajeebotes.com/), [Vital Socks](https://vitalsocks.co.za/), [Austek](https://austekengineering.co.za/) and [Peak Leads](https://peakleads.agency/). They show the clients’ own current sites. The Otaku Kulture panel uses original typography because the old storefront redirects.
- Article photographs are from Unsplash ([handshake](https://images.unsplash.com/photo-1521791136064-7986c2920216), [accounts](https://images.unsplash.com/photo-1554224155-6726b3ff858f), [analytics](https://images.unsplash.com/photo-1460925895917-afdab827c52f)). Fonts are local Fontsource packages for Archivo, Inter and IBM Plex Mono. Third-party artwork, site previews and branding remain with their owners.
- `index.html` declares `noindex, nofollow, noarchive`. `vercel.json` adds an equivalent HTTP header and routes `/experience` to the app. These directives request search exclusion and provide no access control. The project is intended for local review.

