# PROJECT STATUS — AMIT YADAV PORTFOLIO

Last Updated: 24 December 2026

## 1. PROJECT OVERVIEW

Project Name: portfolio

Owner: Amit Yadav

Project Path:
`D:\Projects\portfolio`

Project Type:
Premium immersive 3D personal developer portfolio.

Main Objective:
Build an original, high-end, interactive 3D portfolio that combines professional software engineering presentation with immersive visual storytelling.

The portfolio must represent Amit as a Full-Stack Developer and Backend Engineer.

It must be visually exceptional without compromising readability, performance, responsiveness, or professional credibility.

---

## 2. CREATIVE VISION

Preferred Design Direction:

Premium futuristic + dark editorial + immersive 3D.

Preferred visual characteristics:
- Deep dark backgrounds.
- Electric blue accents.
- Sophisticated neutral colors.
- High-quality typography.
- Cinematic lighting.
- 3D environments.
- Interactive navigation.
- Smooth scroll animations.
- Creative project showcases.
- Responsive layouts.

### Main Creative References

1. Jordan Breton:
https://jordan-breton.com/

Main inspiration: Immersive 3D world, floating environment, atmospheric depth, and camera storytelling.

2. ITom:
https://itomdev.com/

Main inspiration: Interactive navigation, creative 3D storytelling, transitions, and exploration.

3. Lusion:
https://lusion.co/

Main inspiration: Premium visual art direction, 3D quality, motion design, and sophisticated composition.

### Creative combination

- Jordan Breton: 3D world.
- ITom: Interactive storytelling.
- Lusion: Visual polish.

The final concept must be original and not a clone of these websites.

Creative concept: **`AMIT.EXE — Infinite Architecture`** (Approved 24 December 2026 — monumental brutalist-futuristic 158m architectural megastructure replacing the initial tabletop monolith).

Final visual design system: Obsidian & Honed Basalt (`#04060B`–`#0D1016`), Brushed Anodized Titanium, Electric Blue + disciplined blue-family chamber accents (`#2F7BFF`, `#5DA8FF`, `#6E9EFF`, `#4CC9F0`), `Space Grotesk` + `Geist` + `Geist Mono`, unobstructed edge-anchored editorial HUD.

---

## 3. PROFESSIONAL PROFILE

Name: Amit Yadav

Current Role: Software Engineer Intern at Thoughtsketch Technologies.

Professional Positioning:
Full-Stack Developer | Backend Engineer

GitHub:
https://github.com/amityadav2321

LinkedIn:
https://www.linkedin.com/in/amit-yadav23/

Existing Portfolio:
https://getportfolio-23.vercel.app/

The existing portfolio is outdated and will be redesigned completely.

Use verified professional information only.

---

## 4. PROJECTS TO SHOWCASE

### KnowledgeOS
Enterprise knowledge intelligence platform involving document discovery, semantic search, knowledge retrieval, and workflow automation.

Accuracy note:
Amit developed the frontend and backend portions but did not personally implement the AI service itself.

### Connectify
Real-time communication and connection application involving authentication, profiles, connections, and messaging.

### DevPilot
AI-assisted developer tool involving repository understanding, indexing, chat sessions, and backend engineering.

### CallNix
Room-based audio/video communication project using WebRTC.

Project descriptions, screenshots, repository details, and live links must be verified before publishing.

Do not invent metrics or implementation claims.

---

## 5. CURRENT TECHNICAL STACK

### Installed tools
- Node.js 24.11.1
- npm 11.6.2
- Git 2.48.1
- Ollama 0.40.25

### Framework and libraries
- Next.js 16.5.3
- React 19.3.1
- React DOM 19.3.1
- TypeScript 5.9.3
- Tailwind CSS 4.3.3
- Three.js 0.188.0
- React Three Fiber 9.8.2
- React Three Drei 10.7.9
- GSAP 3.15.1
- Motion 15.0.3
- Lenis 1.3.32
- Lucide React 1.96.0
- ESLint 9.39.5
- `@types/three` 0.188.0 (devDependency added in Phase 3)

Note:
Verify the installed versions directly in package.json when necessary.

---

## 6. COMPLETED WORK

### Environment setup
- [x] Node.js installed and verified.
- [x] npm installed and verified.
- [x] Git installed and verified.
- [x] Ollama installed and verified.
- [x] Next.js application created.
- [x] TypeScript configured.
- [x] Tailwind CSS configured.
- [x] Git repository initialized by create-next-app.

### Dependencies
- [x] Three.js installed.
- [x] React Three Fiber installed.
- [x] React Three Drei installed.
- [x] GSAP installed.
- [x] Motion installed.
- [x] Lenis installed.
- [x] Lucide React installed.
- [x] ESLint 9 installed.

### Verification
- [x] npm install completed.
- [x] npm reported zero vulnerabilities.
- [x] `npm ls --depth=0` executed.
- [x] `npx eslint .` passed.
- [x] `npm run build` passed.
- [x] TypeScript production build passed.
- [x] Static page generation succeeded.

### Documentation
- [x] AGENTS.md created.
- [x] PROJECT_STATUS.md created.
- [x] TASKS.md created.

---

### Phase 2 — Creative Research & Architecture
- [x] High-level browser overview of `jordan-breton.com`, `itomdev.com`, and `lusion.co` completed.
- [x] Local project audit completed (Next.js 16.5.3 config, dependencies, font override, missing `@types/three`).
- [x] Three original creative concepts proposed and compared (Concept A: The System Core recommended).
- [x] Visual design system, technical architecture, and milestone roadmap documented.

### Phase 3 — Foundation & Global UI (Milestone 1)
- [x] `@types/three` (`^0.188.0`) added to `devDependencies`.
- [x] Global design tokens, Tailwind v4 `@theme inline` palette, architectural grid backdrop, and reduced-motion rules configured in `src/app/globals.css`.
- [x] Typography configured (`Space Grotesk`, `Geist`, `Geist Mono`) in `src/app/layout.tsx` with proper metadata and viewport theme.
- [x] Typed data layer created (`src/types/portfolio.ts`, `src/data/profile.ts`, `src/data/experience.ts`, `src/data/skills.ts`, `src/data/projects.ts`) using verified facts only.
- [x] Zero-rerender `scrollStore` (`src/lib/scrollStore.ts`), safe GSAP helper (`src/lib/gsap.ts`), `useReducedMotion`, and `useSectionSpy` hooks created.
- [x] Reusable UI primitives (`Button`/`ButtonLink`, `Eyebrow`, `Tag`, `SkipLink`) built.
- [x] Layout shell built (`SmoothScrollProvider`, `Header`, `MobileDrawer`, `NavRail`, `Footer`).
- [x] Foundation semantic page shell built in `src/app/page.tsx`.
- [x] Verified: `npx tsc --noEmit`, `npm run lint`, and `npm run build` all passed cleanly.

### Phase 4 — Hero, Intro & Core 3D Stage (Milestone 2)
- [x] Device-tier (`useDeviceTier`) and WebGL capability (`useWebGLSupport`) hooks implemented.
- [x] Custom lightweight GLSL shaders (`src/scene/shaders/fresnelEdge.ts`) for pulsing inner core scanline & Fresnel rim glow.
- [x] Procedural studio `LightingRig` (`<Environment>` + `<Lightformer>` strips; zero external HDR downloads).
- [x] Sculptural `MonolithCore` (4 scroll-disassembling architectural slabs, central spine, hairline datum rings) and `AmbientGrid` (tiered deterministic ticks).
- [x] `SceneDirector` (scroll + pointer parallax via `scrollStore`, aspect-aware desktop/mobile framing, reduced-motion safe).
- [x] `SceneCanvas` (R3F `<Canvas>`, ErrorBoundary, WebGL context-loss recovery, Drei `<PerformanceMonitor>` adaptive DPR, ACES filmic tone mapping) + `SceneStageLoader` (`next/dynamic` `ssr: false`).
- [x] Intentional `ArchitecturalFallback` (isometric SVG/CSS monolith composition when WebGL is unavailable/disabled).
- [x] Lightweight skippable `IntroCurtain` (`<1s` odometer reveal, `Escape`/`Enter` + Skip button, `sessionStorage` once per tab, skipped for reduced motion).
- [x] Dedicated `Hero` section (`src/components/sections/Hero.tsx`) with GSAP entrance choreography integrated above the live 3D stage.
- [x] Verified: `npx tsc --noEmit`, `npm run lint`, and `npm run build` all passed cleanly inside sandbox.

