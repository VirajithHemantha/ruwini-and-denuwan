# Wedding Invitation — Ruwini & Denuwan

Next.js 15 + Tailwind CSS v4 + Framer Motion digital wedding invitation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit the content

All names, dates, events, venue, dress code, contacts and photos are in `app/data.ts`.
Images live in `public/photos` and `public/eucalyptus-seal`.

## Personalised guest links

Open `/admin` to generate a link and WhatsApp message for each guest, e.g. `/Sanjaya?p=mr`.
The invitation then greets the guest by name ("We cordially invite Mr. Sanjaya…") and pre-fills the RSVP.

## RSVP & wishes → Google Sheets

`google-apps-script/Code.gs` saves RSVPs and wishes into separate "RSVP" and "Wishes" tabs
(created automatically with headers). Setup steps are at the top of that file; paste the
deployed web app URL into `sheetsUrl` in `app/data.ts`. Wishes are never shown on the invitation.
