/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Table, type Guide } from "@/lib/guide-kit";
const app = (name: string, to: string) => <Out key={name} to={to}>{name}</Out>;
const store = (name: string, id: string) => app(name, `https://apps.apple.com/us/app/id${id}`);
const head = ["App", "Price and macOS", "Good for", "The catch"];
const guide: Guide = { slug: "best-snow-apps-for-mac", group: "Compare", short: "Best snow and weather apps", title: "Best snow and weather apps for the Mac desktop", image: "og-blizzard.jpg", date: "2026-12-25", updated: "2026-12-26",
    description: "More than 50 apps that put snow, rain, leaves or lights on a Mac desktop, grouped by what you want, with the price, macOS version and catch for each.",
    body: <>
      <p><strong>For free Christmas snow, get Snowy!. For cheap snow you can play in, Polar Vortex. For your own local weather, Weatherling. For lights, Festivitas.</strong> If you want something that lasts past January, look at the all-season apps below, because there are now plenty of them.</p>
      <p className="aside">We make Tumblesky, which belongs in this field but isn’t out yet, so it isn’t in our picks or our tables. Everything else comes from each app’s own site or App Store page, linked beside it, on {CHECKED}. We haven’t installed them all or tested them side by side.</p>
      <h2>Quick picks</h2>
      <ul>
        <li><b>Free, for Christmas:</b> {store("Snowy!", "6755752326")}. Snow on your windows, light sets and sound, with nothing to buy.</li>
        <li><b>Free, for all seasons:</b> {store("Luma", "6841055028")}. Eight effects at no cost on macOS 14.</li>
        <li><b>Snow as a toy, for a dollar:</b> {store("Polar Vortex", "6832165876")}. Shovel it, plow it or ski down it.</li>
        <li><b>Your real weather:</b> {store("Weatherling", "6813641198")}, for $1.99.</li>
        <li><b>Holiday lights:</b> {app("Festivitas", "https://festivitas.app/")}, on the menu bar and Dock.</li>
        <li><b>Rain with sound:</b> {app("Rainaissance", "https://rainaissance.app/")}.</li>
        <li><b>Snow with friends:</b> {app("KoiArt", "https://koiart.app/")} sends gifts to their desktops, and the free {app("Snowhush", "https://snowhush.app/")} has snowball fights.</li>
        <li><b>Calm, not play:</b> {store("Brezy", "6787682185")}, with sound and northern lights.</li>
      </ul>
      <h2>How we chose</h2>
      <p>We searched the Mac App Store, GitHub, Gumroad, Homebrew, Setapp and the press for apps that draw weather or seasonal decorations over a Mac desktop. We left out apps that are gone, haven’t been touched for years without a good reason, or look nearly identical to one already here. New ones turn up every week in December, so this list can’t be complete.</p>
      <p>The order inside each table isn’t a ranking. Prices are US prices without tax, and several are Christmas sales. Every price is a single payment unless we say otherwise.</p>
      <h2>Four things to check first</h2>
      <ul>
        <li><b>Does it land on your windows?</b> Some apps pile snow on every window. Others only let it fall, or gather it at the bottom of the screen.</li>
        <li><b>Will you want it in July?</b> A snow app is a December treat. One with blossom and rain gets more use.</li>
        <li><b>How many Macs?</b> One license may cover one Mac or five. App Store purchases follow your Apple Account.</li>
        <li><b>What does it ask for?</b> Drawing snow on windows doesn’t have to need extra permissions, but some apps want Accessibility to find the Dock, and live weather may use your location.</li>
      </ul>
      <h2>Apps for the whole year</h2>
      <Table head={head} rows={[
        [app("KoiArt", "https://koiart.app/"), "$9, or $15 for five computers. macOS 14", "Six weathers, snowmen, a slingshot, friends", "Sales are final, apart from faults"],
        [app("CozyMac", "https://cozymac.app/"), "$9.99. macOS 14", "Ten weathers that follow your city, a fireplace", "One license per computer"],
        [store("Weatherling", "6813641198"), "$1.99. macOS 14", "Live rain, snow, wind and thunder, growing grass, lights around windows", "No blossom, fireflies or snowball play listed"],
        [store("Wonderfall", "6755106853"), "$3.99. macOS 14.6", "Six themes, plus your own pictures falling", "No northern lights or fireworks listed"],
        [app("DreamyMac", "https://dreamymac.com/"), "$7.99 for one theme, $19.99 for all 16. macOS 12", "Whole worlds, from sakura to sea life. 14-day refund", "The full set costs more than most apps here"],
        [store("Luma", "6841055028"), "Effects free, extras $3.99. macOS 14", "Eight effects and a typing bunny", "The bunny and activities stop after three days unless you pay"],
        [app("Glimmer", "https://getglimmer.dev/"), "$10. macOS 13", "Six weathers, snowmen, a snowplow and gnomes", "First launch needs Open Anyway in System Settings"],
        [app("Deskora", "https://deskora.dev/"), "$9.99 for two Macs. macOS 14", "Eight effects, including fog and hail. 14-day refund", "Uses Accessibility permission"],
        [app("Fallette", "https://fallette.app/"), "$5.99 on sale. macOS 14", "Pets, scenery and a paper-craft style", "More about decorating than playing"],
        [store("Brezy", "6787682185"), "$3.99 after three days. macOS 14", "13 calm scenes with sound", "Snow isn’t said to land on windows"],
        [store("SnowWall", "6809149964"), "Snow and rain free, Pro $14.99. macOS 26", "15 effects, Shortcuts, Siri and Focus", "Won’t run on macOS 15 or earlier"],
        [app("Flurry", "https://www.flurrydesk.app/"), "$6.99 on sale. macOS 14", "Knock or tilt a MacBook to move the snow", "Snow, leaves and rain only"],
        [app("Snowhush", "https://snowhush.app/"), "Free. macOS 12", "Snow, leaves, rain, blossom, snowball fights", "Copies exist, so use its own site"],
        [store("Flakes Pro", "6833933155"), "$3.99. macOS 13", "Ten weathers that change with the calendar", "No snowmen listed. The free Lite version doesn’t pile up"],
        [store("Holidesk: Desktop Seasons", "6841827536"), "$1.99. macOS 14", "Thirteen themes, with flowers and birds on the Dock", "Brand new: version 1.0, from December 21"],
        [store("Seasonfall", "6837733037"), "$9.99. macOS 14", "Hand-drawn landscapes for four seasons", "Costs more than many apps like it"],
        [store("Frostpane", "6832071817"), "$2.99 after three days. macOS 12", "Eight effects, including bubbles and sunbeams", "Stops after the trial until you unlock it"],
        [store("Windowfall", "6831178637"), "$3.90. macOS 14", "A pixel cat or dog out in your local weather", "Uses Seoul’s weather if location is off"],
        [app("Cozyflake", "https://cozyflake.com/"), "Snow $6, everything $12. macOS 14", "Blow at the microphone to clear the snow. Works on all your Macs", "Other seasons, Santa and lights need the $12 pack"],
        [app("Snowy Mac", "https://snowymac.app/"), "$2.99. macOS 14", "Weather, lights and sound in one small app", "Easy to confuse with Snowy!, which is separate"],
        [store("Desktop Drift: Seasons", "6838549684"), "Leaves free, all $4.99. macOS 13", "Soft sound and a fireside", "Piles up at the bottom of the screen, not on windows"],
      ]} />
      <h2>Apps for snow and Christmas</h2>
      <Table head={head} rows={[
        [store("Snowy!", "6755752326"), "Free. macOS 15.6", "Snow, classic Mac light sets, carols", "Winter only"],
        [store("Polar Vortex", "6832165876"), "$0.99. macOS 14", "A shovel, a plow you drive and a skier", "Winter only"],
        [store("Snowdesk", "6842546244"), "Free. macOS 13", "Snowmen, Santa, lights and New Year fireworks", "Winter only"],
        [store("Snowtop", "6836515699"), "Free, unlock $6.99. macOS 14", "Penguins, an Advent calendar and sixteen worlds", "Free snow falls but doesn’t settle"],
        [app("Snowbank", "https://getsnowbank.app/"), "$4.99 for three Macs. macOS 14", "Rolling, sweeping, and a garland with bulbs to pop", "Winter only"],
        [app("OnMac", "https://onmac.app/"), "$9.99 for two Macs. macOS 14", "Advent finds, icicles and mittens for your pointer", "Other seasons are only promised"],
        [app("Deskflake", "https://deskflake.com/"), "$7.99. macOS 14", "Ten decorations and a cable car", "Winter only"],
        [app("Snowfall", "https://snowfallmac.com/"), "$7.99 for three computers. macOS 26", "Snow on icons too. 14-day refund", "Needs an M1 or later and macOS 26"],
        [app("snowmac", "https://snowmac.app/"), "$8 once, or $4 a month. macOS 13", "Holiday radio. Mac and Windows", "The monthly plan passes the one-time price in the third month"],
        [app("CozySnow", "https://cozysnow.app/"), "$5.99 on sale. macOS 13", "A yeti, frosted glass and a snowplow. 14-day refund", "You choose a Mac or a Windows key"],
        [app("CozySky", "https://cozysky.app/"), "$9. macOS 14", "Quiet drifts, icicles and snowmen", "Fewer extras than cheaper apps here"],
        [app("Snowsweep", "https://prori.ai/products/snowsweep--9390619c-4ab5-42ec-bf32-1c472477e66a"), "$2.99. macOS 13", "Santa or a penguin sweeps up after the snow", "We found a directory listing, not its own site"],
        [store("Flurries", "6757808280"), "$3.99. macOS 15", "Fine control over the flakes, plus leaves", "Doesn’t mention settling on windows"],
        [store("Snow Now", "6819962885"), "Free, Pro $2.99. macOS 14", "Snow and Dock lights without paying", "The train, tree and fireplace are in Pro"],
        [store("Deskfall", "6841015911"), "Free, Christmas Pack $2.99. macOS 14", "Dressing a snowman and taking his photo", "Version 1.0, only days old"],
        [store("FrostBit", "6838978255"), "$1.49. macOS 13", "More than 60 visitors to spot", "The show is for when you step away"],
        [store("iSnow", "565963412"), "$0.29. macOS 13.5", "Snow on windows, the moon and northern lights", "Last updated in April 2025"],
      ]} />
      <h2>Apps for rain</h2>
      <Table head={head} rows={[
        [app("Rainaissance", "https://rainaissance.app/"), "$6.99 for five Macs. macOS 14", "Recorded rain, splashes on windows, Shortcuts", "The trial lasts fifteen minutes"],
        [app("lo-rain", "https://lorain.app/"), "$2 a month, or a lifetime license. macOS 14", "Rain plus living wallpapers and music", "Apple silicon only"],
        [store("RainDesk", "6807055401"), "$3.99. macOS 14", "21 scenes with focus sessions", "Stays behind your windows by default"],
        [store("WeatherScreen", "6828317593"), "Free, Pro $1.99. macOS 14", "Six moods with sound", "Free use stops after 10 minutes a day"],
        [store("Cozy Little Weather", "6821870887"), "Rain free, Plus $0.99. macOS 14", "Water running along window edges", "Snow, storms and stars are in Plus"],
        [store("Chrysalism", "6813643249"), "$0.99. macOS 13", "Plain rain behind your icons", "Rain only, and it doesn’t touch your windows"],
      ]} />
      <h2>Apps for petals and leaves</h2>
      <Table head={head} rows={[
        [store("Hanami", "566340234"), "$0.95. macOS 13.5", "Blossom branches, with petals that settle on windows", "Last updated in March 2025"],
        [store("AutumnLeaves", "566329604"), "$0.95. macOS 13.5", "Leaves, mushrooms and chipmunks", "Last updated in March 2025"],
        [store("Falling", "6639612868"), "Free. macOS 15", "Several kinds of blossom, rain and fireflies", "The listing says very little"],
      ]} />
      <h2>Apps for holiday lights</h2>
      <Table head={head} rows={[
        [app("Festivitas", "https://festivitas.app/"), "From €4. macOS version not stated", "Lights that react to your mouse, and Shortcuts", "Needs Accessibility permission to find the Dock"],
        [store("Festive Lights & Desktop Pets", "6756236292"), "Free, Premium $4.99. macOS 13", "Six holidays, from Halloween to Easter", "Some themes and pets may need Premium"],
        [store("Desktop Lights", "6809770698"), "Free, most packs $2.99. macOS 13", "Christmas, Lunar New Year and Filipino parols", "The holiday designs are sold in packs"],
        [store("String Lights", "6837869416"), "$3.99. macOS 14", "Very detailed bulb choices", "Version 1.0. More holidays are only planned"],
        [store("Dockio", "6739226182"), "$4.99. macOS 14", "Lights and characters around the Dock", "May ask for Screen Recording permission"],
        [app("Holiday Desktop", "https://www.holidaydesktop.com/"), "$99.99 list price. macOS 14", "Lights and snow, with a 30-second demo", "By far the highest list price here. Apple silicon only"],
      ]} />
      <p>Not ready to spend anything? Our list of <Link href="/guides/free-snow-and-weather-apps-for-mac">free snow and weather apps</Link> separates the ones that stay free from the ones that only start that way.</p>
      <h2>Often mentioned, but different</h2>
      <p>Live wallpaper apps play a scene behind your windows. They don’t know where the windows are, so nothing lands on them. {store("Desktop Weather: Live Scenes", "6834563757")}, {store("Skyline", "6832001182")} and {store("Niwa", "6832880896")} are examples with weather in them. Our guide to <Link href="/guides/moving-wallpaper-mac">moving wallpaper</Link> covers that kind.</p>
      <p>If it’s a character you want, not weather, see <Link href="/guides/desktop-pets-for-mac">desktop pets for Mac</Link>.</p>
      <h2>Where Tumblesky will fit</h2>
      <p>This is our own app, so treat this part as an introduction, not a recommendation. Tumblesky has nine weathers: snow, blizzard, blossom, rain, fireflies, leaves, shooting stars, <Link href="/weather/northern-lights">northern lights</Link> and <Link href="/weather/fireworks">fireworks</Link>. Snow piles up on your windows, and you can roll it, stack it and fire it from a slingshot. It will need macOS 14 and asks for no extra permissions.</p>
      <p>It will cost $15 for one Mac, which is more than most of the apps above. It has no sound, doesn’t follow your local weather and doesn’t work with Shortcuts, and we haven’t announced a trial. If any of those matters to you, one of the others will suit you better.</p>
      <p>Is something here out of date? <Link href="/#contact">Tell us</Link> and we’ll fix it.</p>
    </>,
    faq: [
      { q: "What is the best free snow app for Mac?", a: "For Christmas, try Snowy!, which is free with no ads and needs macOS 15.6. On an older Mac, Snowdesk is free on macOS 13 and Snowhush on macOS 12." },
      { q: "Which app shows my real weather on the desktop?", a: "Weatherling, CozyMac, KoiArt, Wonderfall, Brezy and Windowfall can all follow your local weather. Weatherling costs the least of the six, at $1.99." },
      { q: "Do these apps slow down a Mac?", a: "Many say they lower their frame rate on battery or pause for full-screen apps. We haven’t measured them. If you notice a difference, open Activity Monitor with the app on, then off, and compare." },
      { q: "Do snow apps need special permissions?", a: "Often not. Several say they only read where your windows are. Festivitas asks for Accessibility to find the Dock, and Dockio may ask for Screen Recording." },
      { q: "Is there a snow screen saver for Mac?", a: "That’s a different kind of app. A screen saver plays when you’ve stopped working, while the apps here draw over the desktop you’re using. FrostBit and Snow Focus come close: their snow can start when you step away." },
      { q: "Will snow apps work on an Intel Mac?", a: "Many do. Snowfall, lo-rain and Holiday Desktop need Apple silicon. Check the app’s own page before you buy." },
    ], related: ["free-snow-and-weather-apps-for-mac", "tumblesky-vs-koiart", "snow-on-mac-desktop"] };
export default guide;