### Phases 5–6 — About, Experience & Skills (Milestone 3)
- [x] `scrollStore.highlightedLayer` added for zero-rerender 2D-to-3D monolith slab coupling.
- [x] `MonolithCore` updated to glide out (`+Z`) and illuminate individual slab optical plates on hover/focus/tap.
- [x] Dedicated `About.tsx` section with GSAP ScrollTrigger reveals, focus areas, and interactive 4-layer System Core legend (`L1`–`L4`).
- [x] Dedicated `Experience.tsx` section presenting verified `Thoughtsketch Technologies — Software Engineer Intern` entry with zero invented dates or metrics.
- [x] Dedicated `Skills.tsx` section with interactive category tabs (`All` + 6 categories), Motion layout transitions, monolith slab coupling, and confirmation notes on focused tabs.
- [x] Integrated into `src/app/page.tsx`.
- [x] Verified: `npx tsc --noEmit`, `npm run lint`, and `npm run build` all passed cleanly inside sandbox.

### Phase 7 — Featured Project Experiences (Milestone 4)
- [x] `scrollStore.activeProject` + `subscribeActiveProject` added so a single WebGL context morphs cleanly between `MonolithCore` and the selected project sculpture (zero duplicate canvases!).
- [x] 4 bespoke procedural 3D sculptures created in `src/scene/sculptures/ProjectSculptures.tsx` (`KnowledgeOS`, `Connectify`, `DevPilot`, `CallNix`).
- [x] `MonolithCore` smoothly scales out when viewing `#projects`, giving each sculpture clean focal space.
- [x] Bespoke 2D architectural SVG schematics created (`src/components/projects/ProjectSchematic.tsx`) so non-WebGL/mobile visitors get crisp visual identity.
- [x] Asymmetric editorial Split Stage `Projects.tsx` (numbered index + sticky dossier panel — no identical card grids) preserving all accuracy notes (including KnowledgeOS AI/RAG scope boundary).
- [x] Accessible `ProjectDrawer.tsx` (`role="dialog"`, Escape close, scroll lock, backdrop dismiss, verified links only).
- [x] Shareable static routes at `/projects/[slug]` (`generateStaticParams` + `generateMetadata` + prev/next case-study navigation).
- [x] Verified: `npx tsc --noEmit`, `npm run lint`, and `npm run build` all passed cleanly (all 4 project pages statically prerendered).

### Phases 8–9 — Contact, Footer & Motion Polish (Milestone 5)
- [x] Dedicated `Contact.tsx` section built with GSAP ScrollTrigger reveals, verified LinkedIn/GitHub channels card, and conditional copy-email button (activates once `PROFILE.email` is populated).
- [x] Refined `Footer.tsx` with `next/link` section anchors, verified social links, and back-to-top action.
- [x] Zero-rerender `ScrollProgressBar.tsx` pinned along top viewport edge (`scaleX` driven via rAF reading `scrollStore.progress`, hidden for reduced motion).
- [x] `SceneDirector.tsx` updated with calm horizon pull-back angle approaching the Contact conclusion.
- [x] `MonolithCore.tsx` updated with clamped scroll-velocity tilt for weighted physical inertia (disabled under reduced motion).
- [x] `Header.tsx` updated to use `next/link` for `/#section` navigation from `/projects/[slug]` subpages.
- [x] Verified: `npx tsc --noEmit`, `npm run lint`, and `npm run build` all passed cleanly inside sandbox.

### Phase 10 — Testing, Live Browser QA & Fixes (Milestone 6)
- [x] Live production build served on `http://localhost:3005` and audited across desktop (`1440×900`), tablet (~`847px`), and mobile (`390×844`).
- [x] Zero console errors, zero hydration warnings, zero failed asset/API requests; WebGL 3D `<canvas>` verified rendering cleanly.
- [x] Fixed `ProjectDrawer` portal (`createPortal` to `document.body`) so `backdrop-filter` on `#projects` no longer traps the drawer.
- [x] Removed internal `"pending confirmation"` / `"Details Pending"` notes from public UI (fields preserved in `src/data/*`).
- [x] Eliminated `NavRail` overlap at `1440px` (`min-[1560px]:flex`).
- [x] Added dedicated tablet/mobile radial readability scrim in `SceneCanvas.tsx`.
- [x] Made `About` `L1–L4` stack-layer buttons click-pinnable with `aria-pressed`.
- [x] Fitted all 7 `Skills` category tabs cleanly onto 1 row at `1440px` (`lg:flex-nowrap`).
- [x] Fixed Footer `"Back to top"` link to `<Link href="/#hero">` so it works from `/projects/[slug]`.
- [x] Enlarged `ProjectSchematic` SVG framing with layered architectural grid + radial glow.
- [x] Boosted `--color-ink-muted` (`#647084` → `#8592a8`) for crisp WCAG AA mobile/desktop contrast.
- [x] Re-verified live in browser (5/5 checks PASS) + `npx tsc --noEmit` + `npm run lint` + `npm run build` all green.

### Phase 11 — Verified Resume Data Integration & Deployment Prep
- [x] Static `src/app/sitemap.ts` (`/sitemap.xml`) and `src/app/robots.ts` (`/robots.txt`) added using `NEXT_PUBLIC_SITE_URL`.
- [x] Custom `src/app/icon.svg` (`AY` obsidian/electric-blue monogram favicon) added.
- [x] Custom dark editorial `src/app/not-found.tsx` added.
- [x] `metadataBase` wired in `src/app/layout.tsx`.
- [x] Real resume details plugged into `src/data/{profile,skills,projects,credentials}.ts` (email, location, CGPA, DSA solved, full skills, all 4 projects, education, achievements, certifications; phone intentionally omitted for privacy; `KnowledgeOS` AI/RAG scope boundary preserved).
- [x] Verified Education, Achievements, Certifications & Snapshot Metrics rendered cleanly in `About.tsx` and `Experience.tsx`.
- [x] Turnkey free Vercel Hobby deployment checklist written in `DEPLOYMENT.md`.
- [x] Final build passed (`npx tsc --noEmit`, `npm run lint`, `npm run build` — 12/12 static pages generated).

