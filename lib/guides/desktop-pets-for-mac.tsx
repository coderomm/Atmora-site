/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Shot, Table, type Guide } from "@/lib/guide-kit";
const app = (name: string, to: string) => <Out key={name} to={to}>{name}</Out>;
const store = (name: string, id: string) => app(name, `https://apps.apple.com/us/app/id${id}`);
const guide: Guide = { slug: "desktop-pets-for-mac", group: "Compare", short: "Desktop pets and playful apps", title: "Desktop pets for Mac, and other playful little apps", image: "og-fireflies.jpg", date: "2026-12-26", updated: "2026-12-26",
    description: "Cats in the Dock, characters that climb your windows and toys for a slow afternoon. Mac desktop pets compared by price, macOS version and personality.",
    body: <>
      <p><strong>For a free pet, start with Pets Therapy, which has 37 that never cost anything. For a cat in your Dock, get Dockitty. For a whole box of toys, Party Hearty is $1.99.</strong></p>
      <p className="aside">We make Tumblesky, a weather app and not a pet app, so we have little to sell you here. The details come from each maker’s page or store listing on {CHECKED}. We haven’t lived with these pets ourselves.</p>
      <h2>Which kind of pet do you want?</h2>
      <ul>
        <li><b>One that wanders.</b> It walks along the Dock and sits on your windows. Pets Therapy and Shimejiko do this.</li>
        <li><b>One that stays put.</b> Dockitty can live in its Dock icon, and BongoCat taps along in a small window.</li>
        <li><b>One that needs you.</b> Tamadochi needs feeding, cleaning up after and sometimes medicine.</li>
        <li><b>One that belongs to the weather.</b> Some seasonal apps come with animals. They’re further down.</li>
      </ul>
      <h2>Pets, side by side</h2>
      <Table head={["App", "Price", "Needs", "The catch"]} rows={[
        [app("Pets Therapy", "https://pets-therapy.com/desktop-pets-for-mac.html"), "37 pets free. More for $5.99 a year or $9.99 once", "macOS 12", "Most of its 100-plus pets are in the paid part"],
        [store("Dockitty", "6743999434"), "Free, packs from $2.99", "macOS 14.6", "Many cats are paid extras"],
        [app("BongoCat", "https://github.com/ayangweb/BongoCat"), "Free, open source", "Not stated", "It reacts to every key, so it has to notice your typing"],
        [app("Shimejiko", "https://shimejiko.app/"), "Free, Pro $5.99", "macOS 14", "Free shows one kind of character at a time, up to three copies"],
        [app("MicroJoyz", "https://microjoyz.com/"), "$9.99 after a three-day trial", "Not stated on its site", "Your card is charged unless you cancel in time"],
        [store("Tamadochi", "6812174530"), "$1.99", "macOS 13", "It’s a game to look after, not a pet to ignore"],
        [store("Macopet", "6830164265"), "Free, subscription from $6.99 a month", "macOS 13, Apple silicon", "Extra play and food are paid for in the app"],
        [store("Party Hearty", "6829178554"), "$1.99", "macOS 14", "A lot going on if you wanted one quiet cat"],
      ]} />
      <h2>What each one is like</h2>
      <h3>Pets Therapy: the big free one</h3>
      <p>Cats, dinosaurs, birds and fish in pixel art. They walk along window borders, chat when they meet and take naps. You can feed them, give them toys or import your own drawings, all without paying. The maker says the free pets have no ads and no time limit.</p>
      <h3>Dockitty: a cat that is the icon</h3>
      <p>Most desktop pets sit above the Dock. This one lives inside it. Drag a file onto the cat to feed it, right-click to make it jump or sleep, or let it out to roam and nap on your windows. It was last updated on December 22, 2026.</p>
      <h3>BongoCat: a cat that works when you work</h3>
      <p>You’ve probably seen the meme. Its paws hit the table each time you press a key, click the mouse or push a gamepad button. It has about 25,000 stars on GitHub, its code is public, and its page says it works with no network access. That’s worth knowing for anything that reacts to your keyboard.</p>
      <h3>Shimejiko: for characters you already love</h3>
      <p>Shimeji are little figures that climb your screen, an old idea from Windows. Shimejiko brings them to the Mac and opens existing character packs. Its characters sit on the notch, and in the version from its own site they notice when you knock on your MacBook. Apple’s rules keep that trick out of the App Store version. Pro was on sale for $4.79 when we looked.</p>
      <h3>MicroJoyz: a friend with a to-do list</h3>
      <p>You can throw him around, hand him files, set reminders and send him to a friend’s Mac. A separate MicroJoyz+ subscription adds a companion that remembers your conversations, for $7.69 a month. You don’t need it for the pet. Read the trial terms first, because it charges the card you give it.</p>
      <h3>Tamadochi and Macopet: pets with needs</h3>
      <p>Tamadochi is a pocket pet from the nineties, moved to your screen. Feed it, clean its room, play its eight small games. Macopet is a dachshund that wanders your windows, wags when you stroke it and learns tricks. Check what Macopet’s free part includes before you get attached.</p>
      <h2>Playful apps that aren’t quite pets</h2>
      <p><b>{store("Party Hearty", "6829178554")}</b> is closer to a toy box. A cat walks along the top of your browser, thirty visitors drop in to be caught, and there are confetti cannons, a tiny drum kit, a disco ball and an aquarium. It also has rain and snow that meet your windows. After a bad meeting, you can smash the screen with a pretend hammer.</p>
      <p><b>{store("Festive Lights & Desktop Pets", "6756236292")}</b> puts pets above your Dock and changes its lights for each holiday. It’s free on macOS 13, with a $4.99 Premium upgrade.</p>
      <h2>Weather apps with animals in them</h2>
      <ul>
        <li><b>{app("Fallette", "https://fallette.app/")}</b> gives each season two pets you can dress up. It’s $5.99 at the moment. Here’s <Link href="/guides/tumblesky-vs-fallette">how it differs from ours</Link>.</li>
        <li><b>{store("Windowfall", "6831178637")}</b> ($3.90) has a pixel cat or dog that carries an umbrella when it rains where you live.</li>
        <li><b>{store("Luma", "6841055028")}</b> has a bunny that types when you do. It’s $3.99 after three days, and the weather is free.</li>
        <li><b>{store("Weatherling", "6813641198")}</b> ($1.99) has small creatures called Lings to find and collect.</li>
        <li><b>Tumblesky</b>, which is ours and not out yet, isn’t a pet app. It has a fox that wanders past in the snow and <Link href="/weather/fireflies">fireflies</Link> that gather round a resting pointer. You can’t feed, name or dress anything.</li>
      </ul>
      <Shot src="year-fireflies.webp" w={1440} h={786} alt="A mossy cottage by a pond at dusk with fireflies, behind two windows on a Mac desktop">Fireflies in Tumblesky, on a staged desktop. The nearest thing we have to a pet, and there’s no feeding them.</Shot>
      <h2>Before you adopt</h2>
      <ul>
        <li><b>Will it be in the way?</b> Look for click-through, a size setting and an easy way to hide it.</li>
        <li><b>Will it show up in meetings?</b> A pet drawn on your screen may appear when you share it. Test before the call, or share one window instead of the whole screen.</li>
        <li><b>Does it move too much?</b> If movement distracts you, choose a pet that stays in one place, or see how to <Link href="/guides/stop-things-moving-on-mac">stop things moving on your Mac</Link>.</li>
        <li><b>What does it ask for?</b> A pet needs to know where your windows are. It has no need to see what’s in them.</li>
      </ul>
      <h2>How we chose</h2>
      <p>There are dozens of desktop pets on the App Store, and many are alike. We picked ones that are kept up to date or well known, and that each do something the others don’t. It’s a starting point, not a complete list. We left out Desktop Goose, the famous mischief-maker, because its Mac version is old.</p>
    </>,
    faq: [
      { q: "Is there a free desktop pet for Mac?", a: "Yes. Pets Therapy has 37 pets that stay free, BongoCat is free and open source, and Dockitty and Shimejiko have free versions." },
      { q: "Can I get Shimeji on a Mac?", a: "Shimejiko runs Shimeji-style characters on macOS 14 or later and can open existing packs. It’s free, with a $5.99 Pro upgrade." },
      { q: "Do desktop pets slow down a Mac?", a: "Anything animated uses some power. Pets Therapy suggests running fewer pets at once if you notice it. We haven’t measured any of these apps." },
      { q: "Can desktop pets walk on my windows?", a: "Many can. Pets Therapy, Shimejiko, Dockitty, Macopet and Party Hearty all describe pets that climb, walk or nap on windows." },
      { q: "Does Tumblesky have pets?", a: "No. It has a fox, snowmen and fireflies that come and go with the weather, but no pet to keep." },
    ], related: ["tumblesky-vs-fallette", "best-snow-apps-for-mac", "cozy-mac-desktop"] };
export default guide;
