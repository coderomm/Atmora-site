/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Shot, Table, Soon, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "christmas-mac-desktop", group: "How to", short: "Decorate your Mac for Christmas", title: "How to decorate your Mac for Christmas", image: "og-snow.jpg", date: "2026-12-25", updated: "2026-12-26",
  description: "A wintry wallpaper, lights, falling snow, a tree on your Dock and a visit from Santa. Which parts are free, and how to put it all away again in January.",
  body: <>
    <p><strong>Start with a wintry wallpaper, then add lights, then something that moves.</strong> The wallpaper is free and takes a minute. Lights and snow need an app, and there are free ones.</p>
    <h2>The free version, in ten minutes</h2>
    <ol>
      <li>Find a photo you like: a lit window, a snowy street, last year’s tree.</li>
      <li>Control-click it in the Finder and choose <b>Set Desktop Picture</b>. That’s <Out to="https://support.apple.com/guide/mac-help/mchlp3013/mac">Apple’s shortcut</Out>, with no settings to open.</li>
      <li>Install one free app that does lights and snow. There are two below.</li>
      <li>Use photos of your people as the screen saver. In Wallpaper settings click Screen Saver, choose Custom, then look under <b>Other</b> for Photos.</li>
    </ol>
    <p>Choose a darker picture if you can. Lights and snow hardly show against a white field.</p>
    <h2>Hang some lights</h2>
    <p>We read these apps’ own pages on 26 December 2026.</p>
    <Table head={["App", "Where the lights go", "Price", "Needs"]} rows={[
      [<Out key="s" to="https://pingie.com/snowy/">Snowy!</Out>, "Along the top, or around every edge", "Free", "macOS 15.6"],
      [<Out key="g" to="https://github.com/chriskearney/griswold">Griswold</Out>, "Any edge of each display", "Free", "macOS 13"],
      [<Out key="f" to="https://festivitas.app/">Festivitas</Out>, "On the Dock and menu bar", "From €4", "See its site"],
      ["Tumblesky (ours)", "Along the tops of your windows", "$15, coming soon", "macOS 14"],
    ]} />
    <p>Snowy! and Griswold do snow as well. If lights are the main thing for you, <Link href="/guides/tumblesky-vs-festivitas">Festivitas does more with them than we do</Link>.</p>
    <h2>Let it snow</h2>
    <p>Our <Link href="/guides/snow-on-mac-desktop">guide to desktop snow</Link> covers how to choose an app, and how to stop flakes from drifting over your work.</p>
    <h2>Add a tree, a snowman and Santa</h2>
    <p>These are in Tumblesky, the app we make. All but the fairy lights need <b>Play with snow</b> to be on in Settings, which it is to begin with.</p>
    <Shot src="trees.webp" w={1280} h={690} alt="Three decorated Christmas trees in the snow at the bottom of a Mac desktop">Up to three trees, each decorated your way. Recorded in Tumblesky on a staged desktop.</Shot>
    <Soon />
    <ul>
      <li><b>A tree:</b> choose <b>Add a Christmas Tree</b> in the menu. Pick small, medium, large or bonsai, then a topper and ornaments. <b>Surprise me</b> decorates it for you. Drag it onto a window or the Dock. You can have three.</li>
      <li><b>A snowman:</b> roll three snowballs and stack them, largest first. Some wear a beanie or a top hat, and a well-aimed snowball knocks it off. In a hurry? Choose <b>Send Snowmen</b>.</li>
      <li><b>Santa:</b> he passes overhead every few hours from December 1 to January 6, with one gift a day. To see him now, choose <b>Santa Flies By</b>. For visits in any month, turn on <b>All year round</b>.</li>
      <li><b>A fox:</b> it wanders along the bottom of the screen, and sometimes knocks over a snowman left alone.</li>
      <li><b>Fairy lights:</b> turn them on in Settings. They hang along the tops of your windows.</li>
    </ul>
    <h2>If you use more than one screen</h2>
    <p>Decide which one gets the decorations. A bright, busy screen beside your work gets tiring by the second week. In most apps you can switch a screen off. Watch the wallpaper, too: one of Tumblesky’s own wallpapers goes on every display at once.</p>
    <h2>Put it all away in January</h2>
    <ol>
      <li><b>Wallpaper:</b> set your old picture again. If you chose one of Tumblesky’s, use <b>Put my own wallpaper back</b> in its Wallpaper menu.</li>
      <li><b>Trees:</b> click each one and choose <b>Remove tree</b>.</li>
      <li><b>Lights:</b> switch them off in the app that made them.</li>
      <li><b>Seasonal apps:</b> quit them. Then open System Settings, General, <b>Login Items &amp; Extensions</b>, and <Out to="https://support.apple.com/guide/mac-help/mtusr003/mac">remove any you don’t want opening again</Out>.</li>
      <li><b>Screen saver:</b> change it back if you used Christmas photos.</li>
    </ol>
    <p>New Year comes first, though. Here’s how to get <Link href="/guides/new-year-fireworks-mac">fireworks at midnight</Link>.</p>
  </>,
  faq: [
    { q: "How can I decorate my Mac for Christmas for free?", a: "Set a wintry photo as your wallpaper and use family photos as the screen saver, both built into macOS. For lights and snow, Snowy! and Griswold were free on 26 December 2026." },
    { q: "Does macOS have Christmas lights?", a: "Not on the desktop. You need an app, such as Festivitas for the Dock and menu bar, or Snowy! for the edges of the screen." },
    { q: "Can I put a Christmas tree on my Mac desktop?", a: "Yes, with an app. In Tumblesky you can add up to three, decorate each one, and drag them onto a window or the Dock. Tumblesky is coming soon." },
    { q: "When does Santa visit in Tumblesky?", a: "Every few hours from December 1 to January 6, with one gift a day. You can also call him from the menu, or turn on visits all year round." },
  ], related: ["snow-on-mac-desktop", "new-year-fireworks-mac", "festivitas-alternatives", "cozy-mac-desktop"] };
export default guide;
