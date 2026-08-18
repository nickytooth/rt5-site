# Round Table 5 Varna — website

Next.js (App Router) + Tailwind v4 + Motion. Bilingual BG/EN, static-exportable.

## Run

```bash
npm run dev      # http://localhost:3000  (redirects to /bg/)
npm run build    # static export to ./out
```

## Structure

- `app/[locale]/…` — pages (`bg`, `en`). Home + `members`, `projects`, `projects/[slug]`,
  `club-41`, `events`, `contact`.
- `lib/content/ui.ts` — all interface copy (both languages).
- `lib/content/data.ts` — members, board, initiatives, events, principles, stats.
- `app/globals.css` — design tokens (gold + graphite, OKLCH), light/dark themes.

## What still needs the club's real content

1. **Member names + photos** — edit `board`, `members`, `oldTablers` in
   `lib/content/data.ts`. Put photos in `/public/members/…` and set `photo: "/members/x.jpg"`.
   Without a photo, a branded monogram is shown automatically.
2. **Initiative galleries** — add photos under `/public/photos/…` and list them in the
   `years[].photos` arrays in `data.ts` (one entry per year).
3. **Contact form** — replace `FORMSPREE_ENDPOINT` in `data.ts` with the club's real
   Formspree form id (or swap for Netlify Forms).
4. **Club 41 copy** — expand the text in `app/[locale]/club-41/page.tsx`.

## Notes

- Brand colors come from the logo: gold `#DAA423` + graphite. Dark is the default theme;
  a light theme + toggle are included.
- Real event photos live in `/public/photos`. Brand assets in `/public/brand`.
