import type { ReactNode } from "react";
import Link from "next/link";
/* eslint-disable react/no-unescaped-entities */
/** Longer reads. Each answers one real question. Facts about other apps were checked on CHECKED, from the pages linked beside them. */
export const CHECKED = "25 December 2026";
export type Guide = { slug: string; group: "How to" | "Compare"; title: string; short: string; description: string; image: string; date: string; body: ReactNode };
const Out = ({ to, children }: { to: string; children: ReactNode }) => <a href={to} target="_blank" rel="noopener">{children}</a>;
const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="table" role="region" aria-label="Comparison table" tabIndex={0}><table><thead><tr>{head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, k) => k ? <td key={k}>{c}</td> : <th key={k} scope="row">{c}</th>)}</tr>)}</tbody></table></div>);
const Soon = () => <p className="aside">Tumblesky is made by us, and it’s coming soon: you can’t buy or download it yet. <Link href="/#pricing">See the plans</Link>.</p>;

export const GUIDES: Guide[] = [
  { slug: "snow-on-mac-desktop", group: "How to", short: "Make it snow on your Mac", title: "How to make it snow on your Mac desktop", image: "og-snow.jpg", date: "2026-12-25",
    description: "Three ways to get falling snow on a Mac: a desktop snow app, a moving wallpaper or a screen saver. What each one does, and how to set it up and turn it off.",
    body: <>
      <p><strong>macOS has no switch for desktop snow, so you need an app.</strong> A snow app draws flakes over your desktop while you work. If you only want something pretty in the background, a moving wallpaper or a screen saver will do.</p>
      <h2>Pick the kind of snow you want</h2>
      <Table head={["", "Snow app", "Moving wallpaper", "Screen saver"]} rows={[["Shows while you work", "Yes", "Yes, behind your windows", "No"], ["Snow lands on windows", "In some apps", "No", "No"], ["Keeps your own wallpaper", "Usually", "No", "Yes"], ["Good for", "Playing with", "A calm backdrop", "When you step away"]]} />
      <h2>Snow that lands on your windows</h2>
      <p>Several Mac apps do this. <Link href="/guides/best-snow-apps-for-mac">Our list of snow and weather apps</Link> covers the ones you can get today, including free ones.</p>
      <h2>How it works in Tumblesky</h2>
      <Soon />
      <ol><li>Open Tumblesky from the menu bar and choose <b>Snow</b>. Pick <b>Blizzard</b> if you want wind and fog.</li><li>Open <b>Settings</b> and set how much snow falls, how fast, and which way the wind pushes it.</li><li>Choose how deep the drifts get. They build up on window tops, the Dock and the bottom of the screen.</li><li>Choose whether any snow falls in front of your windows: none, a few flakes, or all of it.</li></ol>
      <p>Then play with it. Shake a window and its snow flies off. Hold on the snow and roll it to make a snowball, and pile up three for a snowman.</p>
      <h2>Keep it out of the way</h2>
      <ul><li><b>Clear the snow:</b> choose Clear the Piles in the menu.</li><li><b>Stop it for a while:</b> use the on/off switch, which turns off all the weather without quitting.</li><li><b>Films, games and slides:</b> it pauses for full-screen apps.</li><li><b>More than one screen:</b> choose which ones get snow.</li></ul>
      <p>See it moving on the <Link href="/weather/snow">snow page</Link>.</p>
    </> },
  { slug: "best-snow-apps-for-mac", group: "Compare", short: "Best snow and weather apps", title: "Best snow and weather apps for the Mac desktop", image: "og-blizzard.jpg", date: "2026-12-25",
    description: "Snow and weather apps for the Mac desktop compared by effects, price and macOS version, with free options. Written by the makers of Tumblesky.",
    body: <>
      <p className="aside">We make Tumblesky, one of the apps in this field. It isn’t out yet, so we haven’t ranked it. We compared the others from their own pages and App Store listings on {CHECKED}. We haven’t tested them side by side.</p>
      <h2>Quick picks</h2>
      <ul>
        <li><b>For holiday lights:</b> <Out to="https://festivitas.app/">Festivitas</Out> puts them on your menu bar and Dock.</li>
        <li><b>For your real local weather:</b> <Out to="https://apps.apple.com/us/app/weatherling-live-weather-fx/id6813641198">Weatherling</Out>.</li>
        <li><b>For free snow and rain:</b> <Out to="https://apps.apple.com/us/app/snowwall-desktop-snowfall/id6809149964">SnowWall</Out>, if you’re on macOS 26.</li>
        <li><b>For quiet snow behind your windows:</b> <Out to="https://apps.apple.com/us/app/let-it-snow-desktop/id6755482420">Let It Snow Desktop</Out>.</li>
        <li><b>For a snow game:</b> <Out to="https://apps.apple.com/us/app/polar-vortex-desktop-snow/id6832165876">Polar Vortex</Out>.</li>
        <li><b>For several seasons plus snow play:</b> <Out to="https://getglimmer.dev/">Glimmer</Out>.</li>
      </ul>
      <h2>Side by side</h2>
      <Table head={["App", "What falls", "Price", "Needs"]} rows={[
        ["Festivitas", "Lights and snow", "From €4, once", "See its site"], ["Glimmer", "Snow, rain, blossom, leaves, fireflies, shooting stars", "$10, once", "macOS 13"], ["SnowWall", "15 effects", "Free for snow and rain; Pro $14.99", "macOS 26"],
        ["Weatherling", "Rain, snow, fog, leaves, sunlight", "$1.99, once", "macOS 14"], ["Polar Vortex", "Snow, lights, Santa", "$0.99", "macOS 14"], [<Out key="d" to="https://apps.apple.com/us/app/desktop-drift-seasons/id6838549684">Desktop Drift: Seasons</Out>, "Leaves, snow, rain, blossom, fireside", "Leaves free; everything $4.99", "macOS 13"],
        ["Let It Snow Desktop", "Live weather", "Free", "macOS 14"]]} />
      <p>Prices are from the US listings and can change.</p>
      <h2>What to check before you choose</h2>
      <ul><li><b>Does the snow meet your windows?</b> Some apps pile it up on them. Others keep it behind.</li><li><b>Will you use it in July?</b> A snow-only app is a December treat. One with several seasons lasts longer.</li><li><b>What does it ask for?</b> Some features need extra macOS permissions. Read why before you allow them.</li><li><b>Does it rest?</b> Look for pausing in full-screen apps and a lower frame rate on battery.</li></ul>
      <h2>Where Tumblesky fits</h2>
      <p>Tumblesky has nine weathers, including northern lights and fireworks, plus snowballs, snowmen and a slingshot. It will cost $15 for one Mac, paid once, which is more than the apps above that list a one-time price for everything. It has no sound, doesn’t follow your local weather and doesn’t work with Shortcuts. If you need those, choose one of the others.</p>
      <p>Is something here out of date? <Link href="/#contact">Tell us</Link> and we’ll fix it.</p>
    </> },
  { slug: "tumblesky-vs-festivitas", group: "Compare", short: "Tumblesky vs. Festivitas", title: "Tumblesky vs. Festivitas: which suits your Mac?", image: "og-snow.jpg", date: "2026-12-25",
    description: "Festivitas is for holiday lights and snow. Tumblesky is for nine kinds of weather all year. An honest comparison, including where Festivitas is the better choice.",
    body: <>
      <p className="aside">We make Tumblesky, so weigh this accordingly. Details about Festivitas come from <Out to="https://festivitas.app/">its site</Out>, <Out to="https://simonbs.gumroad.com/l/festivitas">its store page</Out> and <Out to="https://9to5mac.com/2026/11/25/festivitas-brings-holiday-cheer-to-your-mac-with-snow-you-can-shovel/">9to5Mac</Out>, checked on {CHECKED}.</p>
      <p><strong>Choose Festivitas if you want holiday lights on your menu bar and Dock. Choose Tumblesky if you want weather for the whole year that you can play with.</strong> Festivitas is available now. Tumblesky is coming soon.</p>
      <h2>Side by side</h2>
      <Table head={["", "Tumblesky", "Festivitas"]} rows={[["Available", "Coming soon", "Now"], ["Main idea", "Nine kinds of weather", "Holiday lights, plus snow"], ["Snow on windows", "Yes, shake it off", "Yes, shovel it with the mouse"], ["Lights", "Fairy lights along window tops", "Menu bar and Dock, with custom bulbs"], ["To play with", "Snowballs, snowmen, slingshot, snowplough, trees, Santa", "Shoveling and pointer effects"], ["Shortcuts", "No", "Yes"], ["Extra permissions", "None", "For Dock lights and snow on windows"], ["iPhone and iPad", "No", "Yes, a separate app"], ["Price", "$15 for 1 Mac, once", "From €4, once"]]} />
      <h2>Choose Festivitas if</h2>
      <ul><li>Lights are the point. It does far more with them.</li><li>You’d like to automate it with Shortcuts.</li><li>You want lights on your iPhone too.</li><li>You want something today, for less.</li></ul>
      <h2>Choose Tumblesky if</h2>
      <ul><li>You want something for the rest of the year: <Link href="/weather/cherry-blossom">blossom</Link>, <Link href="/weather/rain">rain</Link>, <Link href="/weather/fireflies">fireflies</Link> and <Link href="/weather/autumn-leaves">leaves</Link>.</li><li>You like to build and throw things.</li><li>You’d rather not grant extra permissions.</li></ul>
      <h2>Our verdict</h2>
      <p>For Christmas lights, Festivitas wins. It costs less and it’s here now. Tumblesky is for people who want the weather to stay after the decorations come down.</p>
    </> },
  { slug: "christmas-mac-desktop", group: "How to", short: "Decorate your Mac for Christmas", title: "How to decorate your Mac for Christmas", image: "og-snow.jpg", date: "2026-12-25",
    description: "Ideas for a Christmas Mac desktop: a wintry wallpaper, lights, falling snow, a tree on your Dock and a visit from Santa. Plus how to put it all back in January.",
    body: <>
      <p><strong>Start with a wintry wallpaper, then add lights, then something that moves.</strong> The wallpaper is free and takes a minute. Lights and snow need an app.</p>
      <h2>1. Change the wallpaper</h2>
      <p>Open System Settings, choose Wallpaper and add a photo of your own. A darker picture works best, because lights and snow stand out against it.</p>
      <h2>2. Hang some lights</h2>
      <p><Out to="https://festivitas.app/">Festivitas</Out> hangs lights on your menu bar and Dock, and it’s available now. Tumblesky strings fairy lights along the tops of your windows. <Link href="/guides/tumblesky-vs-festivitas">Here’s how the two compare</Link>.</p>
      <h2>3. Let it snow</h2>
      <p>Our <Link href="/guides/snow-on-mac-desktop">guide to desktop snow</Link> explains the options.</p>
      <h2>4. Add a tree, a snowman and Santa</h2>
      <Soon />
      <ul><li><b>A tree:</b> choose Add a Christmas Tree in the menu, then pick its size, ornaments and topper. Drag it onto a window or the Dock.</li><li><b>A snowman:</b> roll three snowballs and stack them, largest first. He can wear a Santa hat.</li><li><b>Santa:</b> from 1 December he passes overhead every few hours, with one gift a day.</li><li><b>A fox:</b> it wanders along the bottom of the screen, and sometimes knocks over a snowman left alone.</li></ul>
      <h2>Put it all back in January</h2>
      <p>Choose Put my own wallpaper back in Tumblesky’s settings. Then remove the tree, switch off the fairy lights, and change Snow to something for the new season. If you used other apps, quit them and check Login Items in System Settings so they don’t open again.</p>
    </> },
  { slug: "new-year-fireworks-mac", group: "How to", short: "New Year fireworks on your Mac", title: "How to get New Year fireworks on your Mac", image: "og-fireworks.jpg", date: "2026-12-25",
    description: "Put fireworks on your Mac desktop for New Year’s Eve: a show at midnight, fireworks where you click, and how to keep it quiet until the countdown.",
    body: <>
      <p><strong>You need an app that draws fireworks over the desktop, or a fireworks video played full screen.</strong> A video suits a party screen. An app suits a Mac you’re still using.</p>
      <h2>For a party screen</h2>
      <p>Play a fireworks video full screen, turn the sound up, and stop the display from sleeping: open System Settings, choose Lock Screen, and set the display to turn off later.</p>
      <h2>For the desktop, with Tumblesky</h2>
      <Soon />
      <ol><li>Choose <b>Fireworks</b> as your weather and leave it on.</li><li>In Settings, check that <b>New Year</b> is on. A one-minute show starts at midnight on New Year’s Day, by your Mac’s clock.</li><li>Keep the Mac awake, and leave any full-screen app before midnight, because the weather pauses for those.</li></ol>
      <h2>Set them off yourself</h2>
      <p>Turn on <b>Click the desktop to set one off</b> in Settings. A firework then opens wherever you click the desktop. You can also choose Launch a Firework in the menu.</p>
      <h2>Quiet until midnight</h2>
      <p>Turn off <b>Fireworks go up on their own</b>. The sky stays clear until you launch one, or until the New Year show.</p>
      <p>See them on the <Link href="/weather/fireworks">fireworks page</Link>.</p>
    </> },
  { slug: "live-wallpaper-vs-desktop-effects", group: "Compare", short: "Live wallpaper or desktop effect?", title: "Live wallpaper, screen saver or desktop effect?", image: "og-rain.jpg", date: "2026-12-25",
    description: "What’s the difference between a live wallpaper, a screen saver and a desktop effect on a Mac? What each one does, how they use battery, and which to choose.",
    body: <>
      <p><strong>A live wallpaper moves behind your windows. A screen saver plays when you’re away. A desktop effect is drawn over the desktop while you work, so it can react to your windows.</strong></p>
      <h2>Side by side</h2>
      <Table head={["", "Live wallpaper", "Screen saver", "Desktop effect"]} rows={[["Where it plays", "Behind everything", "Over the whole screen", "On top of the desktop"], ["When", "All the time", "When the Mac is idle", "While you work"], ["Can react to windows", "No", "No", "Yes, if the app supports it"], ["Replaces your wallpaper", "Yes", "No", "No"], ["Comes with macOS", "Some do", "Yes", "No"]]} />
      <h2>What about battery?</h2>
      <p>Anything that moves uses some power, and how much depends on the app and your Mac. Look for three things: a lower frame rate on battery, pausing when a full-screen app covers it, and an easy way to switch it off. To check for yourself, open Activity Monitor and compare the Energy tab with the app on and off.</p>
      <h2>Which should you choose?</h2>
      <ul><li><b>A live wallpaper</b> if you want scenery and mostly see your desktop between tasks.</li><li><b>A screen saver</b> if you want a show when you step away and nothing while you work.</li><li><b>A desktop effect</b> if you want the screen to feel alive, or something to fiddle with.</li></ul>
      <h2>Which one is Tumblesky?</h2>
      <p>A desktop effect. Your wallpaper stays, and <Link href="/weather/snow">snow</Link>, <Link href="/weather/rain">rain</Link> or <Link href="/weather/autumn-leaves">leaves</Link> land on your windows. It drops to 30 frames a second on battery, and pauses for full-screen apps, the screen saver and sleep.</p>
      <Soon />
    </> },
];
