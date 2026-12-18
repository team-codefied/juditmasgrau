# juditmasgrau.com: update pack, 17 Dec 2026

Upload the CONTENTS of the folder `juditmasgrau.com/` to the web root, replacing what is there.
Nothing else on the site changes. Same static site: no build step, no database.

## What is new
1. **New page: https://juditmasgrau.com/materiales/** (folder `materiales/`, with `index.html` and `pdf/`).
   - Free downloads for teachers, libraries and press, ES + CA, same design and ES/CA switch as the home page.
   - It must open at exactly `/materiales/` (and `/materiales` should redirect to it). Our school, library and bookshop emails link to this address, so it has to be live before they go out.
   - PDFs are linked with the `download` attribute. Please keep the file names as they are.
2. **Home page `index.html`**, two small changes:
   - "Colegios" section: new button "Material para el profesorado" / "Material per al professorat" linking to `/materiales/`.
   - Privacy notice (footer): one added sentence saying MailerLite sends the newsletter on our behalf (ES + CA).

## Files in materiales/pdf/
| File | What it is | Shown on the page |
|---|---|---|
| tomas-cuaderno-actividades-castellano.pdf | Tomás reading and activity book, Spanish | yes |
| tomas-quadern-activitats-catala.pdf | Same, Catalan | yes |
| feli-guia-didactica-castellano.pdf | Feli teachers' guide, Spanish | yes |
| feli-guia-didactica-catala.pdf | Same, Catalan | yes |
| kit-visitas-castellano.pdf | Author visits kit, Spanish | yes |
| kit-visites-catala.pdf | Same, Catalan | yes |
| dossier-prensa-castellano.pdf | Press kit, Spanish | yes |
| dossier-premsa-catala.pdf | Same, Catalan | yes |
| tomas-laminas-colorear.pdf | Colouring sheets, Spanish (newsletter welcome gift) | NO, only linked from the welcome email |
| tomas-laminas-pintar.pdf | Same, Catalan | NO |

The two colouring PDFs are the newsletter gift, so they are deliberately not listed on the page.

## Newsletter (MailerLite), next step
1. Create the mailbox **hola@juditmasgrau.com** in the hosting panel (MailerLite will not send from a Gmail address).
2. In MailerLite > Domains, add juditmasgrau.com and enter the DNS records it gives (SPF/DKIM) at the host. Wait until it shows "verified".
3. Create an embedded or hosted signup form (double opt-in ON, Spanish and Catalan groups if possible) and paste its URL into `var NEWSLETTER_FORM = ""` near the end of `index.html`. While it is empty, sign-ups open a pre-filled email, so nothing breaks.
4. The 3 welcome emails (texts already written by us) link the gift: https://juditmasgrau.com/materiales/pdf/tomas-laminas-colorear.pdf (ES) and .../tomas-laminas-pintar.pdf (CA).
5. MailerLite requires a postal address in the email footer by law. **Ask us before entering one.** Judit decides whether to use her own address or another.

## Checks after upload
1. https://juditmasgrau.com/materiales/ opens with the padlock, and the ES/CA switch works there and is remembered from the home page.
2. All 8 visible buttons download the right PDF (open each one).
3. The two colouring PDFs open by their direct URL.
4. The home page shows the new "Material para el profesorado" button in Colegios, and it opens /materiales/.
5. Mobile at 390 px: no horizontal scroll on /materiales/.
6. If the host makes a sitemap, add /materiales/ and resubmit it in Google Search Console.

Questions: Jackson Mills, Authors Crew.
