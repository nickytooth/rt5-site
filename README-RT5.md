# Round Table 5 Varna — website

Next.js (App Router) + Tailwind v4 + Motion. Bilingual BG/EN, static-exportable.

## Run

```bash
npm run dev      # http://localhost:3000  (redirects to /bg/)
npm run build    # static export to ./out
```

## Structure

- `app/[locale]/…` — pages (`bg`, `en`). Home + `about`, `members`, `members/[slug]`,
  `projects`, `projects/[slug]`, `club-41`, `events`, `contact`.
- `lib/content/ui.ts` — all interface copy (both languages).
- `lib/content/data.ts` — members and their profiles, board, key moments, the club
  chronicle, initiative summaries, events, footer links.
- `lib/content/initiatives.ts` — the long-form story of each initiative.
- `app/globals.css` — design tokens (gold + graphite, OKLCH) and the light sections.

## Editing content

- **Members** — each person is one entry in `data.ts`, in `foundingMembers`, `board`,
  `members` or `oldTablers`. A member gets a profile page (`/members/<slug>/`) as soon as
  any of `nickname`, `profession`, `boardPositions` or `memory` is filled in. Photos go in
  `/public/members/` (lowercase folder name); with `photo: null` a monogram is shown.
- **Events** — add an entry to `events` in `data.ts`. With an exact `date` the event moves
  from "upcoming" to "past" on its own, the next time the site is built and deployed.
- **History** — `milestones` is the short "key moments" list, `chronicle` the detailed
  year-by-year one on the About page.
- **Initiatives** — the summary and gallery are in `data.ts`; the article text is in
  `initiatives.ts`.
- **Gallery photos** — one folder per initiative under `/public/photos/` (for example
  `/public/photos/christmas-convoy/2025-1.jpg`), resized to at most 1600 px on the long
  side. Each photo is listed under its year in `years[].photos` with its pixel `width`
  and `height`; the gallery uses them to show every photo whole, without cropping.

## What still needs the club's real content

1. **Member photos** — members with `photo: null` in `data.ts`.
2. **Initiative galleries** — the convoy has photos for 2022–2025 and the ball for 2019
   and 2023–2025; the scholarship has one photo. Other years have none yet.
3. **Christmas ball 2018–2022** — these years are missing from the ball's story in
   `initiatives.ts`.
4. **Contact form** — replace `FORMSPREE_ENDPOINT` in `data.ts` with the club's real
   Formspree form id (or swap for Netlify Forms).

## Notes

- Brand colors come from the logo: gold `#DAA423` + graphite. The site is dark, with
  light sections in between.
- Real event photos live in `/public/photos`. Brand assets in `/public/brand`
  (`og.png` is the picture shown when the link is shared).
- `SITE_URL` in `app/layout.tsx` must be the address the site really answers on;
  link previews load the share picture from it.
