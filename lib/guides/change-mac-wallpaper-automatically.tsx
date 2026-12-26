/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "change-mac-wallpaper-automatically", group: "How to", short: "Change wallpaper automatically", title: "How to change your Mac wallpaper automatically", image: "og-autumn-leaves.jpg", date: "2026-12-26", updated: "2026-12-26",
  description: "Make your Mac wallpaper follow the time of day, switch with Dark Mode, or shuffle through a folder of your own photos. It’s all built in. Steps for each way.",
  body: <>
    <p><strong>Your Mac can do this without an app. Choose a Dynamic Wallpaper to follow the time of day, or add a folder of your own pictures and let macOS shuffle them.</strong> Both are in System Settings, under Wallpaper.</p>
    <Table head={["You want it to change", "Use"]} rows={[
      ["Slowly through the day", "A Dynamic Wallpaper set to Dynamic"],
      ["When Dark Mode starts", "A Dynamic Wallpaper set to Automatic"],
      ["Through your own photos", "Your Photos, with a folder"],
      ["Between Apple’s aerial views", "Shuffle Aerials"],
      ["With the seasons", "Four folders and a calendar reminder"],
    ]} />
    <h2>Follow the time of day</h2>
    <ol>
      <li>Open System Settings and click <b>Wallpaper</b>.</li>
      <li>Under <b>Dynamic Wallpapers</b>, click a picture. If it shows a download symbol, clicking downloads it.</li>
      <li>In the pop-up menu beside the small picture at the top, choose <b>Dynamic</b>.</li>
    </ol>
    <p>The picture now <Out to="https://support.apple.com/guide/mac-help/mchlp1103/mac">brightens and darkens for the time of day where you are</Out>. If there’s no pop-up menu, that picture doesn’t have the choice.</p>
    <h2>Switch with light and dark mode</h2>
    <ol>
      <li>In System Settings click <b>Appearance</b> and choose <b>Auto</b>.</li>
      <li>Go back to <b>Wallpaper</b>, pick a Dynamic Wallpaper, and choose <b>Automatic</b> in its menu.</li>
    </ol>
    <p>Don’t worry if it’s late. Apple says Auto <Out to="https://support.apple.com/guide/mac-help/mchl52e1c2d2/mac">waits until the Mac has been idle for at least a minute</Out>, so it won’t flip while you’re typing.</p>
    <h2>Shuffle your own pictures</h2>
    <ol>
      <li>Put the pictures you like in one folder.</li>
      <li>In Wallpaper settings, scroll to <b>Your Photos</b> and click <b>Add Photo</b>.</li>
      <li>Click <b>Choose Folder</b>, select the folder and click <b>Open</b>. You can add an album from Photos the same way.</li>
      <li>Select the folder, then set how it shuffles in the options at the top.</li>
    </ol>
    <p>Pictures as wide as your screen look sharper. Apple’s steps are in <Out to="https://support.apple.com/guide/mac-help/mchlp3013/mac">its guide to custom wallpaper</Out>.</p>
    <h2>Change it with the seasons</h2>
    <p>macOS has no setting for seasons, but a small habit does the job:</p>
    <ol>
      <li>Make four folders: Spring, Summer, Fall and Winter. Five or six pictures in each is plenty.</li>
      <li>Add all four under Your Photos, so each is one click away.</li>
      <li>Add a repeating event in Calendar for the first day of March, June, September and December.</li>
      <li>When it comes up, open Wallpaper settings and click the next folder.</li>
    </ol>
    <p>For a start on what goes in them, see our <Link href="/guides/cozy-mac-desktop">four cozy desktops, one for each season</Link>. Tumblesky, the app we make, won’t do this step for you: you choose its weather yourself.</p>
    <h2>If it changes when you don’t want it to</h2>
    <ul>
      <li>A folder, album or Shuffle Aerials is selected. Click a single picture instead.</li>
      <li>A Dynamic Wallpaper is set to Dynamic or Automatic. Choose <b>Light (Still)</b> or <b>Dark (Still)</b>.</li>
      <li>Each Space has its own picture. Turn on <b>Show on all Spaces</b> to use one everywhere.</li>
      <li>A wallpaper app is running. Look for it in the menu bar.</li>
    </ul>
  </>,
  faq: [
    { q: "Can a Mac change its wallpaper by time of day?", a: "Yes. Choose one of Apple’s Dynamic Wallpapers and set the menu beside its picture to Dynamic. It brightens and darkens for the time of day where you are." },
    { q: "Can I have one wallpaper for light mode and another for dark mode?", a: "Dynamic Wallpapers have a light and a dark version. Set Appearance to Auto and the wallpaper to Automatic, and it switches at sunset. Apple’s settings don’t describe a way to pair two of your own photos." },
    { q: "How do I make my Mac wallpaper shuffle?", a: "In Wallpaper settings, click Add Photo under Your Photos, choose a folder, then set the shuffle options at the top of the window." },
    { q: "Why does my Mac wallpaper keep changing?", a: "You probably have a folder, an album or Shuffle Aerials selected, or a Dynamic Wallpaper that follows the day. Click a single still picture to stop it." },
    { q: "Can my wallpaper change with the seasons?", a: "macOS has no seasonal setting. Add a folder for each season under Your Photos and use a calendar reminder to switch between them." },
  ], related: ["cozy-mac-desktop", "mac-wallpaper-not-moving", "cherry-blossom-mac-desktop"] };
export default guide;
