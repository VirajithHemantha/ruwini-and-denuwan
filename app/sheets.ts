// Sends RSVPs and wishes to the Google Sheet through the Apps Script web app
// (see google-apps-script/Code.gs). Set `sheetsUrl` in data.ts to the deployed /exec URL.
import { invitation } from "./data";

export type SheetEntry =
  | { type: "rsvp"; name: string; invitedAs: string; attending: boolean; guests: number }
  | { type: "wish"; name: string; message: string };

export async function sendToSheet(entry: SheetEntry): Promise<void> {
  const url = invitation.sheetsUrl;
  if (!url) {
    console.warn("sheetsUrl is not set in app/data.ts — entry not saved:", entry);
    return;
  }
  // Apps Script does not send CORS headers, so post as text/plain with no-cors.
  // The response is opaque; a network failure still rejects and is shown to the guest.
  await fetch(url, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(entry),
  });
}
