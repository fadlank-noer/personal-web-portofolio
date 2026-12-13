# Commit Workflow — Conventional Commits + Version Bump

## Rule

- **Setiap commit wajib mengikuti format Conventional Commits** menggunakan skill
  workspace: [`../.brain/skills/conventional-commits/SKILL.md`](../../../.brain/skills/conventional-commits/SKILL.md)
  (path relatif dari root repo ini; absolut:
  `personal-web-portofolio-workspace/.brain/skills/conventional-commits`).
  Baca dan terapkan skill tersebut saat menyusun pesan commit — **jangan
  diduplikasi** ke dalam `rules/` maupun `hooks/`; file ini hanya pointer.
- **Setiap commit wajib meng-update `version` di `package.json`** (ikut dalam
  commit yang sama, bukan commit terpisah):
  - `patch` (default / *fast update*): bugfix, docs, assets, chore, refactor tanpa perubahan perilaku.
  - `minor`: fitur baru atau halaman baru (mis. dukungan media baru di desc).
  - `major`: breaking change (perubahan skema data `src/data/projects*`, API
    komponen, atau apa pun yang merusak konsumen lama).

## Promotion note

Kebijakan ini sebagian machine-checkable (mis. membandingkan `git log` dengan
perubahan `package.json`). Jika dilanggar lagi, promote ke check di
`hooks/pre-commit.sh` — bukan dengan menduplikasi isi skill commits, hanya
memverifikasi bump versi & pola `type(scope): subject`.
