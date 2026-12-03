// All invitation content lives here — edit this file to personalise the template.

export const C = {
  bg: "#FBF8F1",
  ink: "#3A4039",
  green: "#4A6151",
  greenDark: "#2F4137",
  greenMid: "#587261",
  greenDeep: "#3E5341",
  sage: "#8FA58B",
  gold: "#C7A24B",
  goldLight: "#D8BE84",
  muted: "#79817A",
  card: "#FFFDF8",
  cream: "#F6EFDD",
};

export const F = {
  body: 'var(--font-sn-body), "Cormorant Garamond", Georgia, serif',
  script: 'var(--font-mea), "Mea Culpa", cursive',
  sans: 'var(--font-montserrat), "Montserrat", sans-serif',
  deco: 'var(--font-cinzel-decorative), "Cinzel Decorative", serif',
  serif: 'var(--font-serif), "Playfair Display", serif',
  marcellus: 'var(--font-marcellus), "Marcellus", serif',
};

export const invitation = {
  bride: "Ruwini",
  groom: "Denuwan",
  initials: ["R", "D"] as const,
  brideParents: "Mr & Mrs Gannoruwa",
  groomParents: "Mr & Mrs Wijeweera",
  // ISO date-time with Sri Lanka offset — drives the countdown & calendar links
  weddingStart: "2027-01-30T10:30:00+05:30",
  weddingEnd: "2027-01-30T16:30:00+05:30",
  dateLong: "Saturday, January 30, 2027",
  dateShort: "30 . 01 . 27",
  rsvpBy: "Kindly respond by the 15th of January 2027",
  maxGuests: 4,

  // Google Apps Script web app URL (ends in /exec) — RSVPs and wishes are saved to the Google Sheet.
  // Setup steps are at the top of google-apps-script/Code.gs.
  sheetsUrl: "https://script.google.com/macros/s/AKfycbzr6vPI00IV3A8YPWlnLqbhJlsP0ahULY-fEMqSD7N10-aPn97P22cSTqw1Lps5Fcxoww/exec",

  // Photos (set to null to show the "Your photo" placeholder)
  heroPhoto: "/photos/hero.webp" as string | null,
  storyPhoto: "/photos/story.webp" as string | null,


  events: [
    { icon: "rings", title: "PORUWA CEREMONY", time: "11:07 AM", place: "Hotel Gaga Addara, Peradeniya", detail: "Traditional Poruwa ceremony at the auspicious time" },
    { icon: "utensils", title: "WEDDING CELEBRATION", time: "10:30 AM – 4:30 PM", place: "Hotel Gaga Addara, Peradeniya", detail: "Celebrating with family and friends" },
  ],


  venue: {
    name: "Hotel Gaga Addara",
    address: "Peradeniya, Sri Lanka",
  },

};