### Phase 12 — `AMIT.EXE: Infinite Architecture` Creative Direction Upgrade (Implemented 24 December 2026)
- [x] Audited live deployed Vercel site (`https://portfolio-two-iota-cw15yl0qxt.vercel.app/`).
- [x] Compared 3 directions (`Digital Universe`, `Developer's Laboratory`, `Infinite Architecture`); Amit approved **Option 3 — `AMIT.EXE: Infinite Architecture`**.
- [x] Fixed `useDeviceTier.ts` (debounced `220ms` resize), `MobileDrawer.tsx` (crisp full-opacity links including `Contact 05`), and removed washed-out mid-scroll GSAP reveals.
- [x] Created `src/lib/worldState.ts` and `src/lib/proceduralAudio.ts` (zero-asset Web Audio API ambient drone & chimes, OFF by default).
- [x] Created `src/scene/materials/architecturalMaterials.ts` (procedural CanvasTexture honed basalt & brushed titanium, GLSL volumetric light shaft, smoked Fresnel glass).
- [x] Built `AtmosphereRig.tsx`, `MirrorFloor.tsx`, and `WorldDirector.tsx` (continuous 158m `CatmullRomCurve3` camera spline with interactive zoom-to-layer & portrait mobile framing).
- [x] Built 5 monumental chambers: `AtriumCore.tsx`, `LayerTower.tsx` (5 click-to-fly strata), `TimelineColonnade.tsx` (`InstancedMesh`), `SkillsAmphitheater.tsx` (6 elevating clusters), `HorizonBeacon.tsx`.
- [x] Built 4 full-viewport living project worlds in `src/scene/projects/ProjectChambers.tsx` (`KnowledgeOSVault`, `DevPilotCity`, `ConnectifyHall`, `CallnixResonators`).
- [x] Built HUD: `AudioToggle.tsx`, `CommandPalette.tsx` (`Ctrl+K` / `Cmd+K`), gate-parting `IntroCurtain.tsx`, updated `Header.tsx`.
- [x] Redesigned `Hero.tsx`, `About.tsx`, `Experience.tsx`, `Skills.tsx`, `Projects.tsx` (edge HUD + `←`/`→` arrows), `Contact.tsx`, `src/app/page.tsx`, and `src/app/layout.tsx` to leave the 3D world completely unobstructed.
- [x] Verified: `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors, `0` warnings), `npm run build` (`12/12` static pages generated).
- [x] Production server started locally on `http://localhost:3005`.
- [x] Live browser visual QA & tuning pass on the new `AMIT.EXE` build (PASS across desktop `1440×900` & mobile `390×844`: 0 console errors, 0 failed requests, all 6 chambers + 4 project worlds + `Ctrl+K` + `AudioToggle` + `MobileDrawer` `Contact 05` + resize stability verified; 5 polish fixes applied and rebuilt cleanly).

## 7. CURRENT IMPLEMENTATION STATUS

Current phase:

`AMIT.EXE — INFINITE ARCHITECTURE` — **COMPLETE, LIVE-QA VERIFIED & READY TO REDEPLOY.**

All code, 3D chambers, living project worlds, `Ctrl+K` Command Palette, procedural Web Audio (OFF by default), live QA bug fixes, and final polish tweaks are complete and passing `tsc`, `eslint`, and `next build` (`12/12` static pages).

---

## 8. DEVELOPMENT ENVIRONMENT

Project root:

`D:\Projects\portfolio`

Framework: Next.js App Router.

Source directory: `src/`

Static assets directory: `public/`

Shared documentation:
- AGENTS.md
- PROJECT_STATUS.md
- TASKS.md

The project must continue using its existing Next.js application.

Do not recreate the project.

---

## 9. IMPORTANT PROJECT DECISIONS

### Decision 1 — Original creative direction
The portfolio must combine inspiration from Jordan Breton, ITom, and Lusion without copying their designs.

Status: Pending final creative approval.

### Decision 2 — Free tools and assets
Prefer free and open-source libraries, models, fonts, and services.

Status: Approved principle.

### Decision 3 — Performance
3D must be optimized and adapted for mobile and lower-end devices.

Status: Approved principle.

### Decision 4 — Professional accuracy
Never exaggerate Amit's project contributions or professional achievements.

Status: Mandatory.

### Decision 5 — Multi-agent development
All coding agents must share the same documentation and project folder.

Only one agent may edit at a time.

Status: Approved.

### Decision 6 — Concept A: "The System Core"
Architectural compute monolith centerpiece in obsidian, graphite, and restrained electric blue, with procedural geometry and custom Fresnel/rim shaders instead of heavy downloaded GLBs or multi-pass postprocessing.

Status: Baseline approved (moving into implementation).

### Decision 7 — Zero-rerender scroll store & Lenis/GSAP split
`src/lib/scrollStore.ts` stores mutable scroll progress, velocity, and pointer coordinates read directly by R3F's `useFrame`. `SmoothScrollProvider` syncs Lenis with GSAP's ticker and bypasses smooth scroll automatically for `prefers-reduced-motion` and coarse touch pointers.

Status: Implemented.

### Decision 8 — Factual safety for unconfirmed fields
Missing repo URLs, live demos, email, dates, and project metrics are kept as `null` or empty arrays inside `src/data/*` rather than fabricated.

Status: Implemented.

---

## 10. CURRENT BLOCKERS

No build, lint, or TypeScript blockers.

Remaining optional confirmations (resume email, location, CGPA, DSA, skills, education, certifications, achievements, and project stacks/descriptions are already populated):
- Exact raw URLs for project GitHub repos, live demos, LeetCode, and Naukri Code360.
- `Thoughtsketch Technologies` start/end dates, responsibilities, and stack.
- Optional project screenshots in `public/projects/`.
- Approval to remove unused v1 scene files (`MonolithCore`, `AmbientGrid`, `SceneDirector`, `LightingRig`, `ProjectSculptures`) after live QA.

---

## 11. NEXT IMMEDIATE TASK

**Ready to Push & Redeploy on Vercel:**

1. Optionally inspect the polished build on `http://localhost:3005`.
2. Optionally supply remaining verified links/details (`githubUrl`, `liveUrl`, `LeetCode`/`Code360`, `Thoughtsketch` dates/bullets, screenshots in `public/projects/`) or approve deleting the unused v1 scene files (`MonolithCore`, `AmbientGrid`, `SceneDirector`, `LightingRig`, `ProjectSculptures`).
3. Commit and push to GitHub so Vercel automatically redeploys `https://portfolio-two-iota-cw15yl0qxt.vercel.app/`.

---

## 12. AGENT HANDOFF LOG

For each completed development task, record:

- Date.
- AI agent.
- Task completed.
- Files changed.
- Technical decisions.
- Verification performed.
- Outstanding issues.
- Next recommended task.

### 27 December 2026 — Google Antigravity (Gemini) — Designer-Grade Light Theme Polish Pass
- **Root cause fixed:** Changed Tailwind v4 `@theme inline` → `@theme` (keeping `next/font` inline) in `src/app/globals.css` so all utility classes and opacity modifiers dynamically honor `html[data-theme="light"]` tokens while leaving the dark theme **100% pixel-identical**.
- **Sections & 3D polished:**
  - `#skills` (`Skills.tsx`): full light-mode overhaul (crisp white marquee pills, `#ffffff` cluster cards, slate chips, solid cobalt active tab with `#ffffff` text, and light-mode `ClusterConstellation` SVG).
  - `#experience` (`Experience.tsx`): added `data-scrim="radial"` and elevated cards to crisp `rgba(255,255,255,0.94)` editorial paper eliminating dark corridor bleed-through.
  - `AtriumCore.tsx` & `TimelineColonnade.tsx`: balanced `#9bb2cf` / `#a6bbd6` frosted slate-blue architectural columns with cobalt strips and softened daylight canvas veil (`0.16–0.58`) in `SceneCanvas.tsx`.
  - `#projects` (`Projects.tsx`): added `data-scrim="projects"` daylight orbital gallery backdrop.
  - `Header.tsx` & `Hero.tsx`: fixed `⌘ K` spacing, removed duplicate `PUNE, INDIA` overlapping pillar above portrait, and gave secondary buttons crisp white tactile surfaces in light mode.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server live at `http://localhost:3005`.

