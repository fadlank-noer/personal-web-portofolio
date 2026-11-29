# Verify MAP — feature area → verify command

Agents use this map to verify only the blast radius they touched.

| Area (blast radius) | Command |
|---|---|
| Any change (default) | `npm run check` |
| `src/**` (pages, components, layouts, lib, stores, middleware) | `npm run check` |
| `scripts/prebuild.mjs`, substack rendering | `npm run check` |

## Notes

- `npm run check` = `astro check` — ✅ verified exit 0 on 2026-11-29 (81 files, 0 errors, 0 warnings, ~45s).
- No test suite and no linter configured in this repo → a single gate covers the lint+types role.
- `npm run build` (incl. `prebuild`) is the deploy path (`.github/workflows/deploy.yml` → Cloudflare Pages via wrangler). It is intentionally NOT in `verify.sh` (slow, and deploy CI runs it); run manually before deploying.
- 2026-11-29: Substack archive fetch failure (`astro-substack@0.2.1`: HTTP 400 direct / 429 via proxy) was **RESOLVED by pinning `astro-substack@0.4.1`** — `npm run build` / `npm run dev` verified end-to-end again. History & details: workspace `.brain-project/rules/workflow.md`.
- Add rows here when new feature areas gain targeted verify commands (e.g. `npm test -- <area>`).
