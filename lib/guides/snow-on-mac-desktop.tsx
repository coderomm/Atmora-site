/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Shot, Table, Soon, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "snow-on-mac-desktop", group: "How to", short: "Make it snow on your Mac", title: "How to make it snow on your Mac desktop", image: "og-snow.jpg", date: "2026-12-25", updated: "2026-12-26",
  description: "Three ways to get falling snow on a Mac: a desktop snow app, a moving wallpaper or a screen saver. How each one works, free choices, and how to turn it off.",
  body: <>
    <p><strong>macOS has no switch for desktop snow, so you need an app.</strong> Some are free. A snow app draws flakes over your desktop while you work. If you only want something pretty in the background, a moving wallpaper or a screen saver will do.</p>
    <h2>Pick the kind of snow you want</h2>
    <Table head={["", "Snow app", "Wallpaper app", "Screen saver"]} rows={[
      ["Shows while you work", "Yes", "Yes, behind your windows", "No"],
      ["Snow lands on windows", "In some apps", "No", "No"],
      ["Keeps your own wallpaper", "Usually", "Usually not", "Yes"],
      ["Good for", "Playing with", "A calm backdrop", "When you step away"],
    ]} />
    <p>Apple’s own wallpapers don’t do this job. The moving ones play only as you lock or unlock the Mac. Here’s <Link href="/guides/mac-wallpaper-not-moving">what each kind does</Link>.</p>
    <h2>Free ways to start</h2>
    <ul>
      <li><b><Out to="https://pingie.com/snowy/">Snowy!</Out></b> is free and needs macOS 15.6. Its snow piles up on windows and the Dock, and it does Christmas lights too.</li>
      <li><b><Out to="https://github.com/chriskearney/griswold">Griswold</Out></b> is free and needs macOS 13. You choose whether snow falls in front of your windows or behind them.</li>
    </ul>
    <p>Those details come from each app’s own page on 26 December 2026. For more, see our list of <Link href="/guides/free-snow-and-weather-apps-for-mac">free snow and weather apps</Link>, or <Link href="/guides/best-snow-apps-for-mac">the wider comparison</Link>, which includes paid ones.</p>
    <h2>Before you install a snow app</h2>
    <ul>
      <li><b>Will it cover what I’m reading?</b> Look for a choice about snow in front of windows.</li>
      <li><b>Can I still click things?</b> Clicks should pass through the snow to your apps.</li>
      <li><b>Does it stop for films and slides?</b> Pausing for full-screen apps matters most here.</li>
      <li><b>What does it ask for?</b> Some apps need permission in Accessibility settings. Read why before you allow it.</li>
      <li><b>Is it kind to the battery?</b> Look for a slower frame rate on battery. You can compare the app’s Energy Impact in Activity Monitor with the snow on and off.</li>
    </ul>
    <h2>Snow as a screen saver</h2>
    <p>If you install a snow screen saver, choose it in System Settings, under Wallpaper, <b>Screen Saver</b>. To see it right away, pick <b>Lock Screen</b> from the Apple menu, or give it a <Out to="https://support.apple.com/guide/mac-help/mchlp3000/mac">hot corner</Out>. It’s a nice choice for a Mac that sits in a hallway or a shop.</p>
    <h2>How it works in Tumblesky</h2>
    <p>This is the app we make, and <Link href="/weather/snow">snow</Link> is one of its nine weathers.</p>
    <Shot src="shake.webp" w={1280} h={682} alt="Snow flying off the top of a window as it is shaken on a Mac desktop">Shake a window and its snow flies off. Recorded in Tumblesky on a staged desktop.</Shot>
    <Soon />
    <ol>
      <li>Click Tumblesky in the menu bar and choose <b>Snow</b>. Pick <b>Blizzard</b> if you want wind and fog.</li>
      <li>Open <b>Settings</b> and set how much snow falls, how fast, and which way the wind pushes it.</li>
      <li>Set how deep it gets. Drifts build on window tops, the Dock and the bottom of the screen.</li>
      <li>Under <b>Snow in front of windows</b>, choose None, A few faint flakes, or All of it.</li>
    </ol>
    <p>Then play. Hold on the snow and roll it to make a snowball, and stack three, largest first, for a snowman.</p>
    <h3>Keep it out of the way</h3>
    <ul>
      <li><b>Clear it:</b> choose <b>Send the Snowplough</b> in the menu. It clears the Dock and the bottom of the screen. Shake a window to clear that one.</li>
      <li><b>No snow on your windows:</b> turn on <b>No snow on windows</b> in Settings.</li>
      <li><b>No drifts at all:</b> turn off <b>Builds up on window tops, the Dock and the bottom of the screen</b>.</li>
      <li><b>Stop everything for a while:</b> press Control-Option-Command-S. Press it again to bring the weather back.</li>
      <li><b>More than one screen:</b> open <b>Screens</b> in Settings and switch off the ones you want clean.</li>
    </ul>
    <p>Snow gathers on the Dock only when the Dock is at the bottom of the screen and isn’t set to hide.</p>
    <h2>Get rid of a snow app</h2>
    <p>Quit it from its menu bar icon, then check that it isn’t set to open when you log in. Our guide to <Link href="/guides/stop-things-moving-on-mac">stopping things that move</Link> has each step, including what to do if you can’t find the app.</p>
  </>,
  faq: [
    { q: "Can a Mac make it snow without an app?", a: "No. macOS has no desktop snow. You can set a snowy picture or an Apple aerial as your wallpaper, but falling snow needs an app or a screen saver you install." },
    { q: "Is there a free snow app for Mac?", a: "Yes. Snowy! and Griswold were both free on 26 December 2026, and both pile snow on your windows." },
    { q: "Will desktop snow cover my work?", a: "It depends on the app. Many let you keep snow behind your windows or thin it out in front. In Tumblesky you choose none, a few faint flakes, or all of it." },
    { q: "Why isn’t snow landing on my Dock?", a: "In Tumblesky the Dock has to be at the bottom of the screen and always showing. With a hidden Dock, or one at the side, snow settles on windows and the bottom of the screen instead." },
    { q: "Does snow show over full-screen apps?", a: "Tumblesky pauses for full-screen apps unless you turn that setting off. Other apps differ, so check before you give a presentation." },
  ], related: ["free-snow-and-weather-apps-for-mac", "best-snow-apps-for-mac", "christmas-mac-desktop", "stop-things-moving-on-mac"] };
export default guide;
