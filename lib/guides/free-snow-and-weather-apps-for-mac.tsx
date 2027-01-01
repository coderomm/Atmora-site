/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Table, type Guide } from "@/lib/guide-kit";
const app = (name: string, to: string) => <Out key={name} to={to}>{name}</Out>;
const store = (name: string, id: string) => app(name, `https://apps.apple.com/us/app/id${id}`);
const guide: Guide = { slug: "free-snow-and-weather-apps-for-mac", group: "Compare", short: "Free snow and weather apps", title: "Free snow and weather apps for Mac: what’s really free", image: "og-snow.jpg", date: "2026-12-26", updated: "2027-01-01",
    description: "Which Mac snow, rain and holiday light apps are free for good, which are free in part, and which need extra steps to open. Checked in December 2026.",
    body: <>
      <p><strong>Yes, you can have good snow on a Mac for nothing. Start with Snowy! on macOS 15.6 or later, or Snowdesk on macOS 13 or 14. For rain, leaves and blossom too, get Luma or Snowhush.</strong> None of those four runs out after a few days.</p>
      <p className="aside">We make a paid app, Tumblesky. It isn’t free, so it isn’t on this list. We read each app’s store page or website on {CHECKED} and went by what they say. We didn’t install them all.</p>
      <h2>What we counted as free</h2>
      <p>“Free” on an App Store button can mean anything from a gift to a three-day trial. We opened every listing, looked for in-app purchases and sorted the apps by what you can still use next month without paying. There are surely good ones we missed, especially on GitHub.</p>
      <h2>Free, with nothing to buy</h2>
      <Table head={["App", "Needs", "What you get", "The catch"]} rows={[
        [store("Snowy!", "6755752326"), "macOS 15.6", "Snow on windows and the Dock, bulbs, classic Mac light sets with carols", "Winter only"],
        [store("Snowdesk", "6842546244"), "macOS 13", "Snow on windows, snowballs, snowmen, lights, Santa, New Year fireworks", "Winter only. A new and little-known app"],
        [app("Snowhush", "https://snowhush.app/"), "macOS 12", "Snow, leaves, rain and blossom, plus snowball fights with friends", "The code is public, but not for commercial reuse"],
        [app("Griswold", "https://github.com/chriskearney/griswold"), "macOS 13", "Snow on windows, lights round every screen, a runaway squirrel", "Christmas is the whole idea"],
        [store("Snow Focus", "6756919747"), "macOS 13", "Snow, blossom or rain, real weather and a focus timer", "It has an optional $1.99 tip"],
        [store("Let It Snow Desktop", "6755482420"), "macOS 14", "Quiet weather behind your windows that can follow the forecast", "Nothing lands on the windows"],
        [store("Falling", "6639612868"), "macOS 15", "Several blossoms, bamboo leaves, rain and fireflies", "Very little is explained before you install"],
      ]} />
      <h3>If you only try one</h3>
      <p>Snowy! has the fullest Christmas. Beyond snow it hangs lights, plays carols from its old-style Mac sets, and the version from its own site can even put sweaters on your windows. Snowdesk does more of the building and throwing, and runs on older Macs.</p>
      <h2>Free for part of it</h2>
      <p>Here the free part keeps working, and you pay only for more. The right column tells you what’s missing.</p>
      <Table head={["App", "Needs", "Stays free", "What costs money"]} rows={[
        [store("Luma", "6841055028"), "macOS 14", "All eight effects and their wallpapers", "The bunny and activities, $3.99"],
        [store("SnowWall", "6809149964"), "macOS 26", "Snowfall and Rain. Christmas too, in December", "The other effects, $14.99"],
        [store("Weather Desktop", "6830081083"), "macOS 12", "Free download with five weathers that land on windows", "A $2.99 Pro upgrade. The page doesn’t say what it adds"],
        [store("Snow Now", "6819962885"), "macOS 14", "Snow on windows, and lights on the menu bar and Dock", "Train, tree, fireplace and photo frame, $2.99"],
        [store("Deskfall", "6841015911"), "macOS 14", "Snow on windows and snowman building", "Christmas Pack, $2.99"],
        [store("Snowtop", "6836515699"), "macOS 14", "Falling snow, from flurry to blizzard", "Snow that settles, and everything else, $6.99"],
        [store("Flakes Lite", "6833933081"), "macOS 13", "Petals, rain, leaves and snow that follow the calendar", "Piles on windows are in Flakes Pro, $3.99"],
        [store("Desktop Drift: Seasons", "6838549684"), "macOS 13", "Autumn leaves", "Snow, rain, blossom, fireside and sound, $4.99"],
        [store("Cozy Little Weather", "6821870887"), "macOS 14", "Rain with sound", "Snow, stars, storms and northern lights, $0.99"],
        [store("Festive Lights & Desktop Pets", "6756236292"), "macOS 13", "Free download with holiday lights", "Premium, $4.99"],
        [store("Desktop Lights", "6809770698"), "macOS 13", "Classic string lights, plus hearts and smiles", "Holiday packs, mostly $2.99 each"],
      ]} />
      <h2>Free to download, but not to keep</h2>
      <p>These aren’t tricks. They just aren’t free apps, whatever the button says.</p>
      <ul>
        <li>{store("WeatherScreen", "6828317593")} gives you every scene for 10 minutes a day. Unlimited use is $1.99.</li>
        <li>{store("Frostpane", "6832071817")} stops after three days. The unlock is $2.99.</li>
        <li>{store("Brezy", "6787682185")} also has a three-day trial, then costs $3.99. We <Link href="/guides/tumblesky-vs-brezy">compared it with Tumblesky</Link>.</li>
        <li>{app("lo-rain", "https://lorain.app/")} runs for 48 hours before you choose a plan.</li>
        <li>{app("Fallette", "https://fallette.app/")} lets you explore a preview window. A license puts it on your desktop.</li>
      </ul>
      <h2>Free projects that need some work</h2>
      <p>Hobby projects on GitHub can be wonderful, but macOS may stop you from opening one. That happens when Apple hasn’t checked the app in advance, a step called notarization. It doesn’t mean the app is harmful, and it doesn’t mean it’s safe either.</p>
      <ul>
        <li><b>{app("RainDesktop", "https://github.com/gonzaroman/RainDesktop")}</b> (macOS 14) bounces rain off your title bars, and floods the screen with fish when you’re away. It isn’t notarized, so you have to allow it in Privacy & Security.</li>
        <li><b>{app("Seasons", "https://github.com/LaJuMiRa/Seasons")}</b> (macOS 14, Apple silicon) has snow, leaves, rain and blossom, and grows flowers along the Dock. It needs the same step.</li>
        <li><b>{app("Snow Garland", "https://github.com/astronomer-alkor/snow-garland")}</b> (macOS 13) has snowmen, lights, northern lights and fireworks. There’s no download: you build it yourself with a few commands in Terminal.</li>
      </ul>
      <p>If you do allow an app like this, get it from the project’s own page and look at how recently it was updated. If you’re not comfortable with that, the App Store options above are plenty.</p>
      <h2>How to stay safe with free apps</h2>
      <ol>
        <li>Use the App Store or the maker’s own site. Popular free apps get copied, and Snowhush has many lookalikes.</li>
        <li>Scroll down to In-App Purchases on the App Store page before you click Get.</li>
        <li>Be wary if a snow app asks for Screen Recording. Snow Focus and Griswold both say they settle snow on windows without it.</li>
        <li>In January, quit the app and check System Settings, General, Login Items, so it doesn’t come back every morning.</li>
      </ol>
      <h2>When is it worth paying?</h2>
      <p>If you want snow for two weeks a year, it probably isn’t. Pay when you want something particular, such as recorded rain, a certain pet or more to do. Our <Link href="/guides/best-snow-apps-for-mac">full list of snow and weather apps</Link> has paid ones from $0.29. If you’d rather not install anything at all, our <Link href="/guides/snow-on-mac-desktop">guide to snow on a Mac</Link> covers wallpaper and screen savers too.</p>
    </>,
    faq: [
      { q: "Is there a completely free snow app for Mac?", a: "Yes. Snowy!, Snowdesk, Snowhush and Griswold are free with no paid version that we could find on their pages." },
      { q: "What is the best free rain app for Mac?", a: "Cozy Little Weather keeps its rain and rain sounds free on macOS 14. Luma has free rain among its eight effects. SnowWall has free rain on macOS 26." },
      { q: "Which free snow app works on an older Mac?", a: "Snowhush runs on macOS 12, though some features need macOS 14. Snowdesk, Snow Focus and Griswold run on macOS 13." },
      { q: "Is Tumblesky free?", a: "No. Tumblesky costs $6 for one Mac, paid once. There’s no free trial, but you can get a full refund within 14 days." },
      { q: "Why does macOS say it can’t check an app?", a: "It means Apple hasn’t notarized that app. You can still allow it in System Settings, Privacy & Security, but do that only if you trust where it came from." },
    ], related: ["best-snow-apps-for-mac", "tumblesky-vs-snowy", "tumblesky-vs-luma", "snow-on-mac-desktop"] };
export default guide;
