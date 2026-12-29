// ramp-check configuration. Docs: https://github.com/Mayor-s-Office-of-Innovation/ramp-check#readme
//
// Accessibility checks for the built site: everything axe checks, plus
// motion, keyboard, reflow, text spacing and cross-page consistency.
// Same setup as the ScanGov sites (govfresh-ui plans/wcag-aaa.md, Step 1).
//
// Run: `npm run build`, then `npm run serve:a11y` in one shell and
// `npm run a11y` in another. Port 8091 is this site's test port.
export default {
  baseURL: "http://127.0.0.1:8091",

  // A page per layout: home, about, CV, notes and a note, a person,
  // services and a service, work and a work item, connect, what they say,
  // writing, search, site index and 404.
  pages: [
    "/",
    "/about",
    "/cv",
    "/notes/",
    "/notes/taking-stock-gratitude",
    "/people/luke-fretwell",
    "/services",
    "/services/advice",
    "/work",
    "/work/agl",
    "/connect",
    "/what-they-say",
    "/writing",
    "/search/",
    "/site-index/",
    "/glossary/",
    "/accessibility-statement/",
    "/404.html",
  ],

  // The site has a light and a dark theme, so both are checked. The
  // "reduce" cell runs the motion audit. Mobile catches reflow.
  matrix: {
    colorScheme: ["light", "dark"],
    reducedMotion: ["reduce"],
    viewport: ["mobile", "desktop"],
  },

  // WCAG 2.2 A, AA and AAA all block (govfresh-ui plans/wcag-aaa.md).
  // Reading level (3.1.5) stays a warning: archive posts keep their words.
  policy: "wcag-aaa",

  // Primary navigation (govfresh-ui includes/nav.html), for the cross-page
  // consistency check.
  consistency: { nav: "nav#nav" },

  // Exceptions: every entry has a rule, target, reason, and expiry date.
  allowlist: "./a11y-allowlist.json",

  // Analytics would count every test visit as a real page view, so block it.
  setup: async (page) => {
    await page.route(/google-analytics\.com|googletagmanager\.com/, (route) => route.abort());
  },

  out: "ramp-check-report",
};
