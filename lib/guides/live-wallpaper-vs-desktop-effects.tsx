/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Table, Soon, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "live-wallpaper-vs-desktop-effects", group: "Compare", short: "Live wallpaper or effect?", title: "Live wallpaper, screen saver or desktop effect?", image: "og-rain.jpg", date: "2026-12-25", updated: "2026-12-26",
  description: "What’s the difference between a live wallpaper, a screen saver and a desktop effect on a Mac? Where each one plays, what comes with macOS, and which to choose.",
  body: <>
    <p><strong>A live wallpaper moves behind your windows. A screen saver plays when you’re away. A desktop effect is drawn over the desktop while you work, so it can react to your windows.</strong></p>
    <h2>Side by side</h2>
    <Table head={["", "Apple’s aerials", "Live wallpaper app", "Screen saver", "Desktop effect"]} rows={[
      ["Where it plays", "Behind everything", "Behind everything", "Over the whole screen", "On top of the desktop"],
      ["When it moves", "As you lock or unlock", "While you work", "When the Mac is idle", "While you work"],
      ["Reacts to windows", "No", "No", "No", "In some apps"],
      ["Replaces your wallpaper", "Yes", "Usually", "No", "No"],
      ["Comes with macOS", "Yes", "No", "Yes", "No"],
    ]} />
    <h2>Live wallpaper</h2>
    <p>People use the name for two different things. Apple’s aerials are part of macOS and <Out to="https://support.apple.com/guide/mac-help/mchlp3013/mac">move only as you lock or unlock</Out>. A wallpaper app keeps a video or a drawn scene running behind your windows. Some of those bend the rules a little: they animate your own photo, or let you wave snow around with the pointer.</p>
    <p>Apple’s Dynamic Wallpapers are a third thing again. They get lighter and darker through the day, but nothing in them moves.</p>
    <h2>Screen saver</h2>
    <p>It covers the screen once you’ve been away for a while, and it stops when you touch the Mac. It’s good at hiding your work and good to look at across a room. It’s no use to you while you’re typing. You’ll find it in Wallpaper settings, under <Out to="https://support.apple.com/guide/mac-help/mchl4b68853d/mac">Screen Saver</Out>.</p>
    <h2>Desktop effect</h2>
    <p>This is a thin, see-through layer above your desktop. Your wallpaper stays as it is, and clicks go through to your apps. Because the app can tell where your windows are, snow can pile up on one and slide off when you move it. Lights along the Dock, falling leaves and small animals on your windows all belong here too.</p>
    <h2>Which should you choose?</h2>
    <ul>
      <li><b>Apple’s aerials</b> if you’d like a bit of beauty at each unlock and nothing to install.</li>
      <li><b>A wallpaper app</b> if you love scenery and often see your desktop. If your windows always fill the screen, you’ll rarely notice it.</li>
      <li><b>A screen saver</b> if you want a show when you step away and calm while you work.</li>
      <li><b>A desktop effect</b> if you want to keep your own picture, or want something to fiddle with.</li>
      <li><b>None of them</b> if movement at the edge of your eye distracts you. There’s no shame in a still photo.</li>
    </ul>
    <p>You can mix them. A still wallpaper, a light effect in the evening and an aerial screen saver get along fine. Two things moving at once usually look like a mess.</p>
    <h2>What about battery?</h2>
    <p>Anything that moves uses some power, and how much depends on the app and your Mac. Look for a lower frame rate on battery and pausing when nobody can see it. To check for yourself, open Activity Monitor, click <b>Energy</b>, and compare the app’s <Out to="https://support.apple.com/guide/activity-monitor/actmntr43697/mac">Energy Impact</Out> running and paused. Lower is better.</p>
    <h2>Which one is Tumblesky?</h2>
    <p>A desktop effect, and we make it. <Link href="/weather/snow">Snow</Link>, <Link href="/weather/rain">rain</Link> or <Link href="/weather/autumn-leaves">leaves</Link> land on your windows, over whatever wallpaper you have. It draws 30 frames a second on battery, and pauses for full-screen apps, the screen saver and sleep. It doesn’t pause just because a window covers most of the desktop.</p>
    <Soon />
  </>,
  faq: [
    { q: "Is a live wallpaper the same as a screen saver?", a: "No. A live wallpaper sits behind your windows while you use the Mac. A screen saver covers the whole screen when you’re away and stops when you come back." },
    { q: "Does macOS come with live wallpapers?", a: "It comes with aerials that move as you lock or unlock the Mac, and Dynamic Wallpapers that change with the light of the day. Neither keeps moving while you work." },
    { q: "Can a wallpaper react to my windows?", a: "Not in the way a desktop effect can. A wallpaper sits behind your windows. A desktop effect is drawn above the desktop, so snow or leaves can land on a window." },
    { q: "Which uses the least battery?", a: "A still picture. Beyond that it depends on the app, so compare Energy Impact in Activity Monitor on your own Mac. We haven’t published measurements of our own." },
  ], related: ["moving-wallpaper-mac", "mac-wallpaper-not-moving", "stop-things-moving-on-mac"] };
export default guide;
