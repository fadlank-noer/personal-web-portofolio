# Data Constraints — Projects Assets

Machine-checkable subset is enforced by `verify/check-media.mjs`
(wired into `verify/verify.sh`; area map: [verify/MAP.md](../verify/MAP.md)).

## App icon (projects list row)

- Ratio 1:1 (square). Recommended 1024×1024 px (minimum 512×512 px).
- **WebP (wajib)**. SVG hanya untuk dev placeholder.
- CSS yang melakukan rounding — JANGAN pre-round di asset.
- Path: `public/assets/projects/icons/<id>.webp` → direferensikan sebagai
  `/assets/projects/icons/<id>.webp` di `appIcon` (src/data/projects.json).
- Mengganti placeholder: tambahkan WebP lalu update path `appIcon` di JSON.

## Screenshot / video (projects desc carousel)

- **Directory per project**: `public/assets/projects/screenshots/<id>/` —
  satu folder per project id, boleh berisi BEBERAPA file. Carousel me-render
  semua entri array `screenshots` di `src/data/projects/<id>.json` secara
  berurutan, jadi desc bisa lebih dari satu image atau video.
- Penamaan: `<n>.<ext>` (n = urutan tampil, mulai 1): `1.webp`, `2.webp`, `3.mp4`, dst.
- **Image**: format **WebP (wajib — PNG/JPG ditolak check-media)**. Landscape
  16:10, recommended 1200×750 px (boleh lebih besar dengan rasio sama,
  mis. 1600×1000). ≤ 500 KB per file.
- **Video**: `.mp4` / `.webm` / `.mov`, ≤ 5 MB per file, muted-friendly —
  carousel merender `<video controls muted playsinline>`.
- **Dev placeholder**: file bernama `placeholder.<ext>` (rasio/ukuran bebas)
  dikecualikan dari check-media. Mengganti placeholder: tambahkan file
  `<n>.<ext>` yang valid, update array `screenshots` di JSON, lalu hapus
  placeholder-nya.

## Yang dicek check-media (enforced)

- Icon WebP: square, ≥ 512 px. SVG icon dihitung dev placeholder (di-count,
  tidak fail). PNG/JPG icon → fail (harus WebP).
- Screenshot image: format wajib WebP, rasio 16:10 (toleransi ±3%), ≤ 500 KB.
- Screenshot video: ≤ 5 MB.
- Semua path `appIcon` + `screenshots` di kedua JSON data harus ada filenya.
- File `placeholder.*` di-skip (dicatat sebagai dev placeholder).
