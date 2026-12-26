/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "stop-things-moving-on-mac", group: "How to", short: "Stop things moving on screen", title: "How to stop things moving on your Mac screen", image: "og-shooting-stars.jpg", date: "2026-12-26", updated: "2026-12-26",
  description: "Turn off a moving wallpaper, a screen saver, leftover snow or lights, and the zooming in macOS itself. Find what’s moving, then follow the steps to stop it.",
  body: <>
    <p><strong>For a moving wallpaper, choose a still one under Pictures or Colors in Wallpaper settings. If snow, lights or leaves are falling, an app is doing it: quit it from the menu bar. For the zooming and sliding in macOS, turn on Reduce motion.</strong></p>
    <h2>What’s moving?</h2>
    <Table head={["What you see", "What it is", "Where to stop it"]} rows={[
      ["The wallpaper glides when you unlock", "An Apple aerial", "Wallpaper settings"],
      ["Scenery plays when you’ve been away", "The screen saver", "Wallpaper settings, Screen Saver"],
      ["Snow, lights, leaves or a pet", "An app", "The menu bar, then Login Items"],
      ["A video behind your windows", "A wallpaper app", "The menu bar, then Login Items"],
      ["Windows and Spaces zoom and slide", "macOS itself", "Accessibility, Motion"],
      ["Pictures in messages and web pages", "Animated images", "Accessibility, Motion"],
    ]} />
    <h2>Stop a moving wallpaper</h2>
    <ol>
      <li>Open System Settings and click <b>Wallpaper</b>.</li>
      <li>Choose something from <b>Pictures</b> or <b>Colors</b>. <Out to="https://support.apple.com/guide/mac-help/mchlp3013/mac">Apple describes the pictures as still</Out>.</li>
    </ol>
    <p>If you like a Dynamic Wallpaper but not the changing light, keep it and choose <b>Light (Still)</b> or <b>Dark (Still)</b> from the menu beside it.</p>
    <h2>Stop the screen saver</h2>
    <p>In Wallpaper settings click <b>Screen Saver</b> and change <Out to="https://support.apple.com/guide/mac-help/mchlp1227/mac">Start Screen Saver</Out>, which sets how long the Mac waits. Then look at System Settings, Desktop &amp; Dock, <b>Hot Corners</b>, in case a corner starts it by accident. If you turn it off, make sure your Mac still locks when you leave it: check the password setting under Lock Screen.</p>
    <h2>Remove snow, lights or anything seasonal</h2>
    <p>macOS doesn’t put snow or lights on your desktop, so look for an app.</p>
    <ol>
      <li>Look along the right side of the menu bar for an icon you don’t recognize. Open it and choose Quit.</li>
      <li>Nothing there? Open Activity Monitor, look through the list for a name that fits, select it and click the stop button.</li>
      <li>To keep it from coming back, open System Settings, General, <b>Login Items &amp; Extensions</b>. Select it under Open at Login and click the remove button.</li>
      <li>On the same page, look under <b>App Background Activity</b> and turn it off there too. <Out to="https://support.apple.com/guide/mac-help/mtusr003/mac">Apple explains both lists</Out>.</li>
      <li>If you’re finished with it, drag the app from Applications to the Trash.</li>
    </ol>
    <h2>Calm the motion in macOS</h2>
    <p>Open System Settings, click <b>Accessibility</b>, then <b>Motion</b>. <Out to="https://support.apple.com/guide/mac-help/mchlc03f57a1/mac">The choices there</Out> include:</p>
    <ul>
      <li><b>Reduce motion:</b> less movement when you open apps and switch between desktops.</li>
      <li><b>Auto-play animated images:</b> turn this off to pause GIFs in apps such as Messages and Safari.</li>
      <li><b>Dim flashing lights:</b> darkens flashing video on Macs with Apple silicon, in media that supports it. Apple says not to rely on it for a medical condition.</li>
      <li><b>Prefer non-blinking cursor:</b> stops the text cursor from blinking.</li>
    </ul>
    <p>Reduce motion covers the Mac’s own interface. Other apps decide for themselves how much of it to follow, so a wallpaper or snow app may carry on.</p>
    <h2>Turning off Tumblesky</h2>
    <p>That includes the one we make. Click <b>Tumblesky</b> at the top of its own menu, or press <b>Control-Option-Command-S</b>, and all the weather stops. To be plain about it: with Reduce motion on, Tumblesky softens lightning and firework flashes and slows the northern lights, but snow and rain still fall until you switch them off.</p>
    <p>Only want it off sometimes? It can stay off one screen, and it pauses for full-screen apps.</p>
  </>,
  faq: [
    { q: "How do I turn off the moving wallpaper on my Mac?", a: "Open System Settings, click Wallpaper, and choose something from Pictures or Colors. If it still moves, a wallpaper app is running, so quit it from the menu bar." },
    { q: "How do I get rid of snow on my Mac screen?", a: "An app is drawing it. Find its icon in the menu bar and quit it, then remove it from Login Items & Extensions in General settings so it doesn’t open again." },
    { q: "Does Reduce motion stop a live wallpaper?", a: "Don’t count on it. Reduce motion is for the Mac’s own interface, and other apps choose how to respond. Switch to a still wallpaper to be sure." },
    { q: "How do I stop GIFs from playing on a Mac?", a: "Open System Settings, click Accessibility, then Motion, and turn off Auto-play animated images." },
  ], related: ["mac-wallpaper-not-moving", "live-wallpaper-vs-desktop-effects"] };
export default guide;
