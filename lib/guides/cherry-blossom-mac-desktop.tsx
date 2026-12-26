/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { Out, Shot, Table, Soon, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "cherry-blossom-mac-desktop", group: "How to", short: "A cherry blossom desktop", title: "How to put cherry blossom on your Mac desktop", image: "og-cherry-blossom.jpg", date: "2026-12-26", updated: "2026-12-26",
  description: "Pick a blossom picture that suits your screen, set it in two clicks, then add falling petals if you like. What to look for, and the Mac apps that do petals.",
  body: <>
    <p><strong>Find a blossom photo at least as wide as your screen, Control-click it in the Finder and choose Set Desktop Picture. For petals that fall and gather, add an app.</strong> The picture alone gets you most of the way.</p>
    <h2>Choose a picture that works</h2>
    <ul>
      <li><b>Big enough.</b> A 4K picture, 3840 pixels wide, is sharp on most Mac screens. To check yours, choose <b>About This Mac</b> from the Apple menu, click More Info and look under Displays.</li>
      <li><b>Not all pink.</b> A picture that’s blossom from edge to edge makes icons and menus hard to read. Branches across one corner, with sky or water below, leave room.</li>
      <li><b>Darker for petals.</b> Petals are pale. They stand out against evening blue and get lost against white blossom or a bright sky.</li>
      <li><b>Yours, if you can.</b> A photo from a walk last spring beats a stock picture of a famous garden.</li>
    </ul>
    <h2>Set it as your wallpaper</h2>
    <ol>
      <li>Save the picture somewhere it can stay, such as your Pictures folder.</li>
      <li>In the Finder, Control-click it and choose <b>Set Desktop Picture</b>.</li>
      <li>To adjust how it fits, open System Settings and click <b>Wallpaper</b>. The size and position options are at the top.</li>
    </ol>
    <p>From the web, you can Control-click a picture in Safari and choose <b>Use Image as Desktop Wallpaper</b>. In Photos, use the share button and <b>Set Wallpaper</b>. All three are in <Out to="https://support.apple.com/guide/mac-help/mchlp3013/mac">Apple’s guide</Out>. Have several? <Link href="/guides/change-mac-wallpaper-automatically">Put them in a folder and let your Mac shuffle them</Link>.</p>
    <h2>Add falling petals</h2>
    <p>macOS has no petal effect, but these apps do. We checked their own pages on 26 December 2026 and haven’t tested them.</p>
    <Table head={["App", "What the petals do", "Price", "Needs"]} rows={[
      [<Out key="h" to="https://apps.apple.com/us/app/id566340234">Hanami</Out>, "Fall from branches at the top, then pile on windows", "$0.95", "macOS 13.5"],
      [<Out key="l" to="https://apps.apple.com/us/app/id6841055028">Luma</Out>, "One of eight free effects", "Free, with paid extras", "macOS 14"],
      [<Out key="f" to="https://apps.apple.com/us/app/id6833933155">Flakes Pro</Out>, "Gather on windows. One of ten weathers", "$3.99", "macOS 13"],
      [<Out key="w" to="https://apps.apple.com/us/app/id6755106853">Wonderfall</Out>, "Gather at the bottom, with a broom to clear them", "$3.99", "macOS 14.6"],
    ]} />
    <p>Only want blossom, for a few weeks a year? Hanami does that one thing. An app with several seasons makes more sense if you’d like something falling in October too.</p>
    <h2>Petals in Tumblesky</h2>
    <p>This is ours. In Tumblesky, <Link href="/weather/cherry-blossom">petals</Link> drift down over your own picture and settle along the tops of your windows. Every so often a gust brings a short flurry in from the side. Shake a window and its petals scatter.</p>
    <Shot src="year-spring.webp" w={1440} h={786} alt="Cherry trees over a stream beside a thatched house, with petals falling on a Mac desktop">Sakura in Tumblesky, on a staged desktop.</Shot>
    <Soon />
    <ol>
      <li>Click Tumblesky in the menu bar and choose <b>Sakura</b>.</li>
      <li>Open Settings and move the slider from a few petals to a flurry. Start low if you’re working.</li>
    </ol>
    <h2>When to switch</h2>
    <p>Blossom season depends on where you live and on the weather that year. Many people think of March and April. Your desktop has no such limits, and when you’re ready for something else, <Link href="/guides/cozy-mac-desktop">here’s an idea for each season</Link>.</p>
  </>,
  faq: [
    { q: "How do I set a cherry blossom wallpaper on a Mac?", a: "Save the picture, Control-click it in the Finder and choose Set Desktop Picture. In Safari you can Control-click a picture and choose Use Image as Desktop Wallpaper." },
    { q: "What size should a Mac wallpaper be?", a: "At least as wide as your screen in pixels. A 4K picture, 3840 pixels wide, is sharp on most Mac screens." },
    { q: "Can cherry blossom petals fall on my Mac desktop?", a: "Yes, with an app. Luma includes petals for free, and Hanami costs $0.95 in the US as of 26 December 2026. macOS has no petal effect of its own." },
    { q: "Why are the petals hard to see?", a: "Petals are pale, so a bright or very pink picture hides them. Try an evening scene with a darker sky." },
  ], related: ["change-mac-wallpaper-automatically", "cozy-mac-desktop", "free-snow-and-weather-apps-for-mac"] };
export default guide;
