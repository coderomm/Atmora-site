/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { CHECKED, Out, Shot, Table, type Guide } from "@/lib/guide-kit";
const guide: Guide = { slug: "tumblesky-vs-festivitas", group: "Compare", short: "Tumblesky vs. Festivitas", title: "Tumblesky vs. Festivitas: which suits your Mac?", image: "og-snow.jpg", date: "2026-12-25", updated: "2026-12-26",
    description: "Festivitas is for holiday lights and snow. Tumblesky is for nine kinds of weather all year. An honest comparison, including where Festivitas is the better choice.",
    body: <>
      <p><strong>Choose Festivitas if you want holiday lights on your menu bar and Dock. Choose Tumblesky if you want weather for the whole year that you can play with.</strong> Festivitas is available now. Tumblesky is coming soon.</p>
      <p className="aside">We make Tumblesky, so weigh this accordingly. Details about Festivitas come from <Out to="https://festivitas.app/">its site</Out>, <Out to="https://simonbs.gumroad.com/l/festivitas">its store page</Out>, <Out to="https://www.macrumors.com/2026/11/24/festivitas-for-mac-2026-update/">MacRumors</Out> and <Out to="https://9to5mac.com/2026/11/25/festivitas-brings-holiday-cheer-to-your-mac-with-snow-you-can-shovel/">9to5Mac</Out>, checked on {CHECKED}. We haven’t tested the two side by side.</p>
      <h2>Festivitas today</h2>
      <p>Festivitas is made by Simon B. Støvring. It started as a string of lights for the Dock and menu bar, and that is still its heart. Snow arrived in 2025. This season’s update, 1.10, added bulbs you design yourself, pointer effects, and snow that settles on windows.</p>
      <p>You choose what to pay, from €4, once. It’s sold on Gumroad rather than the Mac App Store. The lowest macOS version it needs isn’t stated on its pages.</p>
      <h2>Side by side</h2>
      <Table head={["", "Tumblesky", "Festivitas"]} rows={[["Available", "Coming soon", "Now"], ["Main idea", "Nine kinds of weather", "Holiday lights, plus snow"], ["Lights", "Fairy lights along window tops", "Menu bar and Dock, with your own bulbs"], ["Snow on windows", "Yes, shake it off", "Yes, shovel it with the pointer"], ["To play with", "Snowballs, snowmen, slingshot, snowplough, trees, Santa", "Shoveling, lights that react to the pointer, pointer effects"], ["Shortcuts", "No", "Yes, for lights and snow"], ["Extra permission", "None", "For Dock lights and snow on windows"], ["iPhone and iPad", "No", "Yes, a separate app"], ["Price", "$15 for 1 Mac, once", "From €4, once"]]} />
      <h2>The lights are a different class</h2>
      <p>Tumblesky has one kind of light: fairy lights strung along the tops of your windows. Festivitas treats lights as the whole craft. You can set their shape, color, size, spacing and how far the cable hangs. They can twinkle, wave or chase, and fade when your pointer comes near.</p>
      <p>You can also turn a picture of your own into a bulb, then share the design. There are pumpkins, hearts, clovers and eggs too, so the lights work beyond December.</p>
      <h2>Snow: shovel it or build with it</h2>
      <p>Both apps pile snow on your windows and along the bottom of the screen. In Festivitas you clear it with the pointer, like a shovel. In Tumblesky you shake a window and the snow flies off, or you keep it and make something. Roll three snowballs and stack them for a snowman, or load one in the slingshot.</p>
      <Shot src="snowman.webp" w={960} h={854} alt="A snowman built from three snowballs on a Mac desktop in Tumblesky">A snowman in Tumblesky, built from three rolled snowballs.</Shot>
      <h2>The permission question</h2>
      <p>To find your Dock and follow your windows, Festivitas needs a macOS permission. On older systems it’s called Accessibility. From macOS 27.3 it sits under System & App Protection Override, and the warnings there sound alarming.</p>
      <p>Festivitas explains this openly on its store page. It says it only uses the access to locate the Dock and windows, not to read messages, typing or files. You can also say no: menu bar lights, falling snow and pointer effects still work without it.</p>
      <p>Tumblesky doesn’t ask for that permission. It sees where your windows are, never what’s in them.</p>
      <h2>After the holidays</h2>
      <p>This is the plainest difference. When January comes, Festivitas still has lights, and bulbs for a few other holidays. Tumblesky changes season: <Link href="/weather/cherry-blossom">blossom</Link>, <Link href="/weather/rain">rain</Link>, <Link href="/weather/fireflies">fireflies</Link>, <Link href="/weather/autumn-leaves">leaves</Link>, <Link href="/weather/shooting-stars">shooting stars</Link> and <Link href="/weather/northern-lights">northern lights</Link>.</p>
      <h2>Choose Festivitas if</h2>
      <ul><li>Lights are the point.</li><li>You’d like Shortcuts to switch them on at a set time, or start snow when the forecast says so.</li><li>You want matching lights on your iPhone’s Home Screen.</li><li>You want something today, for less.</li></ul>
      <h2>Choose Tumblesky if</h2>
      <ul><li>You want something for the rest of the year.</li><li>You like to build and throw things.</li><li>You’d rather not grant an extra permission.</li><li>You can wait. It isn’t out yet.</li></ul>
      <h2>Could you use both?</h2>
      <p>They do different jobs, so lights from one and weather from the other is a reasonable idea. We haven’t tried them together. If you do, let only one of them make snow, or you’ll have two storms at once.</p>
      <h2>Our verdict</h2>
      <p>For Christmas lights, Festivitas wins. It costs less and it’s here now. Tumblesky is for people who want the weather to stay after the decorations come down.</p>
    </>,
    faq: [
      { q: "Is Festivitas free?", a: "The Mac app isn’t. You choose what to pay, from €4, once. The iPhone and iPad app is a separate free download with an optional one-time purchase." },
      { q: "Does Festivitas work without the Accessibility permission?", a: "Partly. Its store page says menu bar lights, falling snow and pointer effects still work. Dock lights and snow landing on windows need the permission." },
      { q: "Does Tumblesky put lights on the Dock?", a: "No. Its fairy lights run along the tops of your windows. For lights on the Dock or menu bar, choose Festivitas." },
      { q: "Which one works with Shortcuts?", a: "Festivitas. It has actions for its lights and its snow. Tumblesky has no Shortcuts support." },
      { q: "Can I buy Tumblesky now?", a: "Not yet. It’s coming soon, at $15 once for one Mac." },
    ],
    related: ["festivitas-alternatives", "christmas-mac-desktop", "tumblesky-vs-snowy"] };
export default guide;
