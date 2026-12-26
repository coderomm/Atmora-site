/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Shot, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "tumblesky-vs-koiart", group: "Compare", short: "Tumblesky vs. KoiArt", title: "Tumblesky vs. KoiArt: two very similar Mac apps", image: "og-shooting-stars.jpg", date: "2026-12-26", updated: "2026-12-26",
    description: "KoiArt and Tumblesky share six kinds of weather, snowmen and a slingshot. Here’s what really differs: friends, price, Windows, northern lights and fireworks.",
    body: <>
      <p><strong>Choose KoiArt if you want to play with friends, use a PC as well, or pay less. Choose Tumblesky if you want blizzards, northern lights and fireworks too.</strong> KoiArt is out now. Tumblesky isn’t yet.</p>
      <p className="aside">Tumblesky is ours, and KoiArt is the app closest to it, so read this with that in mind. KoiArt’s details come from <Out to="https://koiart.app/">its site</Out> and <Out to="https://koiart.app/blog/is-koiart-safe">its safety page</Out>, checked on {CHECKED}. We compared what each one offers. We didn’t run them against each other.</p>
      <h2>What they share</h2>
      <p>A lot. Both live in the menu bar and draw weather over your desktop while clicks go to your apps. Both have snow, rain, leaves, cherry blossom, fireflies and shooting stars. In both, snow settles on windows, meteors burst when they hit one, and fireflies come to a still pointer.</p>
      <p>Both let you roll snowmen, fire a slingshot, decorate trees and wait for Santa. So the choice comes down to the edges.</p>
      <h2>Where they differ</h2>
      <Table head={["", "Tumblesky", "KoiArt"]} rows={[["Available", "Coming soon", "Now"], ["Weathers", "Nine", "Six"], ["Only in this one of the two", "Blizzard, northern lights, fireworks, a wandering fox", "Gifts and notes to friends, an online snow battle, a Christmas screen saver"], ["Local weather", "No", "Yes, with Match my weather"], ["Snow on the Dock", "No permission needed", "Needs Accessibility"], ["Windows PC", "No", "Windows 10 and 11"], ["macOS", "14 or later", "14 or later"], ["1 computer", "$15, once", "$9, once"], ["5 computers", "$36, once", "$15, once"]]} />
      <h2>Friends are KoiArt’s big idea</h2>
      <p>Build a snowman in KoiArt and a small train can carry it to a friend’s desktop. You can send a note the same way, or throw snowballs onto their screen. There’s also a snow battle called Age of Christmas, played against a friend, a stranger or the computer.</p>
      <p>Tumblesky has nothing like that. It’s a quiet toy for one person. If you want something to share with a group of friends, this settles it.</p>
      <h2>Three weathers KoiArt doesn’t list</h2>
      <p>Tumblesky adds a <Link href="/weather/blizzard">blizzard</Link> with gusts and fog behind your windows, <Link href="/weather/northern-lights">northern lights</Link> that ripple across the wallpaper, and <Link href="/weather/fireworks">fireworks</Link> you can set off. Clicking the desktop to launch one is a setting you turn on.</p>
      <Shot src="year-aurora.webp" w={1440} h={786} alt="Green northern lights above a red cabin on a Mac desktop, drawn by Tumblesky">Aurora in Tumblesky. The lights stay behind your windows.</Shot>
      <h2>Following the sky outside</h2>
      <p>With Match my weather on, KoiArt looks up your local weather every hour. It says it uses an area about 25 km wide rather than your exact spot. Tumblesky can’t do this. You pick the weather yourself.</p>
      <h2>Price, tours and refunds</h2>
      <p>KoiArt costs $9 for one computer or $15 for five, and Macs and PCs can share a key. Tumblesky is $15 for one Mac. For a household, that’s a wide gap in KoiArt’s favor.</p>
      <p>KoiArt also shows a short tour of its effects on your own screen before you pay. We haven’t announced a trial.</p>
      <p>Neither app gives refunds for a change of mind. KoiArt refunds you if it doesn’t work on your Mac, you say so within three days and they can’t fix it. Ours covers faults on our side, such as a key that never arrives. See <Link href="/terms#refunds">our refund policy</Link>.</p>
      <h2>Privacy</h2>
      <p>The two work alike here: each knows where your windows are, not what’s in them. KoiArt says it also records which effects are used, and crash reports, without tying them to your name or email. Tumblesky has no analytics. KoiArt’s Accessibility request is optional, and only matters for snow on the Dock and widgets.</p>
      <h2>Moving from one to the other</h2>
      <p>Don’t run both at once, since each would drop its own snow on the same windows. In KoiArt, open Settings and remove the key from that Mac first, so you can use it elsewhere. Then quit it from the menu bar.</p>
      <h2>Our verdict</h2>
      <p>If you’re choosing today, KoiArt is the sensible pick. It does most of what we do, it costs less, and it’s real software you can install now. Wait for Tumblesky if the northern lights, fireworks and blizzard are what you’re after, or if you’d rather have a desktop with no social side.</p>
    </>,
    faq: [
      { q: "Is KoiArt free?", a: "No. It costs $9 once for one computer or $15 for five. When you first open it, a short tour shows its effects before you pay." },
      { q: "Does KoiArt have northern lights or fireworks?", a: "Its site lists six kinds of weather: snow, leaves, shooting stars, rain, cherry blossom and fireflies. Northern lights and fireworks aren’t among them." },
      { q: "Can I use one KoiArt key on a Mac and a PC?", a: "Yes, with the $15 key, which covers up to five computers of either kind. Tumblesky is only for Macs." },
      { q: "Can Tumblesky send things to friends’ desktops?", a: "No. KoiArt can send snowmen, trees and notes to a friend who has it too." },
      { q: "Does either app see my screen?", a: "Both say they only know where your windows are, never what’s in them." },
    ],
    related: ["koiart-alternatives", "tumblesky-vs-cozymac", "best-snow-apps-for-mac"] };
export default guide;
