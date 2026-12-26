/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Shot, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "tumblesky-vs-snowhush", group: "Compare", short: "Tumblesky vs. Snowhush", title: "Tumblesky vs. Snowhush: why pay when one is free?", image: "og-blizzard.jpg", date: "2026-12-26", updated: "2026-12-26",
    description: "Snowhush is free on Mac, Windows and Linux, and its snow settles inside your wallpaper. Tumblesky costs $15. When the free app is enough, and when it isn’t.",
    body: <>
      <p><strong>If you want snow and you’d rather not pay, get Snowhush.</strong> It’s free, it’s here now, and it does a few things Tumblesky can’t. Tumblesky makes sense if you also want fireflies, shooting stars, northern lights or more to build with, and you’re happy to pay $15 when it comes out.</p>
      <p className="aside">Tumblesky is our app. The Snowhush details are from <Out to="https://snowhush.app/">its site</Out>, <Out to="https://github.com/mbezruchko/Snowhush">its GitHub page</Out> and <Out to="https://snowhush.app/privacy">its privacy page</Out>, as they were on {CHECKED}. We read them carefully but haven’t tested the apps against each other.</p>
      <h2>What you get for nothing</h2>
      <p>Snowhush has snow, autumn leaves, rain and cherry blossom, plus Halloween and New Year modes. It settles on windows, the Dock, desktop widgets and the bottom of the screen. Version 0.17.0 came out on 25 December 2026, so it’s very much alive.</p>
      <p>There’s no account and no ads. You can support the maker through GitHub if you like it.</p>
      <h2>Side by side</h2>
      <Table head={["", "Tumblesky", "Snowhush"]} rows={[["Price", "$15 for 1 Mac, once", "Free"], ["Status", "Coming soon", "Available"], ["Runs on", "macOS 14 or later", "macOS 12 or later, Windows 10 and 11, some Linux desktops"], ["Weather", "Nine kinds", "Snow, leaves, rain, blossom"], ["Holidays", "Santa, trees, fairy lights, New Year fireworks", "Halloween, a fir tree with presents, New Year countdown"], ["Play", "Sweep the snow, snowballs, snowmen, slingshot, snowplough, fox", "Sweep the snow, snowball fights with friends"], ["In screenshots", "Shown", "Hidden unless you turn it on"], ["Source code", "Private", "Public, for non-commercial use"]]} />
      <h2>Two things Snowhush does that we don’t</h2>
      <h3>Snow inside your wallpaper</h3>
      <p>With Deep Interaction on, Snowhush works out the depth of your wallpaper. Far flakes pass behind the nearer trees, and snow gathers on the slopes in the picture. Little snowmen walk through it. On a Mac this needs macOS 14.</p>
      <p>Tumblesky’s snow knows about your windows and Dock, but your wallpaper is only a background to it.</p>
      <h3>Snowball fights with a friend</h3>
      <p>Send someone a link and you each appear as a snowman in the other’s wallpaper. Everyone has five hearts. Its privacy page says other players can see your IP address and your first name as set on your Mac, and that nothing is shared when you don’t play.</p>
      <h2>What the $15 is for</h2>
      <p>Tumblesky covers more of the year and more of the sky. <Link href="/weather/fireflies">Fireflies</Link> gather around a still pointer. <Link href="/weather/northern-lights">Northern lights</Link> move behind your windows. <Link href="/weather/shooting-stars">Shooting stars</Link> burst when they meet one.</p>
      <p>There’s also more to do with the snow. You can roll and stack your own snowmen, fire a slingshot, and decorate up to three trees. From 1 December until early January, Santa passes over and leaves a gift.</p>
      <Shot src="trees.webp" alt="Three decorated Christmas trees along the bottom of a snowy Mac desktop" w={1280} h={690}>Three trees in Tumblesky, each decorated differently. This is a staged desktop.</Shot>
      <h2>Performance</h2>
      <p>Snowhush says it uses about 6% of one processor core and 65 MB of memory, and less on battery. It pauses when the screen sleeps, locks or is covered. We haven’t published figures for Tumblesky. It drops to 30 frames a second on battery and pauses for full-screen apps, and we won’t claim it’s lighter.</p>
      <h2>Which should you pick?</h2>
      <ul><li><b>Snowhush</b> if snow, leaves, rain and petals cover what you want.</li><li><b>Snowhush</b> if you have an older Mac, or a Windows or Linux computer as well.</li><li><b>Snowhush</b> if you share your screen a lot and don’t want to think about it.</li><li><b>Tumblesky</b> if you want the night skies, click-to-launch <Link href="/weather/fireworks">fireworks</Link> or the building toys.</li></ul>
      <h2>Install it from the right place</h2>
      <p>Get Snowhush from snowhush.app or the GitHub page linked above. With Homebrew, the command on its site is <code>brew install --cask snowhush</code>. Other pages use similar names, so check the address first.</p>
      <h2>Our verdict</h2>
      <p>Try Snowhush first. It costs nothing, and you’ll soon know whether you want more than it offers.</p>
    </>, faq: [
      { q: "Is Snowhush really free?", a: "Yes. It’s free to download and use. The maker accepts support through GitHub." },
      { q: "Is Snowhush open source?", a: "The code is public, but its license doesn’t allow selling it or anything built on it. Its own page calls it “source available.”" },
      { q: "Does Snowhush work on macOS 13?", a: "Yes, it runs on macOS 12 or later. Snow that settles inside the wallpaper and on widgets needs macOS 14." },
      { q: "Does Tumblesky have multiplayer snowball fights?", a: "No. You can throw snowballs and use a slingshot, but only on your own Mac." },
      { q: "Will people see the snow when I share my screen?", a: "Snowhush hides it by default. Tumblesky doesn’t have a setting for that, so turn the weather off before a call if you don’t want it seen." }
    ], related: ["free-snow-and-weather-apps-for-mac", "snowy-alternatives", "snow-on-mac-desktop"] };
export default guide;
