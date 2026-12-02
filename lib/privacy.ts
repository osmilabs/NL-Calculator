/**
 * Facts the privacy policy (app/privacy/page.tsx) and terms (app/terms/page.tsx) state that the code can't know.
 * Fill these in before launch; values in [brackets] render as-is so a missing one is obvious on the page.
 */
export const PRIVACY = {
  /** Bump whenever the policy's substance changes. */
  lastUpdated: "2026-12-02",
  /** Who operates the site. Deliberately not a personal name: the ABN identifies the operator via ABN Lookup. */
  operator: "a sole trader",
  /** Shown after the operator's name, e.g. "ABN 12 345 678 901". Empty omits it; add it once registered. */
  abn: "ABN 96 486 553 530",
  contactEmail: "hello@novatedscout.com.au",
  /** Where the quote-request database (PocketBase) runs, e.g. "in Australia" or "in the United States". */
  hostingLocation: "[hosting location, e.g. in Australia]",
  /** How long quote requests are kept. Nothing deletes them automatically yet, so this is done by hand. */
  leadRetention: "2 years",
  /** Whose laws govern the terms: the state the operator is based in, e.g. "Queensland". */
  governingState: "Queensland",
};
