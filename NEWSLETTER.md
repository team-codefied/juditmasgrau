# Newsletter setup (MailerLite, in Judit's own account)

1. Create the mailbox hola@juditmasgrau.com (MailerLite will not send from Gmail).
2. MailerLite > Domains: add juditmasgrau.com, add the SPF/DKIM records at the DNS host, wait for "verified".
3. Sender name: `Judit Masgrau Gomollón`.
4. Company/footer address, exactly:
   `Newsletter gestionado por Authors Crew, 1055 Wilshire Blvd, Suite 920, Los Angeles, CA 90017, EE. UU.`
5. Create two groups (ES, CA) and one hosted form for each, double opt-in ON.
6. Paste the two form URLs into `NEWSLETTER_FORM` in `src/config/site.ts`, then push.
7. Welcome automation per group, with the gift link:
   - ES: https://juditmasgrau.com/materiales/pdf/tomas-laminas-colorear.pdf
   - CA: https://juditmasgrau.com/materiales/pdf/tomas-laminas-pintar.pdf
8. Test from start to finish on each language: sign up, confirm, receive the welcome email, open the PDF, unsubscribe.
