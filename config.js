// ─────────────────────────────────────────────────────────────────────────────
//  Park Tree Map — configuration
//
//  This is the ONLY file you need to edit when setting up your map.
//  Replace the placeholder values below with the ones for your park.
//
//  See docs/04-configure-app.md for step-by-step instructions.
// ─────────────────────────────────────────────────────────────────────────────

// — Your park —
// PARK_NAME is just the park's name (e.g. 'Lillie Park'). The app appends
// " tree map" where it needs the full title.
const PARK_NAME        = 'Margravine Cemetery';
const PARK_DESCRIPTION = 'A beautiful Victorian cemetery in Hammersmith, dating back to 1869, cared for by the Friends of Margravine Cemetery since 2006.';
// Optional. Leave as '' to hide the email contact from the Info panel
// and the feedback "Send email instead" link.
const CONTACT_EMAIL    = 'info@margravinecemetery.org.uk';

// Optional. Your park or Friends-group website. Shown as a link in the
// Info panel. Leave as '' to hide.
// Temporarily a Google Doc with Clive's info and instructions, until the
// page www.margravinecemetery.org.uk/treemap exists (2026-12-21).
const WEBSITE_URL      = 'https://docs.google.com/document/d/1fmSLlgDK6UFv-gDSFZkSW1AOtzJNNP2vXSwLUNk9qYM/';

// — Your Google Sheet —
// The long ID between /d/ and /edit in the spreadsheet URL.
const SHEET_ID         = '12PkY0-yBJoPzfyiBRFOBq6BgxoaQLV-V-XqOwGWXQ3w';
const SHEET_NAME       = 'Trees';

// — Your Apps Script Web App —
// The "/exec" URL you got after deploying the Apps Script.
const APPS_SCRIPT_URL  = 'https://script.google.com/macros/s/AKfycbzma_jUUO3IAdWi5SLGM8dy58gUd66YFLo5hjTMtcqv0yUGYg_q0cf-_s8G30tKb-_JfA/exec';

// — Your GitHub repository —
// "owner/repo" — used to fetch uploaded photos.
const GITHUB_REPO      = 'twynholmtra/margravine-cemetery';
const GITHUB_BRANCH    = 'main';

// — Fallback map view —
// Only used until your sheet has at least one tree. Once it does, the map
// auto-fits to your trees and these values are ignored.
const MAP_CENTER       = [51.4888097, -0.2153397]; // [latitude, longitude]
const MAP_ZOOM         = 17;

// — Trusted contributors —
// When true (default), the "+ Add a tree" button is hidden until a visitor
// enrols their device via a magic link — the standard recommended setup,
// so random visitors can't add trees or upload photos. Set to false if you
// instead want the map fully open (anyone with the URL can add trees).
// See docs/12-trusted-contributors.md.
const ENABLE_CONTRIBUTOR_GATE = true;

// — Your own spreadsheet columns —
// Clive's grouping of species (Sapindaceae, Amygdaleae, Maleae, Others…).
// See docs/05-database-fields.md#adding-columns-of-your-own.
const CUSTOM_FIELDS = [
  // Clive's own ID for each record (e.g. 130446, 3098.1D), in the popup and
  // after the Number in marker labels (2026-12-20).
  { column: 'Source ref', label: 'ID', inPopup: true, inLabel: true },
  { column: 'Group', label: 'Group', inFilter: true },
  // Botanical family, from Clive's list (2026-12-20).
  { column: 'Family', label: 'Family', inPopup: true },
  // Clive's record type (Plantae, Insecta, Arachnida, Fungi), as a filter
  // for finding the iNaturalist records that aren't of trees.
  { column: 'Type', label: 'Type', inFilter: true },
  // Clive's iNaturalist descriptions (imported from his Description column).
  { column: 'Description', label: 'Description', inPopup: true },
];

// Clive asked for badges on the hover label's second line: 📷 for a photo,
// [iNat] for an iNat link, [Supp] for the "Supplementary" tag.
const HOVER_LABEL_EXTRAS = true;
