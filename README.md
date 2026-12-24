# Tumblesky website

Next.js. The weather over the page is `lib/weather.ts`; sections are in `components/`.

    npm install
    npm run dev

- `public/appcast.xml` is the app's update feed. Its address is built into the app, so keep it at `/appcast.xml`.
- The app's `scripts/release.sh` adds releases to the feed, puts the zip in `public/downloads/` and writes
  `release.json`, which turns on the Download button and the `/download` link.
- Plans and checkout links are in `lib/plans.ts`.
- Vercel builds it as Next.js (`vercel.json`).
