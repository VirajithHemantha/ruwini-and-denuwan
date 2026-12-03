import type { Metadata } from "next";
import Invitation from "../components/Invitation";
import { invitation } from "../data";
import { guestFromUrl } from "../guest";

type Props = {
  params: Promise<{ guest: string }>;
  searchParams: Promise<{ p?: string | string[] }>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const guest = guestFromUrl((await params).guest, (await searchParams).p);
  const title = `${invitation.bride} & ${invitation.groom} — Wedding Invitation`;
  const description = `We cordially invite ${guest.display} to celebrate our special day with us.`;
  return { title, description, openGraph: { title, description, images: ["/og.jpg"] }, robots: { index: false } };
}

export default async function GuestPage({ params, searchParams }: Props) {
  const guest = guestFromUrl((await params).guest, (await searchParams).p);
  return (
    <>
      <h1 className="sr-only">
        Wedding invitation of {invitation.bride} &amp; {invitation.groom} for {guest.display}
      </h1>
      <Invitation guest={guest.name ? guest : undefined} />
    </>
  );
}
