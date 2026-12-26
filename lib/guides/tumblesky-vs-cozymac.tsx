/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Shot, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "tumblesky-vs-cozymac", group: "Compare", short: "Tumblesky vs. CozyMac", title: "Tumblesky vs. CozyMac: your city’s weather or your own", image: "og-northern-lights.jpg", date: "2026-12-26", updated: "2026-12-26",
    description: "CozyMac follows your city’s weather and lights a fireplace by the Dock. Tumblesky lets you pick from nine weathers. Price, features and who each one suits.",
    body: <>
      <p><strong>Choose CozyMac if you want your desktop to follow the real weather in your city, with a crackling fire by the Dock. Choose Tumblesky if you’d rather pick the sky yourself, including northern lights and fireworks.</strong> You can buy CozyMac today. Ours is still coming.</p>
      <p className="aside">A note on who’s talking: we make Tumblesky. Everything about CozyMac is from <Out to="https://cozymac.app/">its own site</Out>, read on {CHECKED}. We haven’t used the two next to each other.</p>
      <h2>CozyMac in short</h2>
      <p>CozyMac costs $9.99 once for one computer, Mac or PC. On a Mac it needs macOS 14 or later, on Apple silicon or Intel, and it’s signed and notarized. Its site doesn’t mention a trial or a refund window, and it doesn’t say who makes it.</p>
      <h2>Side by side</h2>
      <Table head={["", "Tumblesky", "CozyMac"]} rows={[["Available", "Coming soon", "Now"], ["Price", "$15 for 1 Mac, once", "$9.99 for 1 computer, once"], ["Weather", "Nine kinds, chosen by you", "Ten scenes, chosen by you or your city"], ["Unusual skies", "Northern lights, fireworks, blizzard", "Storm, mist, cloud, clear"], ["Snow toys", "Snowballs, snowmen, slingshot, snowplough", "Snowballs, snowmen, snowplough, snow globe"], ["Winter extras", "Fox, Santa, trees to decorate", "Fireplace, frozen screen, Santa, a tree, festive folders"], ["Lights on windows", "Fairy lights", "Fairy lights that can flash to music"], ["Sound", "No", "Fireplace crackle"], ["Windows PC", "No", "Yes, with fewer features"]]} />
      <h2>Weather that follows you, or doesn’t</h2>
      <p>Pick a city in CozyMac and the desktop changes with the forecast. A dial previews the next 24 hours. For that it sends rounded coordinates to the Norwegian weather service, and to the US one where it applies.</p>
      <p>It’s a lovely idea, and it has a catch that’s nobody’s fault: if your city is gray for a week, so is your desktop. You can switch to a scene you like instead. Tumblesky starts from that end. It has no local weather, so it never needs your location, and it snows in July if you say so.</p>
      <h2>Two kinds of toy box</h2>
      <p>CozyMac’s best tricks are set pieces from the menu. Bury the whole desktop in snow, then watch a plough dig it out. Freeze the screen and scrape it clear like a windshield. Light the fire and the snow on your windows slowly melts. It will even dress up your desktop folders.</p>
      <p>Tumblesky’s play is more hands-on. You roll the snowball, choose where the snowman stands and aim the slingshot. Both apps let you shake snow off a window.</p>
      <Shot src="shake.webp" w={1280} h={682} alt="Snow flying off a window as it is shaken in Tumblesky">Shaking a window clear in Tumblesky.</Shot>
      <h2>About those northern lights</h2>
      <p>CozyMac’s wallpaper list includes one called Aurora on the Lake. That’s a picture. Its ten weather scenes don’t list northern lights. In Tumblesky, <Link href="/weather/northern-lights">Aurora</Link> is one of the nine weathers. The curtains ripple behind your windows and flare up about every thirty seconds.</p>
      <h2>If you have a PC</h2>
      <p>Read CozyMac’s small print first. On Windows you get the piling snow, wallpapers, tree, plough and snowmen. Santa, the fireplace and the weather scenes are for Macs only for now. One purchase covers one computer, so a Mac and a PC need two.</p>
      <h2>Which one, then?</h2>
      <ul><li><b>Working near a window and want the same sky on screen:</b> CozyMac.</li><li><b>Want a fire with sound:</b> CozyMac.</li><li><b>Want northern lights or fireworks that move:</b> Tumblesky.</li><li><b>Like building and aiming things:</b> Tumblesky.</li><li><b>Want it tonight, for less:</b> CozyMac.</li></ul>
      <p>For this Christmas, CozyMac is the one you can actually have. If neither fits, we list a few others in <Link href="/guides/cozymac-alternatives">CozyMac alternatives</Link>.</p>
    </>,
    faq: [
      { q: "How much does CozyMac cost?", a: "$9.99 once for one computer, Mac or PC. There’s no subscription and no account." },
      { q: "Does CozyMac need my location?", a: "Only for local weather, and you can choose a city instead of sharing where you are. It sends rounded coordinates to its weather services." },
      { q: "Can Tumblesky follow my local weather?", a: "No. You choose the weather from the menu bar." },
      { q: "Is CozyMac the same on Windows?", a: "No. Its site says Santa, the fireplace, the other toys and the weather scenes are only on the Mac for now." },
      { q: "Does CozyMac have northern lights?", a: "It has a wallpaper of them. They aren’t in its list of ten moving weather scenes." },
    ],
    related: ["cozymac-alternatives", "cozy-mac-desktop", "tumblesky-vs-koiart"] };
export default guide;
