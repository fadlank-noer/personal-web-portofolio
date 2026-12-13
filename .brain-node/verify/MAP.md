# Verify MAP — feature area → verify command

Agents use this map to verify only the blast radius they touched.

| Area (blast radius) | Command |
|---|---|
| Any change (default) | `npm run check` |
| `src/**` (pages, components, layouts, lib, stores, middleware) | `npm run check` |
| `src/lib/substack.ts` (Substack RSS feed → recents) | `npm run check` |
| `public/assets/projects/**`, `src/data/projects/**` (media & data constraints) | `node .brain-node/verify/check-media.mjs` |

## Notes

- `npm run check` = `astro check` — ✅ verified exit 0 on 2026-11-29 (81 files, 0 errors, 0 warnings, ~45s).
- `node .brain-node/verify/check-media.mjs` — ✅ verified exit 0 on 2026-12-13 (positive + negative test:
  injecting a corrupt PNG fails with exit 1). Enforces the machine-checkable subset of
  `rules/data-constraints.md`: icon square ≥512px, screenshots 16:10 ±3% & ≤500KB (image) /
  ≤5MB (video), `placeholder.*` exempt, and all `appIcon`/`screenshots` JSON refs exist on disk.
- No test suite and no linter configured in this repo → a single gate covers the lint+types role.
- `npm run build` is the deploy path (`.github/workflows/deploy.yml` → Cloudflare Pages via wrangler). It reads the Substack RSS feed while rendering; an unreadable feed renders an empty Recents section instead of failing (watch the log for `[substack]`). It is intentionally NOT in `verify.sh` (slow, needs network, and deploy CI runs it); run manually before deploying.
- 2026-11-29: Substack archive fetch failure (`astro-substack@0.2.1`: HTTP 400 direct / 429 via proxy) was **RESOLVED by pinning `astro-substack@0.4.1`** — `npm run build` / `npm run dev` verified end-to-end again. History & details: workspace `.brain-project/rules/workflow.md`.
- 2026-12-13: prebuild removed — recents now come from the Substack RSS feed (`FeedSubstackInitiator`) inside `astro build`, one request per build. CI routes the feed through `SUBSTACK_PROXY_URL` because Substack blocks GitHub runner IPs (7 failed deploys since 2026-09-30).
- Add rows here when new feature areas gain targeted verify commands (e.g. `npm test -- <area>`).
