// Where the share links point. After you deploy the app, set VITE_SHARE_BASE_URL
// (see .env.example) so the link works on other people's phones.
const envBase = import.meta.env.VITE_SHARE_BASE_URL;

export const SHARE_BASE = (envBase || window.location.origin).replace(/\/$/, "");

// True when the app is running on this computer and no deployed address was set.
export const IS_LOCAL =
  !envBase && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
