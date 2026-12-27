# TASKS — AMIT YADAV PREMIUM 3D PORTFOLIO

Project: portfolio

Project Location: `D:\Projects\portfolio`

Owner: Amit Yadav

Main Goal:
Build an original, premium, immersive 3D personal portfolio with excellent professional presentation, creative storytelling, and high-quality engineering.

---

# PHASE 1 — ENVIRONMENT AND INITIAL SETUP

Status: COMPLETED

- [x] Install and verify Node.js.
- [x] Install and verify npm.
- [x] Install and verify Git.
- [x] Install and verify Ollama.
- [x] Create Next.js application.
- [x] Configure TypeScript.
- [x] Configure Tailwind CSS.
- [x] Install Three.js.
- [x] Install React Three Fiber.
- [x] Install React Three Drei.
- [x] Install GSAP.
- [x] Install Motion.
- [x] Install Lenis.
- [x] Install Lucide React.
- [x] Configure ESLint 9.
- [x] Verify ESLint.
- [x] Verify production build.
- [x] Create AGENTS.md.
- [x] Create PROJECT_STATUS.md.
- [x] Create TASKS.md.

Acceptance criteria:
- Next.js application compiles.
- TypeScript checks pass.
- ESLint passes.
- Production build succeeds.

---

# PHASE 2 — CREATIVE RESEARCH AND ARCHITECTURE

Status: COMPLETED

## Reference research
- [x] Inspect Jordan Breton (high-level overview).
- [x] Inspect ITom (high-level overview).
- [x] Inspect Lusion (high-level overview).
- [x] Study visual design and composition.
- [x] Study navigation and interaction.
- [x] Study 3D environments.
- [x] Study animation and transitions.
- [ ] Study responsive behavior where accessible (not tested on live reference mobile viewports).
- [x] Document useful ideas from each reference.
- [x] Separate observed behavior from creative interpretation.

## Creative direction
- [x] Develop at least three original portfolio concepts.
- [x] Define the core visual story.
- [x] Define the main 3D environment.
- [x] Define visitor journey and navigation.
- [x] Define project presentation concept.
- [x] Compare technical complexity.
- [x] Compare mobile experience.
- [x] Compare performance implications.
- [x] Select final creative concept (Concept A — "The System Core" baseline).

## Design system
- [x] Define primary colors.
- [x] Define secondary colors.
- [x] Define electric blue accent palette.
- [x] Define background and surface colors.
- [x] Select typography (`Space Grotesk` + `Geist` + `Geist Mono`).
- [x] Define typography scale.
- [x] Define spacing system.
- [x] Define button and interaction styles.
- [x] Define motion principles.
- [x] Define responsive breakpoints.

## Technical architecture
- [x] Audit existing Next.js project.
- [x] Define folder structure.
- [x] Define component hierarchy.
- [x] Define global state requirements (`scrollStore`).
- [x] Define 3D scene architecture.
- [x] Define asset management.
- [x] Define GSAP architecture.
- [x] Define Motion usage.
- [x] Define Lenis integration.
- [x] Define mobile and fallback strategy.
- [x] Define performance and accessibility requirements.
- [x] Approve architecture baseline (user proceeded with "next").

Acceptance criteria:
- Three creative concepts documented.
- One creative direction approved.
- Design system documented.
- Technical architecture approved.
- Implementation roadmap reviewed.

---

# PHASE 3 — FOUNDATION AND GLOBAL UI

Status: COMPLETED

- [x] Implement global design tokens.
- [x] Configure global typography.
- [x] Create reusable layout components.
- [x] Create responsive container system.
- [x] Build navigation.
- [x] Build desktop navigation interactions.
- [x] Build mobile navigation.
- [x] Configure smooth scrolling (`SmoothScrollProvider` + Lenis/GSAP sync).
- [x] Configure global animation utilities (`scrollStore`, `gsap.ts`).
- [x] Add reduced-motion hook and semantic error-safe foundation shell.
- [x] Establish accessibility patterns (SkipLink, ARIA landmarks, focus-visible rings).

Acceptance criteria:
- Consistent design system.
- Responsive navigation.
- Reusable components.
- No TypeScript or lint errors.

---

# PHASE 4 — HERO AND INTRO EXPERIENCE

Status: COMPLETED

- [x] Build intro experience (`IntroCurtain`, skippable `<1s`, once per session).
- [x] Design hero layout (`Hero.tsx` asymmetric 12-col).
- [x] Add professional introduction.
- [x] Add headline and supporting copy.
- [x] Add primary call to action.
- [x] Add secondary call to action.
- [x] Add GitHub and LinkedIn links.
- [x] Build hero 3D environment (`MonolithCore`, `AmbientGrid`).
- [x] Add camera and environmental movement (`SceneDirector` + pointer parallax).
- [x] Add lighting and atmosphere (`LightingRig` procedural Lightformers + Fresnel shader).
- [x] Integrate hero animations (GSAP stagger, reduced-motion safe).
- [x] Add mobile hero adaptation (responsive framing & distance).
- [x] Add non-WebGL fallback (`ArchitecturalFallback` + context-loss recovery).

