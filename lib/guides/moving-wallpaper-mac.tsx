/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Shot, Table, Soon, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "moving-wallpaper-mac", group: "How to", short: "Get a moving wallpaper", title: "How to get a moving wallpaper on a Mac", image: "og-northern-lights.jpg", date: "2026-12-26", updated: "2026-12-26",
  description: "macOS has aerials that move as you unlock and a screen saver that keeps playing. For motion while you work, or your own video, you need an app. Here’s how to pick.",
  body: <>
    <p><strong>You can get some motion for free. macOS comes with aerial wallpapers that move as you lock or unlock, and the same scenes can play as your screen saver. For a wallpaper that keeps moving while you work, you need an app.</strong></p>
    <h2>Free: use what your Mac has</h2>
    <h3>An aerial wallpaper</h3>
    <ol>
      <li>Open System Settings and click <b>Wallpaper</b>.</li>
      <li>Scroll to Landscape, Cityscape, Underwater or Earth.</li>
      <li>Click a picture. If it shows a download symbol, wait for it to download.</li>
    </ol>
    <p>Apple’s aerials <Out to="https://support.apple.com/guide/mac-help/mchlp3013/mac">animate as you lock or unlock the Mac</Out>, then rest. By default the one you choose becomes your screen saver too.</p>
    <h3>The same scene as a screen saver</h3>
    <p>In Wallpaper settings click <b>Screen Saver</b>, choose <b>Custom</b>, and pick an aerial. To start it whenever you like, set a hot corner: System Settings, Desktop &amp; Dock, <b>Hot Corners</b>. Apple explains both on its <Out to="https://support.apple.com/guide/mac-help/mchl4b68853d/mac">screen saver</Out> and <Out to="https://support.apple.com/guide/mac-help/mchlp3000/mac">hot corner</Out> pages.</p>
    <h2>Can you use your own video?</h2>
    <p>Not with Wallpaper settings alone. When you add your own wallpaper, Apple offers photos, image files, folders and albums. A video isn’t on that list, so you need an app that plays one behind your windows.</p>
    <h2>Pick a kind of app</h2>
    <p>These do different jobs. We read each app’s own page on 26 December 2026 and haven’t tested them side by side.</p>
    <Table head={["You want", "One to look at", "Price", "Needs"]} rows={[
      ["Video wallpapers", <Out key="w" to="https://wallper.app/">Wallper</Out>, "From $14.99, 7-day trial", "macOS 14.6"],
      ["Video, on the Lock Screen too", <Out key="b" to="https://cindori.com/backdrop">Backdrop</Out>, "Free to try, then $1.99 a month or $29.99 once", "macOS 15, Apple silicon"],
      ["Your own photo, animated", <Out key="d" to="https://apps.apple.com/us/app/id1344977144">Dynamic Wallpapers</Out>, "Free, with paid effects", "macOS 12"],
      ["The real sky where you are", <Out key="s" to="https://apps.apple.com/us/app/id6832001182">Skyline</Out>, "Free, with a paid upgrade", "macOS 14"],
      ["A web page as wallpaper", <Out key="p" to="https://apps.apple.com/us/app/plash/id1494023538">Plash</Out>, "Free", "macOS 26.4"],
    ]} />
    <h2>What to check before you install one</h2>
    <ul>
      <li><b>When it pauses.</b> Motion you can’t see is wasted power. Look for pausing when windows cover the desktop, and something gentler on battery.</li>
      <li><b>Your screens.</b> If you have two, check that you can set each one, or keep the second one still.</li>
      <li><b>Your macOS version.</b> Some need a recent one, or Apple silicon.</li>
      <li><b>What you pay for.</b> The app may be free while the wallpapers, or your own videos, cost extra.</li>
      <li><b>The way out.</b> You should be able to quit it and get your old picture back.</li>
    </ul>
    <p>To see what an app uses on your own Mac, open Activity Monitor, click <b>Energy</b>, and compare its <Out to="https://support.apple.com/guide/activity-monitor/actmntr43697/mac">Energy Impact</Out> with the wallpaper playing and paused.</p>
    <h2>Another way: keep your picture, add weather</h2>
    <p>A desktop effect leaves your wallpaper alone and draws something over it, such as snow or rain. It can also react to your windows, which a wallpaper can’t. That’s what we make: Tumblesky has nine weathers, including <Link href="/weather/northern-lights">northern lights</Link> that ripple over your own picture and behind your windows.</p>
    <Shot src="year-aurora.webp" w={1440} h={786} alt="Green northern lights over a dark lake and a red cabin on a Mac desktop">Aurora in Tumblesky, on a staged desktop.</Shot>
    <Soon />
    <p>Not sure which kind suits you? <Link href="/guides/live-wallpaper-vs-desktop-effects">Compare wallpapers, screen savers and desktop effects</Link>.</p>
    <h2>Go back to a still picture</h2>
    <p>Quit the wallpaper app first. Then open Wallpaper settings and choose something from <b>Pictures</b> or <b>Colors</b>. If the app comes back when you log in, remove it from <b>Login Items &amp; Extensions</b> in General settings.</p>
  </>,
  faq: [
    { q: "Can a Mac have a live wallpaper without an app?", a: "Partly. Apple’s aerial wallpapers move as you lock or unlock the Mac, then hold still. For motion while you work you need an app." },
    { q: "Can I set a video as my Mac wallpaper?", a: "Not in Wallpaper settings, which take photos, image files, folders and albums. You need a wallpaper app that plays video." },
    { q: "Can I have a moving wallpaper on the Lock Screen?", a: "Apple’s aerials animate as you lock and unlock. Some apps, including Backdrop and Wallper, say they can show their own wallpapers on the Lock Screen too." },
    { q: "Does a moving wallpaper use battery?", a: "Anything that keeps moving uses some power, and how much depends on the app and your Mac. Choose one that pauses when the desktop is covered, and compare its Energy Impact in Activity Monitor." },
  ], related: ["mac-wallpaper-not-moving", "live-wallpaper-vs-desktop-effects", "change-mac-wallpaper-automatically"] };
export default guide;
