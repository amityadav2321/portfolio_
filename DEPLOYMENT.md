# Deployment Guide — Amit Yadav Portfolio (Free Tier)

This project builds cleanly as a static/prerendered Next.js 16 application and requires **zero paid APIs, assets, or services**.

---

## 1. Before Deploying — Plug In Verified Details

Update these files whenever your final verified details are ready:

- [src/data/profile.ts](src/data/profile.ts)
  - Set `email` to your public contact email (automatically enables the **Copy email** button and email link row in Contact).
  - Optionally set `location`.
- [src/data/experience.ts](src/data/experience.ts)
  - Add confirmed start/end dates, responsibilities (`highlights`), and `technologies` for Thoughtsketch Technologies.
- [src/data/skills.ts](src/data/skills.ts)
  - Expand each category with your complete verified tech stack.
- [src/data/projects.ts](src/data/projects.ts)
  - Add exact `githubUrl`, `liveUrl`, `contribution`, `engineeringDecisions`, `stack`, and `imageUrl` for:
    - `KnowledgeOS` *(preserve the scope note: frontend/backend only; AI/RAG service was not personally implemented by Amit)*
    - `Connectify`
    - `DevPilot`
    - `CallNix`

Place any real project screenshots (WebP/PNG) inside `public/projects/`.

---

## 2. Verify Locally

```bash
npx tsc --noEmit
npm run lint
npm run build
```

All three checks must pass with zero errors.

---

## 3. Deploy Free on Vercel (Hobby Tier)

1. Push this repository to GitHub (make sure no `.env` secrets are committed).
2. Sign in to [vercel.com](https://vercel.com) with GitHub and click **Add New → Project**.
3. Select the portfolio repository (Next.js framework preset is detected automatically).
4. Optional Environment Variable:
   - `NEXT_PUBLIC_SITE_URL` = your live URL (e.g., `https://amityadav.vercel.app`) — used by `sitemap.ts`, `robots.ts`, and `layout.tsx` `metadataBase`.
5. Click **Deploy**.

No custom build command or output directory override is required.

---

## 4. Post-Deploy Verification

- Open the live URL on desktop and mobile.
- Confirm the 3D `MonolithCore` renders (and gracefully falls back if WebGL is disabled).
- Test `About` (`L1–L4` pinning), `Skills` filters, `Projects` tab switching + `ProjectDrawer` (`Escape` close), and all 4 `/projects/[slug]` routes.
- Verify `/sitemap.xml`, `/robots.txt`, and external GitHub/LinkedIn links.
