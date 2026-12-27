# Tiệm hoa của Linh

- `npm install`, then `npm run dev` to work on it, `npm run build` to make the final site in `dist/`.
- **Going online and sign-in for the admin page:** see `GO-LIVE.md`
- **Admin page:** `public/admin/`. To try it on this computer without signing in, run `npm run dev` and open `http://localhost:4321/admin/test.html` (one tab at a time). It changes the real files here; old versions go to `.cms-backup/`.
- **Name, texts, address, map, contact links:** `src/data/site.json`
- **Categories:** `src/data/categories.json`
- **Colours:** top of `src/styles/global.css`

The file name becomes the page address, e.g. `bo-hoa-ly-xanh.md` is `/hoa/bo-hoa-ly-xanh/`.

- **Themes:** `src/themes/`. The one in use is `src/data/theme.json`, chosen in the admin page under "Giao diện (theme)". Drawings: `scripts/draw-themes.mjs` and `scripts/make-snow.mjs`. To add one, follow the note in `src/themes/index.ts`. Event themes switch on by themselves 10 days before: dates in `src/themes/calendar.mjs`, daily job in `.github/workflows/theme.yml`.

## Add a flower by hand (the admin page does this for you)

1. Put the photo in `src/assets/uploads/`.
2. Copy any file in `src/content/posts/` and change it:

```
---
title: Bó hoa ly xanh
date: 2026-12-22T09:00:00+07:00
category: bo-hoa-len    # a slug from src/data/categories.json
cover: ../../assets/uploads/blue-lily-bouquet.jpg
focus: 50% 35%          # optional: part of the photo to keep in view (across, down)
photos:                 # optional: more photos
  - ../../assets/uploads/blue-lily-2.jpg
video: /videos/lily.mp4 # optional: file in public/videos/
featured: true          # optional: the newest 7 featured posts fill the honeycomb
summary: Một câu ngắn về mẫu hoa.
---

Longer story, optional.
```
