/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Shot, Table, Soon, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "rain-on-mac-desktop", group: "How to", short: "Rain you can see and hear", title: "Rain on your Mac: how to see it and hear it", image: "og-rain.jpg", date: "2026-12-26", updated: "2026-12-26",
  description: "macOS has a free rain sound built in. Turn it on, pick a rainy picture, then add falling rain if you like. Steps, free apps, and how to keep the lightning calm.",
  body: <>
    <p><strong>Start with the sound, because it’s already on your Mac: turn on Background sounds in Accessibility settings and choose rain. Then set a dark, wet picture as your wallpaper. For rain that actually falls, add an app.</strong></p>
    <h2>1. Turn on the rain sound</h2>
    <ol>
      <li>Open System Settings, click <b>Accessibility</b>, then <b>Audio</b>.</li>
      <li>Turn on <b>Background sounds</b>.</li>
      <li>Click <b>Choose</b> and pick a rain sound. The download button beside it gets a higher-quality version.</li>
      <li>Set the volume, so it sits under your music or your thoughts.</li>
      <li>Turn on the option to stop background sounds when your Mac isn’t in use.</li>
    </ol>
    <p>There’s a timer too, if you listen while you fall asleep. Everything is described on <Out to="https://support.apple.com/guide/mac-help/mchl3061cdc6/mac">Apple’s background sounds page</Out>.</p>
    <h3>Put it one click away</h3>
    <p>In System Settings click <b>Menu Bar</b>, then <b>Add Controls</b>, then <b>Hearing</b>, and add it to the menu bar or Control Center. Now you can start and stop the rain without opening settings.</p>
    <h2>2. Choose a rainy picture</h2>
    <p>Look for a street at dusk, a wet window or a gray harbor, with a lamp or a lit window somewhere in it. Falling drops are pale, so they show against dark areas and disappear over a bright sky.</p>
    <p>Save the picture, Control-click it in the Finder and choose <b>Set Desktop Picture</b>.</p>
    <h2>3. Make it rain</h2>
    <p>macOS has no rain effect for the desktop. Apps do it in two ways: some move the whole wallpaper, and some let drops fall over your own picture and hit your windows. Here are a few that rain. Prices and versions are from their own pages on 26 December 2026, and we haven’t tested them.</p>
    <Table head={["App", "Rain", "Sound", "Price", "Needs"]} rows={[
      [<Out key="a" to="https://apps.apple.com/us/app/id6821870887">Cozy Little Weather</Out>, "Runs along window edges", "Yes", "Rain is free", "macOS 14"],
      [<Out key="b" to="https://apps.apple.com/us/app/id6830081083">Weather Desktop</Out>, "Bounces off windows", "Not stated", "Free", "macOS 12"],
      [<Out key="c" to="https://rainaissance.app/">Rainaissance</Out>, "Splashes on windows, recorded storms", "Yes", "$6.99 for up to five Macs", "macOS 14"],
      [<Out key="d" to="https://apps.apple.com/us/app/id6813643249">Chrysalism</Out>, "Behind your windows", "Not stated", "$0.99", "macOS 13"],
    ]} />
    <h2>Rain in Tumblesky</h2>
    <p>We make Tumblesky, and <Link href="/weather/rain">rain</Link> is one of its nine weathers. Drops splash on your window tops, a soft mist hangs behind your windows, and there’s a distant flash now and then. It has no sound at all, so it goes well with step 1. If rain is the only weather you want, one of the apps above may suit you better.</p>
    <Shot src="year-rain.webp" w={1440} h={786} alt="Rain falling over a dusky street with a red tram, on a Mac desktop with two windows">Rain in Tumblesky, on a staged desktop with the amount turned up.</Shot>
    <Soon />
    <ol>
      <li>Click Tumblesky in the menu bar and choose <b>Rain</b>.</li>
      <li>Open Settings and move the slider between light drizzle and heavy rain.</li>
      <li>Turn <b>Lightning</b> on or off.</li>
    </ol>
    <h2>If flashes bother you</h2>
    <p>Look for a lightning switch in whichever app you use. In Tumblesky, lightning starts switched off if your Mac is set to Reduce Motion, and if you turn it on anyway the flashes are softer. For everything else on screen, see <Link href="/guides/stop-things-moving-on-mac">how to stop things moving</Link>.</p>
  </>,
  faq: [
    { q: "Does a Mac have a built-in rain sound?", a: "Yes. Open System Settings, click Accessibility, then Audio, turn on Background sounds and choose rain. It’s free and keeps playing while you use other apps." },
    { q: "Is there a free rain effect for the Mac desktop?", a: "Yes. On 26 December 2026, Weather Desktop was free, and the rain in Cozy Little Weather was free. macOS itself has no rain effect." },
    { q: "Does Tumblesky have rain sounds?", a: "No. Tumblesky has no sound. Use the background sounds in macOS alongside it." },
    { q: "Why can’t I see the rain on my wallpaper?", a: "Raindrops are pale and thin, so a bright picture hides them. Try a darker one, such as a street at night." },
  ], related: ["cozy-mac-desktop", "moving-wallpaper-mac", "stop-things-moving-on-mac"] };
export default guide;
