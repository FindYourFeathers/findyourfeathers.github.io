/*
 * What this site remembers: the one list of everything this site keeps on a visitor's device, and every word on
 * the card that the cookie in the corner opens. This site keeps nothing (AGENTS.md: no cookies, no local storage),
 * so the list is empty and the card says so in one sentence, with no button.
 *
 * The cookie itself is public/cookie/cookie.js and src/app/cookie.css, copied unchanged from my-template
 * patterns/the-cookie. Before this site ever keeps anything, the name goes here first, with an answer
 * (findyourfeathers-remember), and python3 -I scripts/check-remembers.py . must still print ok.
 */
export const remembers = {
  prefix: "findyourfeathers-",
  address: "findyourfeathers.github.io",

  items: [],

  /*
   * Other pages served at this same address share its storage, so what they keep is listed too. The reading room
   * keeps nothing. The record of changes (/changelog-astro-public/) wears the welcome kit, which keeps one item
   * once a visitor chooses a light there (read from that repository's astro/public/arrival/org.js, 12 Dec 2026; the visits and the answer added 13 Dec 2026, with the kit 1.7 there).
   */
  beside: [
    {
      title: "Kept by the record of changes",
      lead: "The record of changes is a separate set of pages at this same address, so what it keeps sits in the same storage. The reading room, also here, keeps nothing.",
      items: [
        {
          key: "findyourfeathers-astrolog",
          name: "How those pages look",
          text: "The light, the motion and the size of the words, once you choose them there.",
          shown: false,
        },
        {
          key: "findyourfeathers-astrolog:visits",
          name: "The last visit there",
          text: "When those pages were last opened on this device, so they can show what is new since.",
          shown: false,
        },
        {
          key: "findyourfeathers-astrolog:remember",
          name: "The answer given there",
          text: "Kept only if you ask those pages not to remember: the one word “no”.",
          shown: true,
        },
      ],
      caveat: "This site keeps nothing itself, so there is no button here. The record of changes has a cookie of its own, with its own button, and its own controls for its look.",
    },
  ],

  /* Nothing here touches the browser's storage. */
  writers: {},

  /* Every file a page needs comes from this address: the typefaces are built in when the site is built. */
  loadsFrom: [],

  words: {
    label: "What this site remembers",
    title: "What this site remembers",
    none: "This site keeps nothing on your device: nothing in the browser's storage, and no cookies.",
    sent: "Nothing is sent anywhere. Every file a page needs, the typefaces too, comes from this address: there are no trackers, no forms and no cookies. The cookie in the corner is a drawing.",
    close: "Close",
  },
};
