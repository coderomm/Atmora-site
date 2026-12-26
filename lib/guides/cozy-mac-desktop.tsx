/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Shot, Soon, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "cozy-mac-desktop", group: "How to", short: "Make your Mac desktop cozy", title: "How to make your Mac desktop cozy, in any season", image: "og-fireflies.jpg", date: "2026-12-26", updated: "2026-12-26",
  description: "Clear the icons, choose one warm picture, add a widget or two and a quiet sound. A cozy Mac desktop with free, built-in settings, plus ideas for every season.",
  body: <>
    <p><strong>Clear the clutter, choose one picture with a warm light in it, add two or three widgets, and turn on a quiet background sound. All of it is free and built into your Mac.</strong> Movement comes last, and only if you want it.</p>
    <h2>1. Clear the desk</h2>
    <p>Open System Settings and click <b>Desktop &amp; Dock</b>. Under Show Items, turn off <b>On Desktop</b>. Your files are still there, only hidden, and a click on the wallpaper shows them.</p>
    <p>For an even calmer screen, turn on <b>Automatically hide and show the Dock</b> on <Out to="https://support.apple.com/guide/mac-help/mchlp1119/mac">the same page</Out>.</p>
    <h2>2. Choose a picture with a light in it</h2>
    <p>Cozy pictures tend to share one thing: it’s cool or dark outside, and something small is glowing. A window, a lamp, a tram, a tent. Keep the busy part of the picture to one side, so your windows don’t always cover it.</p>
    <p>Your own photos count. A street you know feels warmer than someone else’s mountain.</p>
    <h2>3. Add a few widgets, not all of them</h2>
    <p>Control-click the wallpaper and choose <b>Edit Widgets</b>. A clock, the weather and one photo are enough. If the colors fight with your picture, set <b>Dim widgets on desktop</b> to Always in Desktop &amp; Dock settings, which shows them <Out to="https://support.apple.com/guide/mac-help/mchlp1119/mac">in one color</Out>. Apple has more on <Out to="https://support.apple.com/guide/mac-help/mchl52be5da5/mac">placing widgets</Out>.</p>
    <h2>4. Make it quiet</h2>
    <ul>
      <li><b>Fewer pings:</b> add a <Out to="https://support.apple.com/guide/mac-help/mchl613dc43f/mac">Focus</Out> and choose which people and apps can still reach you.</li>
      <li><b>A softer sound:</b> macOS can play rain, ocean waves and more in the background. Our <Link href="/guides/rain-on-mac-desktop">rain guide</Link> has the steps.</li>
      <li><b>Warmer evenings:</b> turn on Night Shift in Displays settings to move the screen toward warmer colors.</li>
    </ul>
    <h2>One desktop for each season</h2>
    <h3>Spring: blossom</h3>
    <p>Pale pink trees over water, and the notes widget for plans. More ideas are in <Link href="/guides/cherry-blossom-mac-desktop">our cherry blossom guide</Link>.</p>
    <h3>Summer: a late evening</h3>
    <p>A deep blue sky, a garden or a lake, and one lit doorway. Hide the Dock and let the picture have the room.</p>
    <Shot src="year-fireflies.webp" w={1440} h={786} alt="A mossy cottage with lit windows beside a pond at dusk, on a Mac desktop">A summer evening with Fireflies in Tumblesky, on a staged desktop.</Shot>
    <h3>Fall: a village after rain</h3>
    <p>Red and gold trees, wet roads, smoke or mist. This is the season for the rain sound.</p>
    <Shot src="year-autumn.webp" w={1440} h={786} alt="Red farmhouses and a white church among autumn trees, on a Mac desktop">A fall desktop with Leaves in Tumblesky, on a staged desktop.</Shot>
    <h3>Winter: a lit cabin</h3>
    <p>Snow outside, yellow windows inside. If December is the reason you’re here, go straight to <Link href="/guides/christmas-mac-desktop">decorating your Mac for Christmas</Link>.</p>
    <p>macOS can’t swap these for you by season, but <Link href="/guides/change-mac-wallpaper-automatically">a folder for each one</Link> makes it a single click.</p>
    <h2>5. Add movement, if you want it</h2>
    <p>Apple’s aerial wallpapers glide as you unlock the Mac, which is enough for many people. To have something drifting while you work you need an app. Ours is Tumblesky. It draws <Link href="/weather/fireflies">fireflies</Link>, rain, blossom, leaves or snow over the picture you already chose. Turn the amount down low for this: a few fireflies are cozier than a swarm.</p>
    <Soon />
    <p>One thing to know if you hide the Dock: snow and leaves then have no Dock to land on, so they settle on your windows and along the bottom of the screen.</p>
  </>,
  faq: [
    { q: "How do I hide the icons on my Mac desktop?", a: "Open System Settings, click Desktop & Dock, and turn off On Desktop under Show Items. The files stay where they are. Click the wallpaper to see them." },
    { q: "What makes a good cozy wallpaper?", a: "Look for a cool or dark scene with one warm light, such as a window or a lamp, and keep the busy part to one side so windows don’t cover it." },
    { q: "Can I make my Mac cozy without buying anything?", a: "Yes. Hiding icons, changing the wallpaper, widgets, Focus, Night Shift and background sounds are all built into macOS. You only need an app for movement while you work." },
  ], related: ["rain-on-mac-desktop", "change-mac-wallpaper-automatically", "cherry-blossom-mac-desktop", "christmas-mac-desktop"] };
export default guide;
