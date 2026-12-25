# Tumblesky website

Next.js. The weather over the page is `lib/weather.ts`; sections are in `components/`.

    npm install
    npm run dev

- `public/appcast.xml` is the app's update feed. Its address is built into the app, so keep it at `/appcast.xml`.
- The app's `scripts/release.sh` adds releases to the feed, puts the zip in `public/downloads/` and writes
  `release.json`, which turns on the Download button and the `/download` link.
- `lib/weathers.ts` holds the words for the nine weather pages, `lib/faq.ts` the questions. The sitemap, the
  search details (`lib/schema.ts`) and `/llms.txt` are made from them. The site's address is `SITE` in `lib/site.ts`.
- After publishing, `npm run indexnow` tells Bing and the other IndexNow engines about the pages.
- Plans and checkout links are in `lib/plans.ts`. The buttons say "Coming soon" until `release.json` exists,
  which the app's release script writes; then the Buy and Download buttons appear.
- Vercel builds it as Next.js (`vercel.json`).