### 27 December 2026 — Google Antigravity (Gemini) — Added Architectural Light Theme (`data-theme="light"`)
- **Tasks completed:** Added a full **Light Theme** (crisp alabaster `#f4f7fc`, pure gallery white cards `#ffffff`, deep charcoal ink `#0c1322`, electric cobalt `#1d64f2` accents) while keeping the existing **dark theme 100% unchanged as the default**. Added `src/lib/themeStore.ts` (`localStorage` key `"ay-theme"`, zero FOUC inline bootstrap script in `src/app/layout.tsx`, synced to `worldState.theme`), `src/components/hud/ThemeToggle.tsx` (Sun/Moon button in `Header.tsx` + `CommandPalette` `Ctrl+K`), light-mode transitions in `AtmosphereRig.tsx`, `MirrorFloor.tsx`, and `SceneCanvas.tsx`, theme-aware SVG colors in `EngineeringMindset.tsx`, and clean `html[data-theme="light"]` token/card/scrim rules in `src/app/globals.css` (preserving `IntroCurtain` dark via `data-keep-dark`).
- **Files added/changed:** `src/lib/{themeStore,worldState}.ts`, `src/components/hud/{ThemeToggle,CommandPalette}.tsx`, `src/components/layout/Header.tsx`, `src/components/intro/IntroCurtain.tsx`, `src/scene/{AtmosphereRig,MirrorFloor,SceneCanvas}.tsx`, `src/components/sections/{Hero,About,EngineeringMindset,Skills,Achievements,Repositories,Contact}.tsx`, `src/app/{layout,globals.css}`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated, `23s`). Server live at `http://localhost:3005`.

### 27 December 2026 — Google Antigravity (Gemini) — Added All Repositories Section (`#repos`)
- **Tasks completed:**
  - Fetched all **24 real public repositories** from `https://api.github.com/users/amityadav2321/repos` and populated `src/data/repos.ts` with verified repo URLs, live demo URLs where deployed (`callnix`, `Connectify-Frontend`, `portfolio_`, `placement-tracker-ai`, `icd11-namaste-sync`, `integra-health`, `FlixGPT`), languages, stars, years, and concise factual descriptions (preserving the `KnowledgeOS` AI/RAG boundary).
  - Built `src/components/sections/Repositories.tsx` (`id="repos"`) placed between `Projects` and `Achievements`: search bar, category filter pills (`All`, `Featured`, `Full-Stack`, `Backend`, `Frontend`, `Practice`), responsive 3-column grid (9 shown initially with `Show All 24 Repositories`), `PUBLIC` / `PRIVATE` badges, and **strict private-repo handling** (`isPrivate: true` + `url: null` shows name, description, language, and `Details only` with **NO external link**).
  - Wired `"repos"` into `src/types/portfolio.ts`, `src/lib/worldState.ts`, `src/app/page.tsx`, and `src/components/hud/CommandPalette.tsx` (`Ctrl+K`).
- **Files added/changed:** `src/data/repos.ts`, `src/components/sections/Repositories.tsx`, `src/types/portfolio.ts`, `src/lib/worldState.ts`, `src/app/page.tsx`, `src/components/hud/CommandPalette.tsx`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated, `37s`). Server live at `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — Removed Cursor Circle Animation (`layout.tsx`)
- **Tasks completed:** Removed `<CursorAura />` from `src/app/layout.tsx` (leaving `src/components/ui/CursorAura.tsx` untouched on disk per `AGENTS.md` rule).
- **Files changed:** `src/app/layout.tsx`, `PROJECT_STATUS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox, `38s`). Server restarted on `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — Dual Opposing Certificate Marquee (`CertificateGallery.tsx`)
- **Tasks completed:** Replaced the overlapping random-drift arena in `src/components/achievements/CertificateGallery.tsx` (and added `.cert-marquee-ltr` / `.cert-marquee-rtl` rules in `src/app/globals.css`) with **two crisp opposing infinite scrolling rows** on tablet & desktop (`>= 640px`): Row 1 (8 certificates) flows **Left → Right** (`42s`), Row 2 (7 certificates) flows **Right → Left** (`46s`), with obsidian edge fade masks, hover-to-pause per row, `Zoom` hover overlay, `Pause / Resume` and `Grid View / Flow View` toggles, category filter pills (switching cleanly to a static grid when filtered), and click-to-open portaled full-focus zoom Lightbox (`←`/`→`/`Escape`, portrait `3:4` support). Mobile (`< 640px`) retains the 4-priority-certificate view + `Load More Certificates (+11)`.
- **Files changed:** `src/components/achievements/CertificateGallery.tsx`, `src/app/globals.css`, `PROJECT_STATUS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server live at `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — Fixed Premature Intro Unmount Bug (`IntroCurtain.tsx`)
- **Root cause found:** In `triggerOpen()`, `playedInClientDocument = true` was set *before* `setPhase("opening")`, which caused `useSyncExternalStore` to flip `shouldShow` to `false` on the exact same render — hitting `if (!active) return null` and instantly deleting both doors before a single animation frame could render!
- **Fix applied:** Moved `playedInClientDocument = true` into the post-animation timeout (`exitMs + 80ms`) and guarded `active = !reducedMotion && (isOpening || (shouldShow && phase !== "done"))` so the twin slate-navy metallic vault doors stay mounted and smoothly glide apart across the full `1.0s` (`0.9s` on Skip/ESC).
- **Files changed:** `src/components/intro/IntroCurtain.tsx`, `PROJECT_STATUS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server started on `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — High-Contrast Left/Right Metallic Vault Doors (`IntroCurtain.tsx`)
- **Tasks completed:** Diagnosed why the earlier top/bottom obsidian doors looked nearly invisible (almost-black `#03050a` doors blending into the `#03050a` Hero behind them plus a dark `opacity: 0.72` scrim masking the live 3D scene). Replaced with unmistakable **left/right sliding metallic slate-navy vault doors** (`#060a14 → #13203d` gradient, vertical rib lines, zero scrim behind doors, bright `3px` electric-blue & violet glowing inner edge bars traveling with each door), running native GPU-composited `translate3d` (`3.0s` hold + full visible **`1.0s`** opening; **`0.9s`** on Skip/ESC).
- **Files changed:** `src/components/intro/IntroCurtain.tsx`, `PROJECT_STATUS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server started on `http://localhost:3005`. *(Automated browser visual capture skipped because the browser subagent hit a temporary `429` quota limit.)*

### 25 December 2026 — Google Antigravity (Gemini) — GPU-Composited 1.0s Twin-Door Intro Opening (`IntroCurtain.tsx`)
- **Tasks completed:** Replaced JS-driven door exit animation in `src/components/intro/IntroCurtain.tsx` with native GPU-composited CSS `translate3d` transitions (`transform 1000ms cubic-bezier(0.28, 0.88, 0.32, 1)`, `900ms` on Skip/ESC, `0ms` delay) so both doors glide visibly apart at locked 60/120fps even while Three.js warms up underneath. Added `2px` electric-blue & violet inner door rails, soft unveiling scrim behind the doors, and `3.2s` hold + `1.0s` visible opening (~`4.2s` total).
- **Files changed:** `src/components/intro/IntroCurtain.tsx`, `PROJECT_STATUS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server started on `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — Silky Aperture Door Transition (`IntroCurtain.tsx`)
- **Tasks completed:** Upgraded `src/components/intro/IntroCurtain.tsx` to an explicit `"loading" → "opening" → "done"` GPU-composited choreography: removes the competing outer opacity fade, exhales title/emblem/metadata out smoothly, ignites a luminous electric-blue/violet center seam flare, parts twin obsidian doors with `[0.77, 0, 0.175, 1]` deceleration and soft feathered edge glows over `1.05s` (`0.72s` on Skip/ESC), unlocks body scroll and `pointer-events` immediately as the doors begin opening, and runs cleanly at `~4.65s` total (`3.5s` hold + `1.15s` open).
- **Files changed:** `src/components/intro/IntroCurtain.tsx`, `PROJECT_STATUS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server started on `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — 3.8s Reliable IntroCurtain & LinkedIn Handle Fix
- **Tasks completed:**
  - Upgraded `src/components/intro/IntroCurtain.tsx`: replaced `sessionStorage` skip with a client-only in-memory flag so the intro reliably appears on **every** full page load/reload (without replaying on SPA back-navigation from `/projects/[slug]`), rendered immediately from SSR (zero flash), extended duration to **3.8s** (`3800ms`) with rotating geometric emblem, 4 cycling status phases, honest `0→100%` sweep bar, body scroll lock while active, instant `Skip` / `ESC` / `Enter`, and aperture door reveal.
  - Fixed displayed LinkedIn handle in `src/data/profile.ts` (`linkedin.com/in/amit-yadav-23` → `linkedin.com/in/amit-yadav23`) matching `https://www.linkedin.com/in/amit-yadav23/` everywhere.
