import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
export const metadata: Metadata = { title: "Terms of Service", description: "Plans, payment, refunds and the rules for using Tumblesky, the weather app for Mac.", alternates: { canonical: "/terms" } };
/* eslint-disable react/no-unescaped-entities */
export default function Page() {
  return (
    <>
      <main className="paper" data-weather=".3"><article className="doc" data-ledge="16" data-r="30">
      <h1>Terms of Service</h1>
      <p><em>Effective 1 January 2027</em></p>

      <p>These terms cover your purchase and use of Tumblesky, a macOS desktop app (“the app”). By buying or using the app you agree to them.</p>

      <h2>1. The product</h2>
      <p>Tumblesky is downloadable software for macOS 14 or later that shows weather effects on your desktop. It is sold as a one-time purchase; there is no subscription.</p>

      <h2>2. Plans and licenses</h2>
      <ul>
        <li><strong>1 Mac</strong> — one activated Mac</li>
        <li><strong>3 Macs</strong> — up to three activated Macs</li>
        <li><strong>5 Macs</strong> — up to five activated Macs</li>
      </ul>
      <p>A license is personal to the buyer. You may move a seat from one Mac to another with “Deactivate this Mac” in the app. You may not resell, share publicly or redistribute license keys.</p>

      <h2>3. Price and payment</h2>
      <p>Prices are shown on the <a href="/#pricing">pricing section</a> before any tax. They can differ by country, using the billing country you give at checkout, and are charged in your currency where possible; the checkout page shows the final amount before you pay. Charges are one-time for the selected plan. Launch and other discount codes last until their stated number of uses or end date, can’t be exchanged for money, and don’t apply to earlier purchases. Payments are processed by Dodo Payments, which acts as merchant of record and handles payment, invoicing and applicable sales tax or VAT. Dodo Payments’ <a href="https://dodopayments.com/buyer-terms">buyer terms</a> also apply to your purchase.</p>

      <h2>4. Delivery</h2>
      <p>Your license key is sent by email to the address used at checkout, normally within a few minutes. The download link comes with it.</p>

      <h2>5. Updates</h2>
      <p>Updates within the major version you bought (for example all 1.x versions) are included. A future major version may be sold separately.</p>

      <h2 id="refunds">6. Refund and cancellation policy</h2>
      <p>You can get a full refund within 14 days of buying Tumblesky. You don’t have to give a reason. This covers every plan, purchases made with a discount code, and everyone who bought before this policy changed.</p>
      <p>Email <a href="mailto:mail.coderom@gmail.com">mail.coderom@gmail.com</a> from the address you used at checkout. The refund goes back to the way you paid, through Dodo Payments, and your bank may take a few days to show it. Once you’re refunded, your license key stops working.</p>
      <p>After 14 days we still refund you, or send a new key, if:</p>
      <ul>
        <li>you were charged twice for the same purchase;</li>
        <li>you paid but did not receive a license key and we cannot deliver one; or</li>
        <li>there was a clear pricing or delivery error on our side.</li>
      </ul>

      <h2>7. Acceptable use</h2>
      <p>Do not reverse engineer, crack or bypass the licensing of the app, or use it in any unlawful way.</p>

      <h2>8. Warranty and liability</h2>
      <p>The app is provided “as is”. To the extent the law allows, we are not liable for indirect or consequential losses, and our total liability is limited to the amount you paid for the app.</p>

      <h2>9. Changes</h2>
      <p>We may update these terms; the effective date above will change when we do. Purchases are governed by the terms in effect at the time of purchase.</p>

      <h2>10. Contact</h2>
      <p>Email <a href="mailto:mail.coderom@gmail.com">mail.coderom@gmail.com</a>.</p>
    </article></main>
      <Footer />
    </>
  );
}
