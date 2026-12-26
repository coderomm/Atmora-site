/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Shot, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "tumblesky-vs-weatherling", group: "Compare", short: "Tumblesky vs. Weatherling", title: "Tumblesky vs. Weatherling: calm weather or a toy box?", image: "og-rain.jpg", date: "2026-12-26", updated: "2026-12-26",
    description: "Weatherling costs $1.99 and runs rain, snow and grass around your windows, with sound. Tumblesky has nine weathers to play with. How to choose between them.",
    body: <>
      <p><strong>Choose Weatherling if you love rain, want sound, or want your desktop to match the sky outside. It costs $1.99.</strong> Choose Tumblesky if you want blossom, fireflies, northern lights and fireworks, and snow you can build with. Weatherling is on the Mac App Store now. Tumblesky isn’t out yet.</p>
      <p className="aside">We’re the makers of Tumblesky. Weatherling’s details are from <Out to="https://www.weatherling.app/">its site</Out> and <Out to="https://apps.apple.com/us/app/id6813641198">its App Store page</Out>, checked on {CHECKED}. This is a comparison of what they offer, not a test of the two together.</p>
      <h2>Weatherling as it is now</h2>
      <p>Matt Senter makes it. Version 1.9 came out on 10 December 2026 and needs macOS 14 or later. It’s $1.99 once, with no in-app purchases. It runs in Apple’s sandbox and never asks for Accessibility or Screen Recording.</p>
      <h2>Side by side</h2>
      <Table head={["", "Tumblesky", "Weatherling"]} rows={[["Available", "Coming soon", "Now, on the Mac App Store"], ["Price", "$15 for 1 Mac, once", "$1.99, once"], ["Weather", "Snow, blizzard, blossom, rain, fireflies, leaves, shooting stars, northern lights, fireworks", "Rain, snow, fog, leaves, sunlight, wind, thunder, growing grass"], ["Mixing", "One weather at a time", "Several at once, each with a slider"], ["Local weather", "No", "Yes, or the exact opposite"], ["Sound", "No", "Rain, thunder and more, off until you ask"], ["Lights", "Along window tops", "All around each window, and you can flick them"], ["To play with", "Snowballs, snowmen, slingshot, trees, fireworks", "Collecting small visitors called Lings, pushing snow and leaves"], ["Extra permissions", "None", "None. Location is optional"]]} />
      <h2>What happens when a drop hits a window</h2>
      <p>This is where Weatherling shines. By its own description, rain runs along the title bar, pools in the corner and drips down the side. Turn it up and the edges spill over like small waterfalls. Drops can fall in front of one window and behind another.</p>
      <p>Rain in Tumblesky is simpler. Drops splash on window tops and the Dock, mist hangs behind, and lightning flashes far off. It looks like rain. It doesn’t trickle down your windows.</p>
      <Shot src="year-rain.webp" w={1440} h={786} alt="Rain over a wet street with a red tram on a Mac desktop, drawn by Tumblesky">Rain in Tumblesky, recorded at its heaviest setting.</Shot>
      <h2>Weather as company, weather as play</h2>
      <p>Weatherling is built to be forgotten about. You mix a scene, save it, and let it run while you work. Its site says most people leave it turned down to a quiet backdrop. Little creatures wander through, and catching them is optional.</p>
      <p>Tumblesky wants you to stop and poke it. Shake a window, scatter the <Link href="/weather/autumn-leaves">leaves</Link>, stack a snowman, or set off a <Link href="/weather/fireworks">firework</Link>. It can sit quietly too, but that isn’t what makes it different.</p>
      <h2>Matching the weather outside</h2>
      <p>Turn on Sync with Your Weather and Weatherling follows the rain, snow, fog, sun and wind where you are. You can type a city instead of sharing your location. The clever part is Invert, which gives you sunshine on a gray day. Tumblesky has no link to real weather.</p>
      <h2>What each one costs your Mac</h2>
      <p>Weatherling publishes a measurement: version 1.3 averaged about 3 to 4 percent of one processor core at default settings. It also says newer versions haven’t been measured again, which is refreshingly honest. We haven’t published numbers for Tumblesky, so we can’t claim to beat that. It draws on the graphics chip, drops to 30 frames a second on battery, and pauses for full-screen apps.</p>
      <h2>Our verdict</h2>
      <p>At $1.99, Weatherling is an easy yes for anyone who works better with rain. You could buy it today and still look at Tumblesky later. They overlap on snow, rain and leaves, and not much beyond that. If rain is the whole reason you’re here, see our guide to <Link href="/guides/rain-on-mac-desktop">rain on a Mac desktop</Link>.</p>
    </>,
    faq: [
      { q: "Is Weatherling a one-time purchase?", a: "Yes. It’s $1.99 on the US Mac App Store, with no subscription and no in-app purchases." },
      { q: "Does Weatherling have rain sounds?", a: "Yes. The rain sound is off until you turn it on, and thunder has its own volume. Tumblesky has no sound." },
      { q: "Does Weatherling have cherry blossom or fireflies?", a: "Its site lists rain, snow, fog, leaves, sunlight, wind, thunder and grass. Blossom and fireflies aren’t on that list. Tumblesky has both." },
      { q: "Can I set snow on a sunny day?", a: "Yes, in both. Weatherling only follows your local weather if you switch that on. In Tumblesky you always choose." },
      { q: "Does either app need Accessibility or Screen Recording?", a: "No. Neither one asks for them." },
    ],
    related: ["weatherling-alternatives", "rain-on-mac-desktop", "best-snow-apps-for-mac"] };
export default guide;