- **Files changed:** `src/components/intro/IntroCurtain.tsx`, `src/data/profile.ts`, `PROJECT_STATUS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server started on `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — Responsive Portrait Split + Final Full-Site QA & Alignment Polish
- **Tasks completed:**
  - Configured responsive portrait placement: **`>= 768px` (tablet & desktop)** displays Amit's portrait on the right side of **Hero (`00`)** (`hidden md:block`, `md:grid-cols-12`) keeping the central `AtriumCore` untouched; **`< 768px` (mobile)** displays the portrait centered inside **About (`01`)** (`md:hidden`) right below the intro paragraph.
  - Completed a full top-to-bottom live audit across Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`), `/projects/knowledgeos`, and `/resume.pdf` (`0` console errors, `0` failed requests out of 50).
  - Fixed all 3 alignment/clipping issues found during QA:
    1. Widened `02 Frontend → 03 API Gateway` gap in `EngineeringMindset.tsx` (`viewBox="0 0 900 306"`, `72px` gap) so `HTTP / WS` sits cleanly with zero overlap/clipping, and added `md:min-w-0` so the diagram scales seamlessly on tablet with zero horizontal scrollbar.
    2. Switched desktop nav breakpoint in `Header.tsx` from `md:` → `lg:` (`1024px`) so tablet (`768px`) renders the clean compact header (`AY AMIT.EXE`, `Jump · ⌘K`, audio toggle, menu button) with zero right-edge clipping.
    3. Changed `#projects` card subtitle class from `truncate` → `line-clamp-2` in `Projects.tsx` so longer descriptions wrap cleanly instead of clipping mid-word.
- **Files changed:** `src/components/sections/{Hero,About,EngineeringMindset,Projects}.tsx`, `src/components/layout/Header.tsx`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server live at `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — Moved Portrait Exclusively to Hero (`00`)
- **Tasks completed:** Moved the large floating editorial portrait (`public/images/amit-portrait.jpg`) exclusively to the right side of section `00` (`src/components/sections/Hero.tsx`, `xl:max-w-[340px]` above the live status & social strip; centered above the headline on mobile `max-w-[220px]`) and removed it from `src/components/sections/About.tsx` (restoring the clean `lg:col-span-6` left column + open right side for the 3D `LayerTower`). Zero 3D scene/camera/animation files modified.
- **Files changed:** `src/components/sections/{Hero,About}.tsx`, `PROJECT_STATUS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server started on `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — Enlarged Floating Editorial Portrait (`About.tsx`)
- **Tasks completed:** Refactored `src/components/sections/About.tsx` to a single-DOM CSS Grid layout placing the floating editorial portrait (`public/images/amit-portrait.jpg`) in the far-right column (`lg:col-start-7 lg:ml-auto xl:max-w-[380px]`, ~`380×475px` — **4.6× larger area** than the prior `178×219px` thumbnail) with `Fig. 01 — Portrait` hairline header and bottom identity plate, keeping the entire 3D `LayerTower` visible in the center gap and leaving zero 3D/camera/animation files modified. Restored full width to the intro summary and placed the portrait right below the intro on mobile (`< lg`).
- **Files changed:** `src/components/sections/About.tsx`, `PROJECT_STATUS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server started on `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — Added Floating Editorial Portrait (`About.tsx`)
- **Tasks completed:** Saved Amit's uploaded portrait to `public/images/amit-portrait.jpg` (`198,521` bytes) and added a floating `aspect-[4/5]` editorial portrait frame beside the intro paragraph in `src/components/sections/About.tsx` — keeping original natural colors with an obsidian frame border, subtle dark radial/bottom edge vignette, electric-blue corner registration ticks, gentle drift animation (pauses on hover, respects reduced motion), and `lg:col-span-6` left-column placement so the 3D `LayerTower` remains unobstructed.
- **Files added/changed:** `public/images/amit-portrait.jpg`, `src/components/sections/About.tsx`, `PROJECT_STATUS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Server restarted on `http://localhost:3005`.

### 25 December 2026 — Google Antigravity (Gemini) — Wired Resume PDF Download (`/resume.pdf`)
- **Tasks completed:** Copied Amit's latest uploaded resume (`51,378` bytes) to `public/resume.pdf` as a temporary drop-in (easy to swap later by overwriting `public/resume.pdf`). Added direct download actions in `src/components/sections/Hero.tsx` (`Resume` button), `src/components/sections/Contact.tsx` (`Resume (PDF)` row in `Direct Channels`), and `src/components/hud/CommandPalette.tsx` (`Download Resume (PDF)` quick-jump command).
- **Files added/changed:** `public/resume.pdf`, `src/components/sections/{Hero,Contact}.tsx`, `src/components/hud/CommandPalette.tsx`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated in sandbox). Production preview server restarted on `http://localhost:3005`.

### 24 December 2026 — Google Antigravity (Gemini) — Upgraded `01 Chamber — Architecture` (`About.tsx`)
- **Tasks completed:** Rewrote `PROFILE.summary` and `focusAreas` in `src/data/profile.ts` to lead with **MERN stack**, then **Java & Spring Boot**, then **Docker, AWS EC2, PostgreSQL, CI/CD, Socket.IO & WebRTC**. Removed `Recognition / Cummins` from About snapshot metrics (replaced with `Core Stack: MERN + Spring Boot & Docker`; Cummins remains in `#achievements`). Added animated priority pillar cards with hover laser shimmer, staggered `motion` reveals, metric top-bar hover sweeps, and spring-sliding `layoutId="about-layer-indicator"` on the interactive 5-layer 3D tower controls.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages). Server restarted at `http://localhost:3005`.

### 24 December 2026 — Google Antigravity (Gemini) — Animated `Technical Arsenal` (`Skills.tsx`)
- **Tasks completed:** Upgraded `src/components/sections/Skills.tsx` (+ CSS keyframes in `src/app/globals.css`) to match `EngineeringMindset`, `Projects`, and `CertificateGallery`: opposing dual-row infinite tech ticker (hover pauses, reduced-motion safe), spring sliding `layoutId` tab pill synced to 3D `SkillsAmphitheater` clusters, 6 animated signal cards with cycling blue/cyan/violet tones, hover laser scan sweep, expanding hairline signal bar, and interactive orbiting SVG constellation view when focusing a single cluster (zero fake `%` bars).
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages). Server restarted at `http://localhost:3005`.

### 24 December 2026 — Google Antigravity (Gemini) — Interactive Request Lifecycle Flow (`EngineeringMindset`)
- **Tasks completed:** Upgraded `src/components/sections/EngineeringMindset.tsx` into a true end-to-end animated request/system workflow: rounded architectural node cards (`01 Client/UI → 02 Frontend → 03 API Gateway ↔ Auth & RBAC Guard → 04 Backend Service → 05A Database / 05B Services & RT`), smooth Bezier arrows with directional arrowheads and glowing traveling packets, dashed `JSON / SSE / Live Response → UI Update` return loop, `06 Infrastructure & Delivery` rail, auto-playing `Trace Flow` / `Pause Trace` mode, and a connected 6-step workflow strip linked bi-directionally to the diagram.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages). Server restarted at `http://localhost:3005`.

