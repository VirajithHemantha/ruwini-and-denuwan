// Guest personalisation shared by the /admin link generator and the /[guest] invitation page.

export const PREFIXES = [
  { key: "mr", label: "Mr." },
  { key: "mrs", label: "Mrs." },
  { key: "miss", label: "Miss" },
  { key: "mrmrs", label: "Mr. & Mrs." },
  { key: "family", label: "Family" },
  { key: "dear", label: "Dear" },
] as const;

export type PrefixKey = (typeof PREFIXES)[number]["key"];

export function isPrefixKey(v: unknown): v is PrefixKey {
  return PREFIXES.some((p) => p.key === v);
}

/**
 * Combines prefix + name into the name shown to the guest.
 * "Dear" never becomes part of the name: the greeting adds "Dear" itself,
 * so selecting it would otherwise produce "Dear Dear Sanjaya".
 */
export function displayName(prefix: PrefixKey, rawName: string): string {
  const name = rawName.trim().replace(/\s+/g, " ");
  if (!name) return "";
  switch (prefix) {
    case "mr":
      return `Mr. ${name}`;
    case "mrs":
      return `Mrs. ${name}`;
    case "miss":
      return `Miss ${name}`;
    case "mrmrs":
      return `Mr. & Mrs. ${name}`;
    case "family":
      return `${name} and Family`;
    case "dear":
      return name;
  }
}

/** The greeting line of the message, e.g. "Dear Mr. Sanjaya ❤️". */
export function greeting(display: string): string {
  return `Dear ${display} ❤️`;
}

/** {baseURL}/{guestName}; the prefix travels as ?p= so the invitation can show "Mr. Sanjaya". */
export function inviteLink(baseUrl: string, prefix: PrefixKey, rawName: string): string {
  const name = rawName.trim().replace(/\s+/g, " ");
  const base = baseUrl.replace(/\/+$/, "");
  const query = prefix === "dear" ? "" : `?p=${prefix}`;
  return `${base}/${encodeURIComponent(name)}${query}`;
}

export function inviteMessage(display: string, link: string, groom: string, bride: string): string {
  return `${greeting(display)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${groom} & ${bride}`;
}

/** Reads the guest back out of the /[guest]?p= URL. */
export function guestFromUrl(segment: string, p: string | string[] | undefined) {
  let name = segment;
  try {
    name = decodeURIComponent(segment);
  } catch {
    // already decoded, or contains a literal "%"
  }
  name = name.trim().replace(/\s+/g, " ").slice(0, 80);
  const prefix = typeof p === "string" && isPrefixKey(p) ? p : "dear";
  return { name, display: displayName(prefix, name) };
}

export type Guest = ReturnType<typeof guestFromUrl>;
