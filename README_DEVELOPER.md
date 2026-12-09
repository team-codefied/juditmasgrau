# juditmasgrau.com: developer handoff

Author website for Judit Masgrau Gomollón (children's and young-adult author, Barcelona).
Static site, Spanish + Catalan (ES/CA switch in the header). No build step, no database, no CMS.

## 1. Upload
- Upload the CONTENTS of this folder to the web root of juditmasgrau.com (public_html or equivalent), so index.html sits at the root.
- Keep the folder structure: index.html, img/, video/.
- Turn on HTTPS (free SSL / Let's Encrypt) and force https://, and redirect www to the bare domain (the canonical URL is https://juditmasgrau.com/).
- Domain owner (registrant contact) must be Judit Masgrau Gomollón, juditmasgrau.web@gmail.com. Our account can stay the one that manages it.

## 2. Files
- index.html: the whole site (HTML, CSS and JS inline). Fonts load from Google Fonts (Playfair Display, Inter).
- img/: author photos, ES and CA covers, trailer posters.
- video/: two trailers (MP4, about 4 MB and 5.5 MB), self-hosted.
- README_DEVELOPER.md: this file (no need to upload it).

## 3. Settings (top of the <script> block at the end of index.html)
- EMAIL = "masgraujudith@gmail.com": contact, signed-copy orders and newsletter fallback. Don't change it.
- STRIPE = { feli: "", tomas: "" }: paste the two Stripe Payment Links from JUDIT'S OWN Stripe account (she created one on 8 Dec). Feli signed copy 14 EUR, Tomás signed copy 16 EUR, Spain shipping included; collect shipping address (Spain) and phone; one custom text field "Nombre para la dedicatoria". While empty, the "Pedir firmado" buttons open a pre-filled email instead.
- CATALA: Catalan paperback links. Already filled (Amazon.es 1969282606 and 1969282614). Leave as is.
- NEWSLETTER_FORM = "": later, Judit's MailerLite form URL. While empty, sign-ups open a pre-filled email.

## 4. Do not change without asking us
- Texts, book descriptions, ages (Feli 10-14, Tomás 3-7), quote, prices, the privacy notice in the footer.
- Amazon links, the Catalan spelling (Tomàs, Conxita, l'eruga, etc.) and the typographic apostrophes (’).

## 5. Checks after upload
1. https://juditmasgrau.com opens with the padlock, and www redirects.
2. The ES/CA switch changes every text, cover and title; the choice is remembered on reload.
3. Every Amazon link opens the right book (Spanish and Catalan).
4. Both trailers play on desktop and mobile.
5. "Pedir firmado" opens Stripe (once the links are pasted) or a pre-filled email.
6. The newsletter box opens a pre-filled email (until MailerLite is added).
7. Mobile at 390 px wide: no horizontal scroll, the header shows the name and ES/CA.
8. Browser console: no errors.
9. Submit the site to Google Search Console (domain property) and add the sitemap if the host makes one.

## 6. Still to come (we'll send these)
- Judit's two Stripe Payment Links (section 3).
- The Tomás colouring sheet (newsletter gift), added later with MailerLite.
- Higher-resolution author photo, if she sends one.
- Facebook and Instagram links in the footer once her pages exist.

Contact for questions: Jackson Mills, Authors Crew.