Acceptance criteria:
- Strong first impression.
- Clear professional identity.
- Hero content remains accessible.
- 3D scene performs acceptably.
- Mobile version is usable.

---

# PHASE 5 — ABOUT AND PROFESSIONAL EXPERIENCE

Status: COMPLETED (verified details; pending confirmation items noted)

## About
- [x] Create About section (`src/components/sections/About.tsx`).
- [x] Write authentic introduction.
- [x] Present engineering interests.
- [x] Add relevant visual storytelling (interactive `L1`–`L4` monolith legend).
- [x] Implement responsive layout.

## Experience
- [x] Add Thoughtsketch Technologies role (`src/components/sections/Experience.tsx`).
- [ ] Verify role details (dates, stack, highlights pending confirmation from Amit).
- [x] Add responsibilities only when confirmed (none fabricated).
- [x] Add achievements only when verified (none fabricated).
- [x] Design experience timeline or alternative presentation.

Acceptance criteria:
- Accurate professional information.
- Strong readability.
- No invented claims.

---

# PHASE 6 — SKILLS AND TECHNOLOGIES

Status: COMPLETED (baseline verified categories; full stack list pending confirmation)

- [x] Organize skills into categories (`src/components/sections/Skills.tsx`).
- [x] Add programming languages.
- [x] Add frontend technologies.
- [x] Add backend technologies.
- [x] Add databases.
- [x] Add cloud and DevOps.
- [x] Add developer tools.
- [x] Design interactive skills presentation (filter tabs + monolith coupling).
- [x] Add subtle animations (GSAP ScrollTrigger + Motion layout).
- [x] Optimize mobile presentation.

Acceptance criteria:
- Technologies are categorized.
- Content is easy to scan.
- No unnecessary animation or visual clutter.

---

# PHASE 7 — FEATURED PROJECT EXPERIENCES

Status: COMPLETED (interactive architecture ready; repo links/screenshots pending confirmation)

## KnowledgeOS
- [x] Verify scope boundary (frontend/backend only; AI/RAG service disclaimer preserved).
- [ ] Verify exact repo link, stack details & screenshots (pending from Amit).
- [x] Design project presentation (3D strata + retrieval scanner sculpture & schematic).

## Connectify
- [ ] Verify exact features, repo link, stack & screenshots (pending from Amit).
- [x] Design project presentation (3D twin nodes + signal arcs sculpture & schematic).

## DevPilot
- [ ] Verify implementation status, repo link, stack & screenshots (pending from Amit).
- [x] Design project presentation (3D indexed repository matrix sculpture & schematic).

## CallNix
- [ ] Verify implementation status, repo link, stack & screenshots (pending from Amit).
- [x] Design project presentation (3D acoustic WebRTC aperture rings & schematic).

## Shared project experience
- [x] Create featured project layout (`src/components/sections/Projects.tsx` Split Stage).
- [x] Design project transitions (single-canvas sculpture morph + Motion dossier transitions).
- [x] Add meaningful interactions (hover/focus/tap index switching + keyboard-accessible drawer).
- [x] Add detailed project views (`ProjectDrawer.tsx` + `/projects/[slug]/page.tsx`).
- [x] Ensure project content is readable on mobile without WebGL (`ProjectSchematic.tsx`).

Acceptance criteria:
- All project descriptions are accurate.
- Each project communicates real engineering work.
- Links work.
- Project presentation is visually distinctive.

---

# PHASE 8 — CONTACT AND FINAL SECTIONS

Status: COMPLETED (email field awaits confirmation)

- [x] Build contact section (`src/components/sections/Contact.tsx`).
- [ ] Add verified public email address (conditional UI already wired; pending from Amit).
- [x] Add GitHub link.
- [x] Add LinkedIn link.
- [x] Add contact call to action.
- [x] Build footer (`src/components/layout/Footer.tsx`).
- [x] Add final transition (horizon pull-back in `SceneDirector`).
- [ ] Test all external links in live browser (M6 QA).

Acceptance criteria:
- Contact information is accessible.
- All links work.
- Final section completes the visitor journey.

---

# PHASE 9 — ADVANCED 3D AND MOTION POLISH

Status: COMPLETED (pending live visual QA tuning in M6)

