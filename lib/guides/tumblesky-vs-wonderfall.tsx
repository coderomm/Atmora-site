/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Shot, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "tumblesky-vs-wonderfall", group: "Compare", short: "Tumblesky vs. Wonderfall", title: "Tumblesky vs. Wonderfall: dress it up or play with it?", image: "og-snow.jpg", date: "2026-12-26", updated: "2026-12-26",
    description: "Wonderfall is $3.99 with local weather, your own images and a lot to decorate. Tumblesky costs $15 and adds stars, northern lights and fireworks. How they differ.",
    body: <>
      <p><strong>Choose Wonderfall if you like decorating: trees, snowmen with sweaters, lights in your own colors, even your own pictures falling from the sky. Choose Tumblesky if you want night skies and fireworks as well as snow.</strong> Wonderfall costs $3.99 and you can get it today. Tumblesky will cost $15 and isn’t out yet.</p>
      <p className="aside">We make Tumblesky, so keep that in mind. What we say about Wonderfall comes from <Out to="https://getwonderfall.com/">its site</Out>, <Out to="https://apps.apple.com/us/app/id6755106853">its App Store page</Out> and its release notes, read on {CHECKED}. We haven’t run the two side by side.</p>
      <h2>Where Wonderfall is today</h2>
      <p>Wonderfall used to be called SnowMyScreen. It’s made by Andrii Sereda and sold in the Mac App Store. Version 1.6.3 arrived on 16 December 2026, the latest of several updates since November. It needs macOS 14.6 or later.</p>
      <h2>The main differences</h2>
      <Table head={["", "Tumblesky", "Wonderfall"]} rows={[["Price", "$15 for 1 Mac, once", "$3.99, once"], ["Get it", "Coming soon", "Mac App Store"], ["What falls", "Snow, blizzard, blossom, rain, leaves", "Snow, rain, leaves, petals, up to 10 of your own images"], ["What glows", "Fireflies, shooting stars, northern lights, fireworks", "Fireflies"], ["Lights", "Along window tops", "Menu bar, Dock or both"], ["Clearing up", "Your pointer, a shaken window or a snowplough", "Shovel, broom, squeegee and cleaning vehicles"], ["Your local weather", "No", "Yes, if you turn it on"], ["macOS", "14 or later", "14.6 or later"]]} />
      <h2>Wonderfall is a box of decorations</h2>
      <p>You can place several Christmas trees and give each its own style, topper and ornaments. Snowmen get hats, faces, sweaters and mittens, and one can hold a cocoa. Right-click a tree or snowman to change it where it stands, or drop it on top of a window and it rides along. There are penguins and turtle doves, too. The <Out to="https://getwonderfall.com/blog/wonderfall-1-6-2-decorate-in-place/">1.6.2</Out> and <Out to="https://getwonderfall.com/blog/wonderfall-1-6-3-cursor-effects/">1.6.3</Out> notes show how it works.</p>
      <p>Tumblesky has trees to decorate as well, but no more than three at a time, and its snowmen have a much smaller wardrobe.</p>
      <h2>Tumblesky is more about cause and effect</h2>
      <p>Shake a window and the snow flies off it. Roll a ball along the drift and it grows. Pull back the slingshot and let go. The fox and the snowplough turn up when you send for them. You can throw snowballs in Wonderfall too, so the slingshot is an extra toy rather than a whole new idea.</p>
      <Shot src="slingshot.webp" alt="A slingshot standing on top of a snowy window on a Mac desktop" w={960} h={636}>Tumblesky’s slingshot on a window. This is a staged desktop drawn by the app.</Shot>
      <h2>After Christmas</h2>
      <p>Both have something for spring, summer and autumn. Wonderfall can also choose for you: with location turned on, it matches the weather outside and uses a seasonal effect on clear days. Tumblesky never looks at your location, so you pick the weather yourself.</p>
      <p>What Tumblesky adds is the night sky. <Link href="/weather/shooting-stars">Shooting stars</Link> and <Link href="/weather/northern-lights">northern lights</Link> suit any month, and <Link href="/weather/fireworks">fireworks</Link> can run by themselves or open where you click, once you turn clicking on. We didn’t find any of the three on Wonderfall’s pages.</p>
      <h2>Choose Wonderfall if</h2>
      <ul><li>You want to spend less than $5.</li><li>You want the desktop to match the weather outside.</li><li>You’d enjoy adding your own artwork. It takes common image formats and SVG.</li><li>You want lights around the menu bar or Dock. Tumblesky doesn’t do that.</li><li>You prefer App Store updates and billing.</li></ul>
      <h2>Choose Tumblesky if</h2>
      <ul><li>Northern lights, shooting stars or fireworks are what you’re after.</li><li>You’d like <Link href="/weather/blizzard">a proper blizzard</Link> with fog behind your windows.</li><li>You want wallpapers included, and don’t mind waiting for the app.</li></ul>
      <h2>Trying one after the other</h2>
      <p>Quit the first app before you open the second, or both will draw on the same screen. Check its login setting too, so it doesn’t come back after a restart.</p>
      <h2>Our verdict</h2>
      <p>For a Christmas desktop you can dress up, Wonderfall gives you a lot for $3.99. Unless the night skies matter to you, we’d start there.</p>
    </>, faq: [
      { q: "Is Wonderfall free?", a: "No. It’s $3.99 in the US Mac App Store, paid once. Prices differ by country." },
      { q: "Does either app make rain sounds?", a: "No. Wonderfall’s site says its rain is visual only, and Tumblesky has no sound." },
      { q: "Does Wonderfall need my location?", a: "Only if you turn on local weather matching. Its other themes and lights work without it." },
      { q: "Is Wonderfall the same app as SnowMyScreen?", a: "Yes. SnowMyScreen was its earlier name." }
    ], related: ["tumblesky-vs-weatherling", "christmas-mac-desktop", "best-snow-apps-for-mac"] };
export default guide;
