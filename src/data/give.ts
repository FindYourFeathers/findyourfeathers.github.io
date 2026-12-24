/*
 * Booking and giving: the one list that both the page (/give/) and the window in the foot of every page show.
 *
 * THE RULE. A way to book, to give or to support is on this list only if Heather publishes it on a page of
 * Heather's own, and a person has read that page: `read` says which page and which day. No helper ever supplies,
 * invents or guesses a wallet address, a payment handle, a payment link or a code. Where Heather publishes none,
 * the place is kept, and says so. Nothing here reads as an ask, no price is repeated, and no claim is made.
 *
 * Heather's own wallet address, if there is ever one, goes in site.ts (supportAddress and supportNetwork). It then
 * shows here, in the place that is kept today.
 */

export interface GiveWay {
  name: string;
  text: string;
  /** Optional: Heather's own words, word for word. */
  quote?: string;
  link: { label: string; href: string };
  /** The page of Heather's own that this was read on, and the day. */
  read: { label: string; href: string; day: string };
}

export const give = {
  /* The link in the foot of every page. */
  door: "Book, or give",
  title: "Book, or give",
  lead: "Two doors to Heather's own site, and one place that is kept. Nothing is asked of anyone, and nothing is expected.",

  ways: [
    {
      name: "Book a time",
      text: "Bookings are made on Heather's own site, findyourfeathers.org.",
      link: { label: "Book Online, at findyourfeathers.org", href: "https://www.findyourfeathers.org/book-online" },
      read: { label: "Heather's Book Online page", href: "https://www.findyourfeathers.org/book-online", day: "24 December 2026" },
    },
    {
      name: "A gift card, for someone else",
      text: "Heather's site sells an eGift card. Its page says:",
      quote: "Choose an amount and write a personalized message to make this gift your own.",
      link: { label: "Gift Card, at findyourfeathers.org", href: "https://www.findyourfeathers.org/gift-card" },
      read: { label: "Heather's Gift Card page", href: "https://www.findyourfeathers.org/gift-card", day: "24 December 2026" },
    },
  ] as GiveWay[],

  /* The kept place, until Heather publishes a way to give or fills in supportAddress in site.ts. */
  simply: {
    name: "Simply give",
    keptWord: "Kept for Heather.",
    kept: "Some people like to give without booking or buying anything. Heather publishes no way to do that. If Heather ever does, it goes here.",
  },

  foot: "This site takes no payment and holds nothing. Everything above happens on Heather's own site.",
  readOn: "Read on",
  close: "Close",
};