- [x] Refine 3D environment (single-canvas morph between monolith and 4 sculptures).
- [x] Refine materials and lighting (`LightingRig` + per-slab optical plates).
- [x] Keep 3D assets procedural and ultra-lightweight.
- [x] Refine camera transitions (horizon pull-back & aspect-aware framing).
- [x] Add meaningful environmental details (`AmbientGrid`, datum rings, `ScrollProgressBar`).
- [x] Add GSAP scroll storytelling across all sections.
- [x] Add Motion micro-interactions (`MobileDrawer`, `Skills`, `Projects`, `ProjectDrawer`).
- [x] Integrate Lenis + GSAP ticker sync.
- [x] Add reduced-motion behavior across 2D and 3D layers.
- [ ] Test live desktop/mobile visual polish & performance (M6 QA).
- [x] Keep effects restrained with zero clutter.

Acceptance criteria:
- 3D and animations feel intentional.
- No excessive visual clutter.
- Scrolling and interactions remain smooth.
- Performance remains acceptable.

---

# PHASE 10 — TESTING AND OPTIMIZATION

Status: COMPLETED (live QA verified & fixes applied)

- [x] Test desktop layouts (`1440×900`).
- [x] Test tablet/intermediate layout (`~847px` scrim added).
- [x] Test mobile layouts (`390×844`, zero horizontal overflow).
- [x] Test navigation (header, mobile drawer, Footer `/#hero` link).
- [ ] Test verified project external links (pending real repo/demo URLs from Amit).
- [x] Test keyboard interactions (`Escape` drawer close, `aria-pressed` pinning).
- [x] Test touch/click interactions (`About`, `Skills`, `Projects`, `ProjectDrawer`).
- [x] Implement & audit reduced-motion behavior.
- [x] Implement WebGL fallback & context-loss recovery (`ArchitecturalFallback`).
- [x] Verify WebGL 3D `<canvas>` renders cleanly in live browser.
- [x] Check browser console (`0` errors, `0` failed asset/API requests).
- [x] Run ESLint (`0` errors/warnings).
- [x] Run TypeScript checks (`0` errors).
- [x] Run production build (all static routes succeeded).
- [x] Fix all discovered QA issues (8 fixes applied + 5/5 re-check PASS).

Acceptance criteria:
- No critical errors.
- Responsive behavior verified.
- Build succeeds.
- Main interactions work.

---

# PHASE 11 — DEPLOYMENT

Status: READY TO DEPLOY (local prep complete; public push pending Amit)

- [x] Select free hosting option (Vercel Hobby).
- [x] Prepare production configuration (`sitemap.ts`, `robots.ts`, `icon.svg`, `not-found.tsx`, `metadataBase`).
- [x] Document environment variables (`NEXT_PUBLIC_SITE_URL` in `DEPLOYMENT.md`).
- [x] Verify production build (`tsc`, `eslint`, `next build` — 12/12 pages).
- [x] Plug in verified resume details (`src/data/{profile,skills,projects,credentials}.ts`).
- [ ] Add optional exact project repo/live/LeetCode/Code360 URLs, Thoughtsketch dates/bullets & screenshots.
- [ ] Push to GitHub and deploy portfolio on Vercel Hobby.
- [ ] Test deployed public website (desktop & mobile + external links).
- [x] Document deployment process (`DEPLOYMENT.md`).

Acceptance criteria:
- Public website works.
- No secrets committed.
- Production experience verified.

---

# IMPORTANT EXECUTION RULES

1. Do not skip phases without a clear reason.
2. Do not mark tasks complete without verification.
3. Do not start Phase 3 until Phase 2 is approved.
4. Do not replace the existing Next.js project.
5. Do not introduce paid tools or assets without approval.
6. Do not invent portfolio content.
7. Only one AI agent edits the project at a time.
8. Update PROJECT_STATUS.md and TASKS.md after meaningful work.
9. Record important decisions in shared documentation.
10. Keep performance, accessibility, and mobile responsiveness in scope throughout development.

---

# PHASE 12 — `AMIT.EXE: INFINITE ARCHITECTURE` UPGRADE

Status: COMPLETE & LIVE-QA VERIFIED (Ready to push to Vercel)

## Audit & Creative Direction
- [x] Audited live deployed Vercel site (`https://portfolio-two-iota-cw15yl0qxt.vercel.app/`).
- [x] Compared 3 creative directions (`Digital Universe`, `Developer's Laboratory`, `Infinite Architecture`).
- [x] Selected & approved **Option 3 — `AMIT.EXE: Infinite Architecture`**.

## Bug Fixes & Core Engine
- [x] Debounced `useDeviceTier.ts` resize handler (fixes live WebGL resize stall).
- [x] Fixed `MobileDrawer.tsx` fade bug (`Contact 05` full contrast).
- [x] Removed washed-out mid-scroll GSAP heading fades.
- [x] Built `worldState.ts` and zero-asset `proceduralAudio.ts` (OFF by default).
- [x] Built procedural PBR `architecturalMaterials.ts` (honed basalt, brushed titanium, volumetric GLSL shafts, smoked Fresnel glass).
- [x] Built `AtmosphereRig.tsx`, `MirrorFloor.tsx`, and 158m `CatmullRomCurve3` `WorldDirector.tsx`.

