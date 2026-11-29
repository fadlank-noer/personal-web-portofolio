# AGENTS.md — Node tier: personal-web-portofolio

Node-tier rules extending `.brain-project/AGENTS.md` and global `.brain/AGENTS.md`.
Everything they define applies here unless overridden below.

## Precedence

```
.brain-node/   (this folder, PER REPO)   — highest
.brain-project/  (workspace tier)        — middle
.brain/          (global)                — lowest
```

Closest to the code wins. Node hooks run after project/global hooks for the same
trigger; node results are authoritative.

## Verify Contract

**Never report done, sealed, or success without `bash .brain-node/verify/verify.sh`
exiting 0 in this session.**

- One entry point: `bash .brain-node/verify/verify.sh` — hooks and agents call only this.
- Exit 0 = verified. Non-zero = STOP: report the output, do NOT claim done.
- Keep the gate under ~2 minutes (current: `npm run check` ≈ 45s ✅).
- Blast-radius verification: pick the area's command from [verify/MAP.md](verify/MAP.md);
  when in doubt, run the full gate.
- Only ✅-verified commands (observed exit code in this repo) may enter `verify.sh`.

## Hook Triggers

| Hook | Trigger | Body |
|---|---|---|
| `hooks/post-edit.sh` | after every code-edit session | calls `verify/verify.sh` |
| `hooks/pre-commit.sh` | before every commit | calls `verify/verify.sh` |
| `hooks/pre-push.sh` | before every push | calls `verify/verify.sh` |

Hooks are thin wrappers — they call verify scripts, never duplicate their logic.

## Rule Migration

Any rule in `rules/` that becomes machine-checkable MUST be converted into a
`verify/` or `hooks/` script on its next touch. `rules/` is residue only —
prose that cannot (yet) be automated.

## Notes

- `.brain-node/` is COMMITTED to this repo (verification travels with the code —
  CI, teammates, other agents get the same proof). It is not gitignored.
- Skills, knowledge, and plan files do NOT live here — they stay in
  `.brain-project/` (workspace) and `.brain/` (global).
- The `DONE-` plan-seal convention additionally requires this repo's
  `verify/verify.sh` to exit 0 before renaming (node tier is the final gate).
