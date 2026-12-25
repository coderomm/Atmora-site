// Tells Bing and the other IndexNow search engines about every page. Run it after publishing:
//     npm run indexnow
import fs from "node:fs";
const site = "https://atmora.omsharma.tech";
// The key is public: it only proves these pages are ours. It's the name of the file in public/.
const key = fs.readdirSync(new URL("../public", import.meta.url)).find(f => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, 32);
const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (!urlList.length) throw new Error(`No pages found in ${site}/sitemap.xml`);
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST", headers: { "content-type": "application/json" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(r.status, r.ok ? `sent ${urlList.length} pages` : await r.text());
