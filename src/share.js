import { SHARE_BASE } from "./config.js";

// The whole postcard is packed into the link itself, so no database is needed.
// Format: #p=<base64url of a small JSON object>
export function encodePayload(card) {
  const json = JSON.stringify({
    p: card.place,
    f: card.from,
    t: card.to,
    m: card.message,
    s: card.scene,
    d: card.date,
  });
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodePayload(token) {
  let s = token.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  const bin = atob(s);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  const o = JSON.parse(new TextDecoder().decode(bytes));
  return {
    place: o.p,
    from: o.f,
    to: o.t,
    message: o.m,
    scene: o.s,
    date: o.d,
  };
}

export function buildShareUrl(card) {
  return `${SHARE_BASE}/#p=${encodePayload(card)}`;
}

// Returns the postcard in the link (or { invalid: true }), or null when there is no link.
export function readSharedFromHash() {
  const h = window.location.hash;
  if (!h.startsWith("#p=")) return null;
  try {
    return decodePayload(h.slice(3));
  } catch {
    return { invalid: true };
  }
}

export function buildShareMessage(card) {
  return `💌 ${card.from} sent you a postcard from ${card.place}. Tap to open it:\n${buildShareUrl(card)}`;
}

export function buildWhatsAppUrl(phone, text) {
  const digits = phone.replace(/\D/g, "");
  return `https://web.whatsapp.com/send?phone=${digits}&text=${encodeURIComponent(text)}`;
}