### 24 December 2026 — Google Antigravity (Gemini) — Fixed `ProjectDrawer` & Modal Wheel Scrolling Under Lenis
- **Root cause:** Lenis smooth scroll intercepted wheel/touch events inside `ProjectDrawer` because it lacked `data-lenis-prevent`.
- **Files updated:** Added `data-lenis-prevent` + `overscroll-contain` (plus viewport height caps) to `src/components/projects/ProjectDrawer.tsx`, `src/components/hud/CommandPalette.tsx`, `src/components/achievements/CertificateGallery.tsx`, and `src/components/layout/MobileDrawer.tsx`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages), real mouse-wheel QA test on `http://localhost:3005` (`DevPilot` drawer `scrollTop`: `0px → 500px → 731.2px`, background `window.scrollY`: **`0px` change**, `Open Full Case Study` & `GitHub` reachable, `0` console errors).

### 24 December 2026 — Google Antigravity (Gemini) — Mobile-Only 4-Certificate Cap + Load More
- **Tasks completed:** Updated `src/components/achievements/CertificateGallery.tsx` so mobile (`< 640px` / below `sm:`) initially displays only the 4 priority certificates (`KnowledgeOS Copyright`, `100xDevs Full Stack`, `IIT Bombay Advanced C++`, `IIT Bombay Python 3.4.3`) with a **`Load More Certificates (+11)`** / **`Show Less`** toggle. Tablet (`>= 640px`) and laptop/desktop (`>= 1024px`) continue showing all 15 immediately with no Load More button.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages). Server restarted at `http://localhost:3005`.

### 24 December 2026 — Google Antigravity (Gemini) — All 15 Real Certificate PDF Renders Live
- **Tasks completed:** Rendered all 13 uploaded PDF certificates natively in sandbox via WinRT `Windows.Data.Pdf.PdfDocument` (`LoadFromStreamAsync`) → optimized JPEGs (`80–245KB` each; portrait copyright scan `921KB`) in `public/certificates/`, wired all 15 real certificate images into `src/data/credentials.ts`, and added portrait `aspect-[3/4]` handling for `KnowledgeOS Copyright Certificate` in `CertificateGallery.tsx` Lightbox.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages), live browser QA at `1440×900` & `390×844` — **15/15 real `<img>` certificates HTTP `200`**, `0` console errors, `0` broken images, ~84px bottom clearance, crisp Lightbox (`KnowledgeOS Copyright`, `Cummins`, `Sustainable Happiness`), `Escape` close, zero mobile overflow. Server live at `http://localhost:3005`.
- **Privacy note flagged to Amit:** Original `knowledgeos-copyright.jpg` scan includes residential/PG street addresses of authors/co-owners; offered to redact just the address column before pushing publicly.

### 24 December 2026 — Google Antigravity (Gemini) — Floating Certificate Gallery (15 Verified Credentials)
- **Tasks completed:**
  - Saved Amit's 2 original certificate scans (`public/certificates/{100xdevs-fullstack,cummins-scholarship}.jpg`).
  - Added all 15 verified credentials (`KnowledgeOS Copyright LD-20260201462`, `Cummins Scholarship`, `100xDevs 0–100 Full Stack`, `NPTEL Sustainable Happiness 99% Top 1%`, `KnowledgeGate Complete Java 96%`, `IIT Bombay Advanced C++ 95%`, `IIT Bombay Python 3.4.3 90%`, `NPTEL Soft Skills 82%`, `NPTEL Effective Writing 81%`, `Infosys Springboard Data Science`, and 5 `MongoDB University` certificates) in `src/data/credentials.ts` — correcting the swapped Python/C++ scores against the actual official PDFs and **excluding all private home/PG street addresses**.
  - Built `src/components/achievements/CertificateGallery.tsx` with 4 organic GPU drift paths (`certDriftA`–`D` in `globals.css`), hover-to-pause & zoom (`FOCUS ↗`), `Pause / Resume Drift`, `Float / Grid View` toggle, category filter pills (`All`, `Featured`, `NPTEL`, `IIT Bombay`, `MongoDB`), and portaled full-focus Lightbox (`←`/`→`/`Escape`).
  - Integrated into `src/components/sections/Achievements.tsx`.
- **Verification performed:** Live QA across desktop (`1440×900`) & mobile (`390×844`) — `0` console errors, `0` failed requests, both real JPG scans HTTP `200`, all 15 drifting cards + controls + Lightbox + zero private addresses verified; applied taller `h-[760px]` arena + `205px` cards + dark `#060912` `priority` Lightbox backing; rebuilt cleanly (`tsc`, `eslint`, `next build` — `12/12` static pages). Server restarted at `http://localhost:3005`.

### 24 December 2026 — Google Antigravity (Gemini) — Verified Project & Coding Profile URLs Integrated
- **Tasks completed:** Wired all 9 verified outbound URLs from Amit (`KnowledgeOS`, `devPilot`, `callnix`, `Connectify-Frontend`, `Connectify-Backend`, `https://callnix.vercel.app/`, `https://getconnectify.vercel.app/`, `LeetCode`, `Naukri Code360`), added optional `githubBackendUrl` support for dual-repo projects (`Frontend Repo` / `Backend Repo`), added LeetCode/Code360 to `CommandPalette`, and changed `ProjectDrawer` preview aspect ratio from `16/10` → `16/9` to eliminate edge cropping.
- **Files updated:** `src/types/portfolio.ts`, `src/data/{projects,profile}.ts`, `src/components/projects/ProjectDrawer.tsx`, `src/app/projects/[slug]/page.tsx`, `src/components/hud/CommandPalette.tsx`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages generated cleanly).
- **Remaining optional items:** `Thoughtsketch Technologies` dates/responsibilities, optional `public/resume.pdf` download button, optional `opengraph-image.tsx`, and approval to remove unused legacy `.png` / v1 scene files.

### 24 December 2026 — Google Antigravity (Gemini) — Dynamic Floating Projects Gallery + HD Images + `AMIT.EXE` Polish
- **Tasks completed:**
  - Replaced extracted preview PNGs with Amit's 4 crisp HD 16:9 images (`public/projects/{knowledgeos,devpilot,connectify,callnix}.jpg`) wired via `next/image` across the gallery, `ProjectDrawer`, and `/projects/[slug]`.
  - Upgraded `Projects.tsx` to a **100% dynamic floating 3D exhibit gallery** (`slug: string` in `types/portfolio.ts`): deterministic seeded angles, vertical offsets, drift durations/phases, and cycling glow themes so adding project #5, #6, #7+ in `src/data/projects.ts` automatically works with zero extra edits.
  - Built iconic 4-project orbital centerpiece (`FEATURED / PROJECTS / Beyond the Code.` + floating glass cube + glowing circular blue pedestal) with unshared `1–4 | 5–8 | 9–12` columns (`~122.3px` horizontal clearance on both sides at `1440×900`, zero overlap).
  - Fixed `ProjectDrawer.tsx` flexbox image collapse (`shrink-0` — verified `574.4×359px` full HD preview visible above `Problem`).
  - Also shipped restrained violet secondary accent (`globals.css`, `AtmosphereRig.tsx`, `AtriumCore.tsx`), fast honest `<0.85s` `IntroCurtain.tsx` (zero fake progress `%`), non-intrusive `CursorAura.tsx`, interactive `EngineeringMindset.tsx` architecture diagram + 6-step workflow, and dedicated `Achievements.tsx` section.
- **Verification performed:** `npx tsc --noEmit` (`0` errors), `npm run lint` (`0` errors/warnings), `npm run build` (`12/12` static pages), live browser QA at `1440×900` & `390×844` (ALL PASS — 4 HD JPEGs HTTP `200`, `122.3px` clearance, `ProjectDrawer` `359px` HD preview + `Escape` close, `/projects/knowledgeos` sharp, zero mobile overflow, `0` console errors). Server running at `http://localhost:3005`.
- **Optional cleanup (pending approval):** Earlier unused `.png` extracts in `public/projects/` and legacy v1 files (`src/scene/core/*`, `SceneDirector.tsx`, `LightingRig.tsx`, `sculptures/ProjectSculptures.tsx`, `gallery/*`) remain untouched on disk per `AGENTS.md`.
- **Next task:** Push to GitHub to redeploy `https://portfolio-two-iota-cw15yl0qxt.vercel.app/` (or add future projects directly in `src/data/projects.ts`).

