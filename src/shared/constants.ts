export const CONTEXTSNAP_HOST_ID = "contextsnap-root-host";
export const STORAGE_RECENT_KEY = "contextsnap_recent";
export const MAX_RECENT_ITEMS = 5;

export const MAX_ANCESTOR_WALK = 6;
export const MIN_MEANINGFUL_AREA = 400; // px^2, below this an element is treated as decorative
export const MAX_VIEWPORT_AREA_RATIO = 0.8; // candidates covering more of the viewport than this are penalized heavily
export const MAX_LINKS_SHOWN = 15;
export const MIN_ICON_SIZE = 24; // px, images smaller than this are skipped unless they carry alt text

export const RESTRICTED_URL_PREFIXES = [
  "chrome://",
  "chrome-extension://",
  "edge://",
  "about:",
  "devtools://",
  "https://chrome.google.com/webstore",
  "https://chromewebstore.google.com",
];

export const SENSITIVE_FIELD_PATTERN =
  /pass(word)?|token|secret|api[-_]?key|ssn|social[-_]?security|credit[-_]?card|cvv|cvc|card[-_]?number/i;
