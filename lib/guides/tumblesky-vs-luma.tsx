/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Shot, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "tumblesky-vs-luma", group: "Compare", short: "Tumblesky vs. Luma", title: "Tumblesky vs. Luma: Desktop Snow & Effects", image: "og-northern-lights.jpg", date: "2026-12-26", updated: "2026-12-26",
    description: "Luma gives you eight desktop effects free, plus a bunny that types along with you for $3.99. Tumblesky costs $15. Which effects you’d miss with either one.",
    body: <>
      <p><strong>Start with Luma if you want something gentle and free.</strong> All eight of its effects cost nothing, and paying $3.99 adds a bunny and some small games. Tumblesky costs $15 and isn’t out yet. It’s worth waiting for only if you want northern lights, fireworks, a blizzard or more to do with the snow.</p>
      <p className="aside">We’re the people behind Tumblesky. Everything about Luma is from <Out to="https://apps.apple.com/us/app/id6841055028">its App Store page</Out> on {CHECKED}, and we haven’t compared the two on one Mac. This is Luma: Desktop Snow & Effects by Pavlo Cherniienko, not the events site with the same name.</p>
      <h2>Which effects are in which app</h2>
      <Table head={["Effect", "Tumblesky", "Luma"]} rows={[["Snow, rain, blossom, leaves", "Yes", "Yes, free"], ["Fireflies and shooting stars", "Yes", "Yes, free"], ["Fog", "Only as part of the blizzard", "Yes, free"], ["Dandelion seeds", "No", "Yes, free"], ["Blizzard", "Yes", "Not listed"], ["Northern lights", "Yes", "Not listed"], ["Fireworks", "Yes", "Not listed"]]} />
      <p>So six effects are in both apps. If those are the ones you’d use, Luma gives them to you for nothing.</p>
      <h2>Price and what it needs</h2>
      <p>Both need macOS 14 or later. Luma’s version 1.16.44 came out on 22 December 2026. Its bunny and activities are free for three days. The trial then ends without a charge, and one $3.99 payment unlocks them for good. Tumblesky is $15 for one Mac, paid once, and we haven’t announced a trial.</p>
      <h2>The bunny, and other small things to do</h2>
      <p>Luma’s bunny sits on your desktop and taps at a typewriter while you type. Leave it alone and it might read or fall asleep. You can also steer a butterfly through the blossom, launch a paper boat in a puddle, or hold the pointer still until the fireflies form a heart.</p>
      <p>If you know Tumblesky’s <Link href="/weather/fireflies">fireflies</Link>, that last one will sound familiar. Ours gather around a still pointer too, then begin to flash together.</p>
      <h2>Wallpapers that change through the day</h2>
      <p>Each Luma landscape has eight versions, from dawn to night, and the app can switch them with your local time. Tumblesky comes with wallpapers as well, but they stay as they are. If a changing background is what you want, macOS may already do enough: see <Link href="/guides/change-mac-wallpaper-automatically">how to change your wallpaper automatically</Link>.</p>
      <h2>What Tumblesky adds</h2>
      <p>The <Link href="/weather/northern-lights">northern lights</Link> ripple behind your windows and flare up about every thirty seconds. <Link href="/weather/fireworks">Fireworks</Link> can put on their own show, with a longer one at midnight on New Year’s Day. In the <Link href="/weather/blizzard">blizzard</Link>, thick snow blows sideways while fog stays off your work.</p>
      <Shot src="year-aurora.webp" alt="Green northern lights above a lake and a red cabin, behind two windows on a Mac desktop" w={1440} h={786}>Tumblesky’s northern lights on a staged desktop.</Shot>
      <p>Snow play goes further, too. Both apps let you stack three snowballs into a snowman. Tumblesky also has a slingshot, a snowplough, trees to decorate, a fox and a December visit from Santa.</p>
      <h2>Privacy</h2>
      <p>Luma’s App Store label lists purchase history, a device ID and app usage as data that may be linked to you. Its release notes also mention that usage analytics can be turned off. Tumblesky has no tracking or analytics; it contacts the internet to check your license and look for updates.</p>
      <h2>Our verdict</h2>
      <p>Install Luma first. It’s free, and six of our nine weathers have a match there. Come back to Tumblesky if you find yourself wanting a bigger storm, a brighter sky or a slingshot.</p>
    </>, faq: [
      { q: "Is Luma free?", a: "All eight effects and their wallpapers are free. The bunny and interactive activities cost $3.99 once, after a free three-day trial." },
      { q: "Does Luma’s trial charge you automatically?", a: "No. Its App Store page says the trial ends without a charge." },
      { q: "Does snow pile up on windows in both apps?", a: "Yes. Luma’s page says snow settles on the edges of your windows. In Tumblesky it settles on window tops, the Dock and the bottom of the screen." },
      { q: "Which one has northern lights?", a: "Tumblesky. They aren’t among the eight effects Luma lists." }
    ], related: ["free-snow-and-weather-apps-for-mac", "desktop-pets-for-mac", "tumblesky-vs-brezy"] };
export default guide;
