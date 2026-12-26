/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Shot, Soon, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "new-year-fireworks-mac", group: "How to", short: "New Year fireworks on your Mac", title: "How to get New Year fireworks on your Mac", image: "og-fireworks.jpg", date: "2026-12-25", updated: "2026-12-26",
  description: "Fireworks on your Mac for New Year’s Eve: a video for the party screen or an app for the desktop. How to keep the display awake, and what to test before midnight.",
  body: <>
    <p><strong>Play a fireworks video full screen, or use an app that draws fireworks over the desktop.</strong> A video suits a party screen, because it has sound. An app suits a Mac you’re still using.</p>
    <h2>For a party screen</h2>
    <ol>
      <li>Find a fireworks video that runs longer than you need, and play it full screen with the sound up.</li>
      <li>Plug the Mac in.</li>
      <li>Keep the display on. Open System Settings, click <b>Lock Screen</b>, and set <b>Turn display off on power adapter when inactive</b> to a longer time. There’s a separate setting for battery.</li>
      <li>Hold back the screen saver, which has its own timer. In System Settings click <b>Wallpaper</b>, then <b>Screen Saver</b>, and change <b>Start Screen Saver</b>.</li>
      <li>Turn on Do Not Disturb in Control Center, so your messages stay off the big screen.</li>
    </ol>
    <p>Apple describes the <Out to="https://support.apple.com/guide/mac-help/mh35848/mac">display timer</Out> and the <Out to="https://support.apple.com/guide/mac-help/mchlp1227/mac">screen saver timer</Out>. Set both back the next day, because they’re there to save power and keep your Mac private.</p>
    <h3>Watching with other people?</h3>
    <p>Warn anyone who’s sensitive to flashing lights. On Macs with Apple silicon, <b>Dim flashing lights</b> in Accessibility, <Out to="https://support.apple.com/guide/mac-help/mchlc03f57a1/mac">Motion</Out>, darkens flashes in media that supports it. Apple says not to rely on it for a medical condition.</p>
    <h2>For the desktop: free choices</h2>
    <p><Out to="https://github.com/chriskearney/griswold">Griswold</Out> is a free app with snow and lights that lists fireworks at New Year. <Out to="https://snowhush.app/">Snowhush</Out>, also free, has New Year fireworks and a countdown. We read their pages on 26 December 2026 and haven’t tested either.</p>
    <h2>For the desktop, with Tumblesky</h2>
    <p>We make this one. <Link href="/weather/fireworks">Fireworks</Link> is one of its nine weathers, so you can use it on any night, not only this one.</p>
    <Shot src="year-fireworks.webp" w={1440} h={786} alt="Fireworks over a harbor town at dusk on a Mac desktop">Fireworks in Tumblesky, on a staged desktop with the show turned up.</Shot>
    <Soon />
    <h3>The midnight show</h3>
    <ol>
      <li>Choose <b>Fireworks</b> in the menu and leave it on. The show won’t start if another weather is chosen.</li>
      <li>In Settings, check that <b>New Year</b> is on.</li>
      <li>Leave any full-screen app before midnight. The weather pauses for those, for the screen saver, and when the display sleeps.</li>
    </ol>
    <p>The show starts at midnight on New Year’s Day by your Mac’s own clock and lasts a minute. It has no sound and no countdown.</p>
    <h3>Set them off yourself</h3>
    <p>Turn on <b>Click the desktop to set one off</b> in Settings. It’s off to begin with. After that, a firework opens wherever you click an empty part of the desktop. Or choose <b>Launch a Firework</b> in the menu.</p>
    <h3>Keep the sky clear until midnight</h3>
    <p>Turn off <b>Fireworks go up on their own</b>. Nothing launches until you ask, or until the New Year show.</p>
    <h2>Test it before the guests arrive</h2>
    <ul>
      <li>Check that the Mac’s time zone is right, above all if you’ve been traveling.</li>
      <li>Leave it alone for longer than your usual screen saver time, and see whether it stays awake.</li>
      <li>Try the sound through the TV or speaker you’ll use.</li>
      <li>In an app, launch one firework to be sure it appears on the right screen.</li>
    </ul>
    <p>On January 2, it’s time to <Link href="/guides/christmas-mac-desktop">put the decorations away</Link>.</p>
  </>,
  faq: [
    { q: "How do I stop my Mac from sleeping during a party?", a: "Plug it in. In System Settings, click Lock Screen and set a longer time for turning the display off, then click Wallpaper, Screen Saver, and change Start Screen Saver too." },
    { q: "Does Tumblesky start fireworks at midnight on its own?", a: "Yes, if Fireworks is the chosen weather and New Year is on in Settings. A one-minute show starts at midnight on New Year’s Day by your Mac’s clock." },
    { q: "Do the fireworks have sound?", a: "Tumblesky has no sound. For bangs and music, play a fireworks video." },
    { q: "Can I make the flashes softer?", a: "Yes. With Reduce motion on in macOS, Tumblesky softens its firework flashes. For video, Macs with Apple silicon have a Dim flashing lights setting that works with media that supports it." },
  ], related: ["christmas-mac-desktop", "stop-things-moving-on-mac", "free-snow-and-weather-apps-for-mac"] };
export default guide;
