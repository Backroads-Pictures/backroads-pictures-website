/*
 * The Backroads Dispatch — newsletter signups.
 *
 * Signups go to a Google Form ("The Backroads Dispatch — Newsletter signups"
 * in Lukas's Drive), which writes each one to its linked spreadsheet,
 * "The Backroads Dispatch — Signups" (one row per signup, with a timestamp).
 * The site posts to the form from /api/dispatch, so nothing secret lives here:
 * these are the form's public address and its question ids.
 *
 * If the form's questions are ever rebuilt, read the new ids from the live
 * form (the entry.N names on its inputs) and update them here.
 */

export const DISPATCH_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSdd3Reb5LSyid830JgKIM9kMwc7oBub1c2b6GRfVJaoy4D6cA/formResponse";

export const DISPATCH_FIELDS = {
  email: "entry.1812144021",
  page: "entry.2029772588",
} as const;

export const DISPATCH_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/18wR-liP9S1mpuZrBn_mD3eRQPxluNaLxyM-G3GwNk3o/edit";

/* Plain, forgiving check: something@something.tld */
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
