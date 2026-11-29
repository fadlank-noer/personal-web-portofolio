# Data Constraints — Projects Assets

Machine-checkable subset (image dimensions/size) must be promoted to `verify/`
on its next touch (see .brain-node/AGENTS.md Rule Migration).

## App icon (projects list row)

- Ratio 1:1 (square). Recommended 1024×1024 px (minimum 512×512 px).
- PNG. SVG hanya untuk dev placeholder.
- CSS yang melakukan rounding — JANGAN pre-round di asset.
- Path: `public/assets/projects/icons/<id>.png` → direferensikan sebagai
  `/assets/projects/icons/<id>.png` di `appIcon` (src/data/projects.json).
- Mengganti placeholder: tambahkan PNG lalu update path `appIcon` di JSON.

## Screenshot (projects desc carousel)

- Landscape 16:10. Recommended 1200×750 px (boleh lebih besar dengan rasio sama, mis. 1600×1000).
- PNG, ≤ 500 KB per image.
- Path: `public/assets/projects/screenshots/<id>-<n>.png` (n = urutan, mulai 1).
- Preview PNG persegi existing (`public/assets/projects/*-preview.png`) hanya
  diterima sebagai dev placeholder.
