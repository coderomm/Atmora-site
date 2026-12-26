import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
export const metadata: Metadata = { title: "Privacy Policy", description: "What little information is involved in buying and using Tumblesky, the weather app for Mac. No tracking in the app, no cookies on the website, no screen access.", alternates: { canonical: "/privacy" } };
/* eslint-disable react/no-unescaped-entities */
export default function Page() {
  return (
    <>
      <main className="paper" data-weather=".3"><article className="doc" data-ledge="16" data-r="30">
      <h1>Privacy Policy</h1>
      <p><em>Effective 26 December 2026</em></p>

      <p>Tumblesky is built to be private. This page explains what little information is involved in buying and using it.</p>

      <h2>What the app does on your Mac</h2>
      <p>To let weather settle on your windows, the app reads where windows are on your screen (their position and size). It never reads what is inside your windows, never captures your screen, and needs no special permissions. Your settings, snowmen and trees are stored only on your Mac.</p>

      <h2>What leaves your Mac</h2>
      <ul>
        <li><strong>License checks.</strong> When you activate, and about once a day, the app sends your license key and your Mac’s name to Dodo Payments’ license service to confirm the license is valid.</li>
        <li><strong>Updates.</strong> The app checks for new versions by downloading an update feed. No personal data is sent.</li>
        <li><strong>Snowy cards.</strong> If you choose to email a snow card, it is handed to your own mail app; we never see it.</li>
      </ul>
      <p>The app contains no analytics, advertising or tracking.</p>

      <h2>This website</h2>
      <ul>
        <li><strong>Visits.</strong> We may count visits, which pages are read and which buttons are pressed, using PostHog, without cookies or anything else saved in your browser. License keys and email addresses are never part of it. There are no advertising trackers.</li>
        <li><strong>Your country.</strong> Our host, Vercel, works out your country from your internet address so we can show the right price. We don’t keep it with anything that identifies you.</li>
        <li><strong>Where you came from.</strong> If you buy, the site or link that brought you here (for example “youtube”) is saved with the order, so we know what works.</li>
        <li><strong>Small reminders.</strong> If you close the offer or the email box, your browser remembers that so they stay closed. This never leaves your device.</li>
      </ul>

      <h2>Email list</h2>
      <p>If you give us your email, we use it to tell you about the launch, new versions and offers, about once a month. The list is kept with Resend. Every message has an unsubscribe link, and you can ask us to delete your address at any time.</p>

      <h2>Purchases</h2>
      <p>Payments are processed by Dodo Payments, our merchant of record. They collect the details needed to take payment and send your license key (such as your name, email and billing country) under their own privacy policy. We receive your email and order details so we can provide support. We never see or store your card details.</p>

      <h2>Support emails</h2>
      <p>If you email us, we use your message and address only to help you.</p>

      <h2>Your choices</h2>
      <p>You can ask us to delete the order and support information we hold about you by emailing <a href="mailto:mail.coderom@gmail.com">mail.coderom@gmail.com</a>. Deactivating the app on a Mac removes the stored license from that Mac.</p>

      <h2>Contact</h2>
      <p>Email <a href="mailto:mail.coderom@gmail.com">mail.coderom@gmail.com</a>.</p>
    </article></main>
      <Footer />
    </>
  );
}