### 24 December 2026 — Google Antigravity (Gemini) — Phase 12 Live QA & Polish Complete
- **Tasks completed:** Full live browser QA audit of `AMIT.EXE — Infinite Architecture` on `http://localhost:3005` (`1440×900` desktop + `390×844` mobile) followed by 5 polish tweaks and clean rebuild.
- **Files updated:** `src/scene/WorldDirector.tsx` (distance-scaled camera catch-up), `src/lib/worldState.ts` (tighter Z-fog separation between chambers), `src/app/globals.css` (`scroll-margin-top: 4.5rem`), `src/components/sections/{Hero,Projects,Contact}.tsx` (mobile scrim & eyebrow micro-contrast + snappier `0.18s` tab fade), `PROJECT_STATUS.md`, `TASKS.md`.
- **Verification performed:** Live QA audit (PASS across all 6 chambers, 4 living project worlds, `ProjectDrawer`, `Ctrl+K` `sudo hire amit`, `AudioToggle`, `MobileDrawer` `Contact 05` full contrast, resize stability, 0 console errors, 0 failed requests); rebuilt with `npx tsc --noEmit` (passed), `npm run lint` (passed, 0 errors/warnings), `npm run build` (passed; 12/12 static pages). Production server restarted on `http://localhost:3005`.
- **Outstanding issues:** Ready for git push to redeploy on Vercel; optional exact repo/live/LeetCode/Code360 URLs, Thoughtsketch dates, screenshots, and approval to delete unused v1 scene files remain optional.

### 24 December 2026 — Google Antigravity (Gemini) — `AMIT.EXE: Infinite Architecture` Upgrade
- **Tasks completed:** Audited live deployed Vercel build, proposed 3 creative directions, got Amit's approval (`"do it"`), implemented full `AMIT.EXE — Infinite Architecture` 158m 3D megastructure, 4 living project chambers, `CommandPalette` (`Ctrl+K`), zero-asset procedural Web Audio (OFF default), unobstructed edge-anchored HUD sections, and fixed 3 live QA bugs (`MobileDrawer` fade, dimmed GSAP reveals, debounced `useDeviceTier` resize).
- **Files added:** `src/lib/{worldState,proceduralAudio}.ts`, `src/scene/materials/architecturalMaterials.ts`, `src/scene/{AtmosphereRig,MirrorFloor,WorldDirector}.tsx`, `src/scene/chambers/{AtriumCore,LayerTower,TimelineColonnade,SkillsAmphitheater,HorizonBeacon}.tsx`, `src/scene/projects/ProjectChambers.tsx`, `src/components/hud/{AudioToggle,CommandPalette}.tsx`.
- **Files updated:** `src/hooks/useDeviceTier.ts`, `src/components/layout/{Header,MobileDrawer}.tsx`, `src/components/intro/IntroCurtain.tsx`, `src/components/sections/{Hero,About,Experience,Skills,Projects,Contact}.tsx`, `src/scene/SceneCanvas.tsx`, `src/app/{layout,page}.tsx`, `AGENTS.md`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Preserved untouched:** All verified `src/data/*`, `src/types/*`, `ProjectDrawer.tsx`, `ProjectSchematic.tsx`, `/projects/[slug]/page.tsx`, `sitemap.ts`, `robots.ts`, `icon.svg`, `not-found.tsx`, `DEPLOYMENT.md`. Old v1 scene files (`MonolithCore`, `AmbientGrid`, `SceneDirector`, `LightingRig`, `ProjectSculptures`) remain on disk unused until approved to remove after QA.
- **Verification performed:** `npx tsc --noEmit` (passed), `npm run lint` (passed, 0 errors/warnings), `npm run build` (passed; 12/12 static pages generated). Live browser QA was paused at user's request (`"we will continue tomorrow from here"`).
- **Next recommended task:** Resume tomorrow with live browser QA & visual tuning of `AMIT.EXE` on `http://localhost:3005`, optional URLs/dates/screenshots, optional v1 scene cleanup, and git push to redeploy on Vercel.

### 23 December 2026 — Google Antigravity (Gemini) — Real Resume Data Integration
- **Tasks completed:** Populated verified profile, skills, projects, education, certifications, and achievements from Amit's two provided resumes.
- **Files added/changed:** `src/data/{profile,skills,projects,credentials}.ts`, `src/components/sections/{About,Experience}.tsx`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Technical decisions:** Published `itsamityadav2307@gmail.com` and `Pune, India` (kept phone number private unless requested); strictly preserved `AGENTS.md` accuracy rule for `KnowledgeOS` (Project Lead & Primary Developer for frontend/backend/workflow engine — not claiming personal coding of the standalone AI/RAG service); kept raw project repo/live/LeetCode/Code360 URLs `null` until exact links are supplied.
- **Verification performed:** `npx tsc --noEmit` (passed), `npm run lint` (passed, 0 errors/warnings), `npm run build` (passed; 12/12 static pages). Production server restarted on `http://localhost:3005`.
- **Outstanding issues:** Optional exact URLs (project GitHub/Live links, LeetCode, Code360), Thoughtsketch Technologies dates/bullets, and project screenshots can be added anytime before deploying to Vercel Hobby.

### 23 December 2026 — Google Antigravity (Gemini) — Phase 11 (Deployment Prep & SEO)
- **Tasks completed:** Added production SEO/routing essentials and turnkey free Vercel Hobby deployment documentation.
- **Files added/changed:** `src/app/{sitemap.ts,robots.ts,icon.svg,not-found.tsx,layout.tsx}`, `DEPLOYMENT.md`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Technical decisions:** Used `NEXT_PUBLIC_SITE_URL` env fallback for `metadataBase`, `sitemap.xml`, and `robots.txt`; kept `favicon.ico` untouched per AGENTS.md rule (never delete without approval) while adding `icon.svg`.
- **Verification performed:** `npx tsc --noEmit` (passed), `npm run lint` (passed, 0 errors/warnings), `npm run build` (passed; 12/12 static pages including `/icon.svg`, `/robots.txt`, `/sitemap.xml`, and all 4 `/projects/[slug]` routes). Production server restarted on `http://localhost:3005`.
- **Outstanding issues:** Ready for Amit to swap in verified personal details (`src/data/*` + `public/projects/`) and push to GitHub / Vercel Hobby.
- **Next recommended task:** Commit/push to GitHub, deploy on Vercel Hobby with `NEXT_PUBLIC_SITE_URL`, and verify the public URL.

### 23 December 2026 — Google Antigravity (Gemini) — Milestone 6 (Phase 10 Live QA & Fixes)
- **Tasks completed:** Live browser QA against `http://localhost:3005`, fixed 8 real layout/UX/a11y/copy issues, rebuilt, and re-verified 5/5 checks PASS.
- **Files changed:** `src/app/globals.css`, `src/app/projects/[slug]/page.tsx`, `src/components/layout/{Footer,NavRail}.tsx`, `src/components/projects/{ProjectDrawer,ProjectSchematic}.tsx`, `src/components/sections/{About,Contact,Experience,Skills}.tsx`, `src/data/projects.ts`, `src/scene/SceneCanvas.tsx`, `src/types/portfolio.ts`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Technical decisions:** Portaled `ProjectDrawer` to `document.body` to escape `#projects` `backdrop-filter` containing block; hid `NavRail` below `1560px` to prevent card overlap at `1440px`; removed internal `"pending confirmation"` copy from public UI without fabricating data; boosted `--color-ink-muted` to `#8592a8` for mobile/desktop contrast.
- **Verification performed:** `npx tsc --noEmit` (passed), `npm run lint` (passed, 0 errors/warnings), `npm run build` (passed; `/` + 4 `/projects/[slug]` static routes), live browser QA re-check (5/5 PASS, 0 console errors, 0 failed asset requests).
- **Outstanding issues:** Awaiting Amit's verified personal/project details (optional before first deploy; recommended before sharing publicly). Minor non-blocking note: schematic box padding on `/projects/[slug]` could tighten further once real project screenshots replace the SVGs.
- **Next recommended task:** Phase 11 — Content plug-in & free Vercel Hobby deployment.

