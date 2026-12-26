/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Shot, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "festivitas-alternatives", group: "Alternatives", short: "Festivitas alternatives", title: "Festivitas alternatives: 7 Mac apps for lights and snow", image: "og-snow.jpg", date: "2026-12-26", updated: "2026-12-26",
    description: "Free Christmas lights, lights around every window, no Accessibility permission, or a desktop that lasts past January. Seven alternatives to Festivitas for Mac.",
    body: <>
      <p><strong>For free Christmas lights on a Mac, try Snowy! or Griswold. For lights on the Dock from the Mac App Store, try Festive Lights & Desktop Pets. For lights around each window, try Weatherling.</strong> If what you really want is a desktop that lasts past January, that’s a different kind of app, and we cover it at the end.</p>
      <p className="aside">One of the apps below, Tumblesky, is ours. It isn’t out yet, so we’ve put it last. Prices and features come from each app’s own page or US App Store listing, checked on {CHECKED}. We haven’t installed them side by side.</p>
      <h2>Pick by what’s bothering you</h2>
      <Table head={["You want", "Try", "Price", "Main limit"]} rows={[["Lights for nothing", "Snowy!", "Free", "Needs macOS 15.6"], ["Free, with no permissions", "Griswold", "Free", "Lights at the screen edges, not the Dock"], ["Dock lights from the App Store", "Festive Lights & Desktop Pets", "Free, Premium $4.99", "Free version has the current season only"], ["Lights around windows", "Weatherling", "$1.99", "Not on the Dock or menu bar"], ["Lights and serious snow play", "Polar Vortex", "$0.99", "Winter only"], ["Lights, plus other seasons", "Wonderfall", "$3.99", "No sound"], ["Weather all year, to play with", "Tumblesky", "$15", "Not out yet"]]} />
      <h2>When to stay with Festivitas</h2>
      <p>Don’t switch for the lights themselves. <Out to="https://festivitas.app/">Festivitas</Out> lets you design your own bulbs from a picture, hang them on the Dock and menu bar, and automate the lot with Shortcuts. You choose the price, from €4.</p>
      <p>There are two common reasons to look elsewhere. One is the macOS permission it needs for Dock lights and for snow on windows. The other is simply wanting something free.</p>
      <p>On the first, try this before you leave: refuse the permission. <Out to="https://simonbs.gumroad.com/l/festivitas">Its store page</Out> says menu bar lights, falling snow and pointer effects all work without it.</p>
      <h2>1. Snowy!: free lights with a sense of history</h2>
      <p><Out to="https://pingie.com/snowy/">Snowy!</Out> strings nine kinds of bulb along the top of your screen or right around it, in nine patterns and ten color sets. It also revives the 13 Christmas sets from the ’90s Mac holiday lights, complete with carolers. Snow piles up on windows and the Dock.</p>
      <p>There are no ads and nothing to buy inside. The catch is macOS: it needs Sequoia 15.6 or later. We compare it with our own app in <Link href="/guides/tumblesky-vs-snowy">Tumblesky vs. Snowy!</Link>.</p>
      <h2>2. Griswold: free, open source and a bit silly</h2>
      <p><Out to="https://chonkbase.net/griswold/">Griswold</Out> hangs lights on whichever screen edges you pick, with five bulb styles and eleven color sets. Snow settles on windows and falls off when you drag one. Then there are the surprises: a squirrel that leaps between windows, a runaway sled, and a moment when the lights blow a fuse.</p>
      <p>It needs macOS 13 and says it asks for no permissions at all. The code is public under the MIT license. It doesn’t mention lights on the Dock.</p>
      <h2>3. Festive Lights & Desktop Pets: closest to the original idea</h2>
      <p>If you want lights under the menu bar and along the Dock, <Out to="https://apps.apple.com/us/app/id6756236292">Festive Lights & Desktop Pets</Out> is the nearest match. It’s on the Mac App Store and needs macOS 13. Themes change through the year, from Christmas and New Year to Valentine’s Day, Easter and Halloween.</p>
      <p>The current season’s theme is free, Dock lights included. Snow, all the bulb shapes, the pets and Shortcuts are part of Premium, which is $4.99 once.</p>
      <h2>4. Weatherling: lights that hang on your windows</h2>
      <p>Version 1.9 of <Out to="https://www.weatherling.app/">Weatherling</Out> strings lights right around each window, sides included. You can flick the bulbs, and rain or snow sets them swinging. It’s $1.99 on macOS 14 or later and never asks for Accessibility.</p>
      <p>Lights are a side dish here. The meal is weather: rain, snow, fog, leaves, even growing grass. Read <Link href="/guides/tumblesky-vs-weatherling">how it compares with ours</Link>.</p>
      <h2>5. Polar Vortex: for people who want to mess about</h2>
      <p><Out to="https://apps.apple.com/us/app/id6832165876">Polar Vortex</Out> costs $0.99. It hangs lights under the top of every window and, if you like, along the top of the screen. The real fun is the snow. You can shovel it, plow it, or ski down it from window to window with the arrow keys.</p>
      <p>The lights and Santa are off until you turn them on. It’s a winter app, and needs macOS 14.</p>
      <h2>6. Wonderfall: lights now, petals later</h2>
      <p><Out to="https://getwonderfall.com/">Wonderfall</Out> keeps its lights separate from its weather, so you can have a garland with no snow at all. Its App Store page says they can go on the menu bar, the Dock or both. After the holidays it has rain, leaves, petals and fireflies.</p>
      <p>You can also drop in up to ten pictures of your own and let those fall. It’s $3.99 once and needs macOS 14.6.</p>
      <h2>7. Tumblesky: if the snow was the part you liked</h2>
      <p>Be clear about what this isn’t. Tumblesky has fairy lights along the tops of your windows and nothing on the Dock or menu bar. As a lights app, Festivitas beats it easily.</p>
      <p>What it has is nine weathers and things to do with them: <Link href="/weather/snow">snow</Link> you can roll into snowmen, <Link href="/weather/cherry-blossom">petals</Link> to scatter, <Link href="/weather/fireworks">fireworks</Link> at New Year. It’ll cost $15 once for one Mac, and needs macOS 14 and no extra permissions. It isn’t on sale yet.</p>
      <Shot src="lights.webp" w={960} h={802} alt="Fairy lights strung along the top of a window with snow in Tumblesky">Tumblesky’s lights run along window tops only.</Shot>
      <h2>How we chose</h2>
      <p>We looked for apps that put lights or snow on a working Mac desktop, have a clear price, and have been updated this season. We left out apps we couldn’t find an official page for, and near-copies with nothing particular to recommend them. New ones appear every week in December, so this can’t be every app.</p>
      <h2>Before you switch</h2>
      <ul><li>Quit Festivitas from the menu bar first. Two apps drawing snow at once looks a mess.</li><li>If you’ve made your own bulbs, export the designs before you remove it.</li><li>Turn off its login setting, and take away its permission in System Settings › Privacy & Security.</li><li>Keep the Gumroad receipt. It has the link to download the app again next year.</li></ul>
    </>,
    faq: [
      { q: "Is there a free alternative to Festivitas?", a: "Yes. Snowy! and Griswold are both free and put lights and snow on your screen. Festive Lights & Desktop Pets has a free seasonal theme that includes Dock lights." },
      { q: "Which app puts Christmas lights on the Dock?", a: "Festivitas and Festive Lights & Desktop Pets both do. Wonderfall’s App Store page also says its lights can go on the Dock." },
      { q: "Can I have lights without the Accessibility permission?", a: "Yes. Festivitas can show its menu bar lights without it. Griswold and Weatherling say they never ask for it." },
      { q: "Is there anything like Festivitas for the rest of the year?", a: "For holidays, Festive Lights & Desktop Pets changes its theme with the season. For weather, look at Wonderfall now, or Tumblesky when it’s out." },
    ],
    related: ["tumblesky-vs-festivitas", "christmas-mac-desktop", "free-snow-and-weather-apps-for-mac"] };
export default guide;
