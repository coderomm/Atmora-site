import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "@/components/Download";
import { Footer } from "@/components/Footer";
import { Apple } from "@/components/Icons";
import { Schema } from "@/components/Schema";
import { DownloadPic, KeyPic, MenuPic, MovePic, OpenPic, Step } from "@/components/Steps";
import { ToMac } from "@/components/ToMac";
import { ON_SALE } from "@/lib/plans";
import { REPO } from "@/lib/maker";
import { installSchema } from "@/lib/schema";
import { EMAIL, NAME } from "@/lib/site";
const title = "How to install Tumblesky on your Mac", description = "Download Tumblesky, drag it to Applications, open it and paste your key. Five short steps, with help if something gets stuck. For macOS 14 or later.";
const images = [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Tumblesky" }];
export const metadata: Metadata = { title, description, alternates: { canonical: "/install" },
  openGraph: { title, description, url: "/install", siteName: NAME, type: "website", locale: "en_US", images }, twitter: { card: "summary_large_image", title, description, images } };

export default function Page() {
  return (
    <>
      <Schema data={installSchema(title, description)} />
      <main className="paper" data-weather=".3"><article className="doc guide install" data-ledge="16" data-r="30">
        <header><h1>{title}</h1>
        <p>Five short steps, and the weather begins. You need a Mac with macOS 14 Sonoma or later.</p>
        {ON_SALE ? <><p className="get"><Link className="btn" href="/#pricing"><Apple />Buy Tumblesky</Link></p><p className="small">Already have a key? <Download from="install" />.</p></>
          : <p className="aside">Tumblesky opens in January, so there’s nothing to download yet. This is how it will go. <Link href="/#waitlist">Join the waitlist</Link></p>}
        <ToMac page="/install" /></header>
        <ol className="how">
          <Step n={1} title="Download it" pic={<DownloadPic />}>
            <p>{ON_SALE ? "After you buy" : "Once it’s out and you’ve bought it"}, press <b>Download Tumblesky</b> on the thank-you page. The link is in your email too, next to your key.</p>
            <p>A file called <b>Tumblesky</b>, ending in .dmg, arrives in your Downloads folder.</p>
          </Step>
          <Step n={2} title="Move it to Applications" pic={<MovePic />}>
            <p>Double-click that file. A small window opens: drag <b>Tumblesky</b> onto <b>Applications</b>. From there it can keep itself up to date.</p>
          </Step>
          <Step n={3} title="Open it" pic={<OpenPic />}>
            <p>Double-click Tumblesky in Applications. Your Mac may ask if you’re sure, because it came from the internet. Click <b>Open</b>.</p>
            <p>A short welcome shows you around.</p>
          </Step>
          <Step n={4} title="Paste your key" pic={<KeyPic />}>
            <p>After the welcome, a window asks for your key. It’s in the email you got after buying. Copy it, paste it in and press <b>Unlock</b>. You need to be online for this.</p>
          </Step>
          <Step n={5} title="Find the leaf" pic={<MenuPic />}>
            <p>Tumblesky has no Dock icon. Look for a small leaf at the top of your screen, near the clock, and click it to pick your weather.</p>
            <p>Closed the key window? Click the leaf and choose <b>Unlock Tumblesky…</b></p>
          </Step>
        </ol>
        <p className="small">These are drawings, so your Mac will look a little different.</p>

        <section className="asked"><h2>If something gets stuck</h2>
          <div><h3>I can’t find the leaf</h3><p>On a Mac with a notch, a full menu bar can hide icons behind it. Quit another menu bar app and look again. On macOS 26 or later, also check that Tumblesky is switched on in System Settings, under Menu Bar.</p></div>
          <div><h3>My Mac won’t open it</h3><p>Check that you have macOS 14 or later: Apple menu, then About This Mac. If so, put the app in the Trash and download it again with the link at the top of this page. Still stuck? <a href={`mailto:${EMAIL}`}>Write to us</a> and tell us what the message says.</p></div>
          <div><h3>My key doesn’t work</h3><p>Copy the whole key from the email, without the words around it. If it’s already on as many Macs as your plan allows, free one first: on a Mac you no longer need it on, open Tumblesky’s Settings and choose <b>Deactivate on this Mac</b>, under Licence.</p></div>
          <div><h3>No email with a key</h3><p>Look in your spam folder. If it isn’t there after a few minutes, <a href={`mailto:${EMAIL}`}>write to us</a> from the address you bought it with.</p></div>
          <div><h3>I’m on my phone</h3><p>Tumblesky is only for Macs, so it won’t run on an iPhone or iPad. Open <b>tumblesky.app/install</b> on your Mac.</p></div>
          <div><h3>I found a bug, or have an idea</h3><p>Tell us <a href={REPO} target="_blank" rel="noopener">on GitHub</a>. Everyone can read it there, so for anything about your key or payment, <a href={`mailto:${EMAIL}`}>write to us</a> instead.</p></div>
        </section>

        <h2>Good to know</h2>
        <ul>
          <li><b>Open it by itself.</b> In Tumblesky’s Settings, turn on <b>Open Tumblesky when you log in</b>.</li>
          <li><b>Updates.</b> It looks for new versions once a day. To look now, click the leaf and choose <b>Check for Updates…</b></li>
          <li><b>Permissions.</b> It doesn’t need any special ones.</li>
        </ul>

        <h2 id="remove">How to remove it</h2>
        <ol>
          <li>If you’re using one of our wallpapers, click the leaf, then <b>Wallpaper</b>, then <b>Put my own wallpaper back</b>.</li>
          <li>In Settings, turn off <b>Open Tumblesky when you log in</b>. To use your key on another Mac, also choose <b>Deactivate on this Mac</b>.</li>
          <li>Click the leaf and choose <b>Quit Tumblesky</b>.</li>
          <li>Drag Tumblesky from Applications to the Trash.</li>
        </ol>
      </article></main>
      <Footer />
    </>
  );
}
