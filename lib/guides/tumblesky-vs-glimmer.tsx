/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Shot, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "tumblesky-vs-glimmer", group: "Compare", short: "Tumblesky vs. Glimmer", title: "Tumblesky vs. Glimmer: two very similar Mac apps", image: "og-fireworks.jpg", date: "2026-12-26", updated: "2026-12-26",
    description: "Tumblesky and Glimmer share six effects and a lot of ideas. What really differs: price, refunds, macOS version, the first launch and three extra weathers.",
    body: <>
      <p><strong>These two are close relatives.</strong> Both live in the menu bar, pile snow on your windows, and let you throw it off with a flick. Glimmer costs $10, gives you 14 days to ask for a refund, and is available now. Tumblesky will cost $15 and has three weathers Glimmer doesn’t: a blizzard, northern lights and fireworks.</p>
      <p className="aside">A note on fairness: Tumblesky is ours. For Glimmer we used <Out to="https://getglimmer.dev/">its site</Out>, <Out to="https://getglimmer.dev/refund.html">its refund policy</Out> and <Out to="https://getglimmer.dev/privacy.html">its privacy policy</Out>, all read on {CHECKED}. We haven’t done a side-by-side test.</p>
      <h2>What they share</h2>
      <p>Snow, rain, cherry blossom, autumn leaves, fireflies and shooting stars. Snow gathers on windows, the Dock and the bottom of the screen in both. Make a window narrower and the extra spills off the edge. Your pointer sweeps the snow aside. You can roll snowballs, stack three into a snowman, and send a plow along the bottom. Both include wallpapers, and neither needs special permissions.</p>
      <p>With that much in common, the choice comes down to a short list.</p>
      <h2>What’s different</h2>
      <Table head={["", "Tumblesky", "Glimmer"]} rows={[["Available", "Coming soon", "Now"], ["Price", "$15 for 1 Mac, once", "$10, once"], ["Refund", "Sales are final, except for faults", "Within 14 days"], ["macOS", "14 or later", "13 or later"], ["Extra weathers", "Blizzard, northern lights, fireworks", "None"], ["Extra snow toys", "Slingshot, trees, fox, Santa", "Gnomes with a cart"], ["Frame rate", "Set for you; 30 on battery", "You choose 24, 30 or 60"], ["Your own wallpaper", "Yes, one that you keep", "Yes, a different one for each effect"]]} />
      <h2>Control over speed</h2>
      <p>Glimmer lets you set the frame rate, the intensity and a limit on the number of particles. Its site gives about 10% of the processor at 24 frames a second. That’s useful if you like to tune things or have an older Mac.</p>
      <p>Tumblesky makes those choices for you. It drops to 30 frames a second on battery or in Low Power Mode, and pauses for full-screen apps. We haven’t published processor figures, so we can’t tell you which is lighter.</p>
      <h2>The three extra weathers</h2>
      <p><Link href="/weather/blizzard">Blizzard</Link> is thick snow in gusts, with fog that stays behind your windows. <Link href="/weather/northern-lights">Northern lights</Link> ripple over the wallpaper, with light snow in front if you like. <Link href="/weather/fireworks">Fireworks</Link> run on their own, or open where you click after you switch that on.</p>
      <Shot src="year-fireworks.webp" alt="Fireworks over a harbor town at dusk, with two windows on a Mac desktop" w={1440} h={786}>Tumblesky’s fireworks on a staged desktop, with the amount turned up to its maximum.</Shot>
      <p>If none of those appeal, there’s little reason to pay the extra $5.</p>
      <h2>Installing Glimmer</h2>
      <p>Glimmer comes from its own site, not the App Store. Its instructions say macOS won’t be able to verify it the first time. You open System Settings, go to Privacy & Security, click Open Anyway and enter your password. You do this once. It’s worth knowing before you buy, especially on a work Mac where you may not be allowed to.</p>
      <h2>Choose Glimmer if</h2>
      <ul><li>The six shared effects are all you need.</li><li>You’re on macOS 13.</li><li>You want to set the frame rate yourself.</li><li>You want a refund window.</li></ul>
      <h2>Choose Tumblesky if</h2>
      <ul><li>You want the aurora, fireworks or a real storm.</li><li>You’d use the slingshot, the trees and the fox.</li><li>You’re in no hurry.</li></ul>
      <h2>Our verdict</h2>
      <p>Glimmer covers most of the same ground for less, and you can have it today. Pick Tumblesky for the three extra weathers, not because the snow is a different idea.</p>
    </>, faq: [
      { q: "How much is Glimmer?", a: "$10, paid once. It includes all six effects and future updates to that version." },
      { q: "Does Glimmer need Accessibility access?", a: "No. It’s optional, and only makes the snow line up more exactly with the edge of the Dock." },
      { q: "Is Glimmer on the App Store?", a: "No. You download it from its own site and allow it in Privacy & Security the first time." },
      { q: "Can I get a refund?", a: "Glimmer’s policy allows a full refund within 14 days of purchase. Tumblesky’s sales are final once your key is delivered, except for a double charge, a missing key or a clear mistake on our side." },
      { q: "Is there a Windows version of either?", a: "Glimmer’s site says one is coming soon. Tumblesky is only for the Mac." }
    ], related: ["tumblesky-vs-deskora", "tumblesky-vs-koiart", "best-snow-apps-for-mac"] };
export default guide;
