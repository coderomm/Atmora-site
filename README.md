# Atmora website

Static site for Atmora: home (features, pricing, download, FAQ, contact), terms with the refund
policy, and privacy. Plain HTML and CSS, no build step.

## Deploy on Vercel

Import this repository in Vercel with framework preset **Other**, no build command, output
directory `.` (the repository root). Then add the domain `atmora.omsharma.tech` in the project's
Domains settings and create the DNS record Vercel shows (a CNAME for `atmora`).

## Before going live

Replace every `SUPPORT_EMAIL` with your support address:

    sed -i '' 's/SUPPORT_EMAIL/you@example.com/g' *.html