### 23 December 2026 — Google Antigravity (Gemini) — Milestone 5 (Phases 8 & 9)
- **Tasks completed:** Contact, Footer & Motion Polish (M5).
- **Files added/changed:** `src/components/sections/Contact.tsx`, `src/components/layout/{Footer,Header}.tsx`, `src/components/ui/ScrollProgressBar.tsx`, `src/scene/SceneDirector.tsx`, `src/scene/core/MonolithCore.tsx`, `src/app/{layout,page}.tsx`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Technical decisions:** Kept email button/row strictly conditional on `PROFILE.email`; used `next/link` for `/#section` navigation across `/` and `/projects/[slug]`; drove `ScrollProgressBar` via `requestAnimationFrame` + `scaleX` reading `scrollStore.progress` with zero React re-renders.
- **Verification performed:** `npx tsc --noEmit` (passed), `npm run lint` (passed, 0 errors/warnings after replacing `<a>` with `Link`), `npm run build` (passed; `/` plus `/projects/{knowledgeos,connectify,devpilot,callnix}` statically prerendered).
- **Outstanding issues:** Live browser visual QA across viewports and Amit's confirmed personal/project details remain for M6.
- **Next recommended task:** Milestone 6 (Phases 10 & 11) — Testing, Visual QA, Optimization & Deployment.

### 23 December 2026 — Google Antigravity (Gemini) — Milestone 4 (Phase 7)
- **Tasks completed:** Featured Project Experiences (M4).
- **Files added/changed:** `src/lib/scrollStore.ts`, `src/scene/core/MonolithCore.tsx`, `src/scene/sculptures/ProjectSculptures.tsx`, `src/scene/SceneCanvas.tsx`, `src/components/projects/{ProjectSchematic,ProjectDrawer}.tsx`, `src/components/sections/Projects.tsx`, `src/app/projects/[slug]/page.tsx`, `src/app/page.tsx`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Technical decisions:** Reused the single R3F `<Canvas>` by morphing smoothly between `MonolithCore` and the selected project sculpture (avoiding dual-WebGL GPU overhead). Paired every 3D sculpture with a crisp 2D SVG architectural schematic for non-WebGL/mobile parity. Kept unverified repo/demo URLs `null` so zero broken or fabricated links ship.
- **Verification performed:** `npx tsc --noEmit` (passed), `npm run lint` (passed, 0 errors/warnings), `npm run build` (passed; `/` plus `/projects/{knowledgeos,connectify,devpilot,callnix}` statically prerendered).
- **Outstanding issues:** Exact GitHub/demo links, screenshots, engineering decisions, and contributions for the 4 projects remain pending confirmation from Amit. Live browser visual inspection pending M6.
- **Next recommended task:** Milestone 5 (Phases 8 & 9) — Contact, Footer & Motion Polish.

### 23 December 2026 — Google Antigravity (Gemini) — Milestone 3 (Phases 5 & 6)
- **Tasks completed:** About, Experience & Skills (M3).
- **Files added/changed:** `src/lib/scrollStore.ts`, `src/scene/core/MonolithCore.tsx`, `src/components/sections/{About,Experience,Skills}.tsx`, `src/app/page.tsx`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Technical decisions:** Added per-slab `plateMaterials` and `scrollStore.highlightedLayer` so hovering/focusing/tapping architecture layers (`L1`–`L4`) or skill categories illuminates the matching 3D monolith slab without React re-renders. Used `AnimatePresence mode="popLayout"` + `layout={!reducedMotion}` for crisp category filtering.
- **Verification performed:** `npx tsc --noEmit` (passed), `npm run lint` (passed, 0 errors/warnings), `npm run build` (passed; static prerender `/` and `/_not-found` succeeded).
- **Outstanding issues:** Unverified profile/project details remain pending confirmation from Amit. Live browser visual inspection still pending.
- **Next recommended task:** Milestone 4 (Phase 7) — Featured Project Experiences.

### 23 December 2026 — Google Antigravity (Gemini) — Milestone 2 (Phase 4)
- **Tasks completed:** Hero, Intro & Core 3D Stage (M2).
- **Files added/changed:** `src/hooks/{useWebGLSupport,useDeviceTier}.ts`, `src/scene/shaders/fresnelEdge.ts`, `src/scene/fallback/ArchitecturalFallback.tsx`, `src/scene/LightingRig.tsx`, `src/scene/core/{AmbientGrid,MonolithCore}.tsx`, `src/scene/{SceneDirector,SceneCanvas,SceneStageLoader}.tsx`, `src/components/intro/IntroCurtain.tsx`, `src/components/sections/Hero.tsx`, `src/app/page.tsx`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Technical decisions:** Procedural studio `<Environment>` + `<Lightformer>` reflections instead of external HDR; custom GLSL Fresnel/scanline materials instead of heavy postprocessing; React 19 Compiler-clean `useSyncExternalStore` intro gating, `state.camera` mutation inside `useFrame`, and shader uniform update via mesh material ref.
- **Verification performed:** `npx tsc --noEmit` (passed), `npm run lint` (passed, 0 errors/warnings), `npm run build` (passed; static prerender `/` and `/_not-found` succeeded).
- **Outstanding issues:** Browser visual inspection of the live WebGL render has not yet been run (pending Milestone 6 QA or user dev-server preview). Unverified profile/project details remain pending confirmation from Amit.
- **Next recommended task:** Milestone 3 (Phases 5 & 6) — About, Experience & Skills.

### 23 December 2026 — Google Antigravity (Gemini) — Phase 2 & Milestone 1
- **Tasks completed:** Phase 2 (high-level reference overview, local audit, 3 concepts, design system, technical architecture, roadmap) + Phase 3 / M1 (Foundation & Global UI shell).
- **Files changed/added:** `package.json`, `package-lock.json` (`@types/three`), `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/types/portfolio.ts`, `src/data/{profile,experience,skills,projects}.ts`, `src/lib/{utils,scrollStore,gsap}.ts`, `src/hooks/{useReducedMotion,useSectionSpy}.ts`, `src/components/ui/{Button,Eyebrow,Tag,SkipLink}.tsx`, `src/components/layout/{SmoothScrollProvider,Header,MobileDrawer,NavRail,Footer}.tsx`, `PROJECT_STATUS.md`, `TASKS.md`.
- **Technical decisions:** Selected Concept A ("The System Core"); paired `Space Grotesk` + `Geist` + `Geist Mono`; added `@types/three`; implemented zero-rerender `scrollStore` and Lenis/GSAP sync; preserved Next.js 16 flags (`cacheComponents`, `partialPrefetching`).
- **Verification performed:** `npx tsc --noEmit` (passed), `npm run lint` (passed), `npm run build` (passed; static prerender `/` and `/_not-found` succeeded). Note: `next build` required network access to fetch `Space Grotesk` from Google Fonts on first build.
- **Outstanding issues:** Unverified profile/project details remain pending confirmation from Amit.
- **Next recommended task:** Phase 4 / M2 — Hero, Intro & Core 3D Stage.

---

## 13. PROJECT SUCCESS CRITERIA

The final portfolio must:

- Clearly communicate Amit's professional identity.
- Present verified professional information.
- Showcase real engineering projects.
- Have an original immersive 3D experience.
- Include smooth and purposeful animations.
- Provide intuitive navigation.
- Work well on mobile and desktop.
- Maintain strong performance.
- Follow accessibility principles.
- Build successfully for production.
- Be maintainable by multiple AI coding agents.