## Chambers, Living Project Worlds & HUD
- [x] Built 5 chambers: `AtriumCore`, `LayerTower` (5 click-to-fly strata), `TimelineColonnade` (`InstancedMesh`), `SkillsAmphitheater` (6 elevating clusters), `HorizonBeacon`.
- [x] Built 4 living project chambers: `KnowledgeOSVault`, `DevPilotCity`, `ConnectifyHall`, `CallnixResonators`.
- [x] Built `AudioToggle.tsx`, `CommandPalette.tsx` (`Ctrl+K`), gate-parting `IntroCurtain.tsx`, updated `Header.tsx`.
- [x] Redesigned `Hero`, `About`, `Experience`, `Skills`, `Projects` (unobstructed edge HUD + `←`/`→` arrows), `Contact`, `page.tsx`, `layout.tsx`.
- [x] Preserved all verified `src/data/*`, `ProjectDrawer.tsx`, `/projects/[slug]`, and SEO routes.
- [x] Verified `npx tsc --noEmit` (0 errors), `npm run lint` (0 errors/warnings), and `npm run build` (12/12 static pages).

## Live QA & Polish (24 December 2026)
- [x] Complete live browser visual QA across desktop (`1440×900`) and mobile (`390×844`) — 0 console errors, 0 failed requests.
- [x] Applied 5 polish fixes (distance-scaled camera catch-up, tighter Z-fog separation, `scroll-margin-top`, mobile/eyebrow micro-contrast, snappier `0.18s` tab fade) and rebuilt cleanly.
- [x] Upgraded `AMIT.EXE` with violet secondary accent, honest `<0.85s` `IntroCurtain` (no fake `%`), `CursorAura`, interactive `EngineeringMindset` diagram, and dedicated `Achievements` section.
- [x] Saved Amit's 4 HD project images (`public/projects/{knowledgeos,devpilot,connectify,callnix}.jpg`) and built 100% dynamic floating 3D `Projects` gallery (`slug: string`, orbital centerpiece for 4 projects + organic floating 3-col field for any count).
- [x] Fixed orbital overlap (`122.3px` clearance each side at `1440×900`) and `ProjectDrawer` image `shrink-0` (`574×359px` HD preview verified live).

## Optional Final Launch Items
- [x] Plug in verified project GitHub/Live URLs (`KnowledgeOS`, `devPilot`, `callnix`, `Connectify-Frontend`, `Connectify-Backend`, `callnix.vercel.app`, `getconnectify.vercel.app`) + `LeetCode` & `Code360`.
- [x] Built interactive Floating Certificate Gallery inside `#achievements` — **ALL 15 real official certificate images** rendered from Amit's PDFs & JPGs (`public/certificates/*.jpg`, HTTP `200` verified live, portrait `3:4` Lightbox, multi-path GPU drift, pause/grid/filter toggles, corrected IITB C++/Python scores).
- [x] Added temporary `public/resume.pdf` (`51,378` bytes) with download actions in `Hero`, `Contact` (`Direct Channels`), and `CommandPalette` (`Ctrl+K`).
- [ ] Plug in optional `Thoughtsketch` dates/bullets (or overwrite `public/resume.pdf` with a newer version later).
- [ ] Optionally remove unused legacy `.png` extracts / v1 scene files after approval.
- [x] Responsive portrait placement (`Hero` `00` on tablet/desktop `>= 768px`, `About` `01` on mobile `< 768px`).
- [x] Full-site live QA & alignment polish across `1440×900`, `768×1024`, and `390×844` (fixed `#mindset` `HTTP / WS` gap & tablet SVG scaling, tablet `Header` clipping, `#projects` subtitle wrapping).
- [x] Added searchable/filterable **All Repositories (`#repos`)** section showing all 24 verified public GitHub repos with direct links (plus `isPrivate: true` no-link support).
- [ ] Optional: send any private repo names + short descriptions to add to `src/data/repos.ts`.
- [x] Added full **Light Theme** (`html[data-theme="light"]` Sun/Moon toggle in Header & `Ctrl+K`, persisted via `localStorage`, daylight 3D atmosphere/floor) preserving the existing dark theme 100% untouched.
- [ ] Commit & push to GitHub to redeploy `https://portfolio-two-iota-cw15yl0qxt.vercel.app/`.

---

# CURRENT NEXT TASK

Commit and push to GitHub to redeploy **`AMIT.EXE — Infinite Architecture`** to Vercel (`https://portfolio-two-iota-cw15yl0qxt.vercel.app/`). Optional: add exact project URLs / Thoughtsketch dates / screenshots or approve deleting unused v1 scene files first.