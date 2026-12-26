/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "mac-wallpaper-not-moving", group: "How to", short: "Why your wallpaper isn’t moving", title: "Why your Mac wallpaper isn’t moving", image: "og-northern-lights.jpg", date: "2026-12-26", updated: "2026-12-26",
  description: "Apple’s aerial wallpapers move only as you lock or unlock your Mac. See what each kind of wallpaper does, how to fix one that’s stuck, and how to get more motion.",
  body: <>
    <p><strong>Probably nothing is broken. Apple’s aerial wallpapers move only as you lock or unlock your Mac, then they hold still while you work.</strong> Dynamic wallpapers don’t play like a video either. They slowly get lighter and darker through the day.</p>
    <h2>What each Apple wallpaper does</h2>
    <p>Find yours in System Settings, under Wallpaper, and check it here. These come from <Out to="https://support.apple.com/guide/mac-help/mchlp3013/mac">Apple’s wallpaper guide</Out>.</p>
    <Table head={["Kind", "Does it move?", "When it changes"]} rows={[
      ["Landscape, Cityscape, Underwater and Earth", "Yes, briefly", "As you lock or unlock the Mac"],
      ["Dynamic Wallpapers", "No, the light changes", "Slowly, with the time of day where you are"],
      ["Shuffle Aerials", "No, they are still images", "At the interval you choose"],
      ["Pictures", "No", "Only when you change it"],
      ["Colors", "No", "Only when you change it"],
    ]} />
    <h2>Test an aerial in ten seconds</h2>
    <ol>
      <li>Open System Settings and click <b>Wallpaper</b>.</li>
      <li>Pick something from Landscape, Cityscape, Underwater or Earth. If there’s a download symbol beside its name, click the picture and let it finish.</li>
      <li>Choose <b>Lock Screen</b> from the Apple menu, then unlock the Mac and watch the desktop as it appears.</li>
    </ol>
    <p>If it glides and then settles, it’s working as Apple describes.</p>
    <h2>If a Dynamic Wallpaper never changes</h2>
    <p>Look for a pop-up menu beside the small picture at the top of Wallpaper settings. <Out to="https://support.apple.com/guide/mac-help/mchlp1103/mac">Apple lists four choices</Out>, and two of them never change:</p>
    <ul>
      <li><b>Dynamic</b> follows the time of day where you are. This is the one most people expect.</li>
      <li><b>Automatic</b> goes from light to dark at sunset, but only when Appearance is set to Auto. If your Mac is always Light or always Dark, the picture stays that way too.</li>
      <li><b>Light (Still)</b> is always the light picture.</li>
      <li><b>Dark (Still)</b> is always the dark picture.</li>
    </ul>
    <p>Even on Dynamic, the change is gradual. Compare it at noon and after dark, not from one minute to the next. If you chose the dark appearance when you set up your Mac, Apple says it starts you on a dark still picture.</p>
    <h2>If a wallpaper from an app has stopped</h2>
    <p>Many wallpaper apps pause on purpose, for example when a window covers the desktop or the Mac is on battery. Show the desktop, plug in, and look for a pause setting in the app. Then check that the app is still open, because it can’t animate anything once it has quit.</p>
    <h2>If you want more motion</h2>
    <ul>
      <li><b>While you’re away:</b> use an aerial as your screen saver. In Wallpaper settings click <b>Screen Saver</b>, choose <b>Custom</b> and pick one. It plays in slow motion for as long as it’s on. Here are <Out to="https://support.apple.com/guide/mac-help/mchl4b68853d/mac">Apple’s steps</Out>.</li>
      <li><b>While you work:</b> you need an app. Our guide to <Link href="/guides/moving-wallpaper-mac">getting a moving wallpaper</Link> covers what to look for.</li>
    </ul>
    <p>Trying to do the opposite? Here’s <Link href="/guides/stop-things-moving-on-mac">how to stop things moving</Link>.</p>
  </>,
  faq: [
    { q: "Why does my Mac wallpaper stop moving after I unlock it?", a: "That is how Apple’s aerial wallpapers work. They animate as you lock or unlock the Mac, then hold still while you use it." },
    { q: "Can I make an Apple aerial play all the time on the desktop?", a: "Apple’s wallpaper settings don’t offer that. You can use the aerial as your screen saver, where it keeps playing while you’re away, or use a wallpaper app for motion while you work." },
    { q: "Why isn’t my Dynamic Wallpaper changing?", a: "Check the menu beside its picture in Wallpaper settings. Light (Still) and Dark (Still) never change, and Automatic only changes when Appearance is set to Auto. Choose Dynamic to follow the time of day." },
    { q: "Why are Shuffle Aerials not moving?", a: "Apple describes Shuffle Aerials as still images that swap at an interval you set. Pick a single aerial if you want movement as you lock and unlock." },
  ], related: ["moving-wallpaper-mac", "change-mac-wallpaper-automatically", "stop-things-moving-on-mac"] };
export default guide;
