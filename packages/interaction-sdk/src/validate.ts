import { DENSITIES, SIGNALS, SURFACES, THUMBS, type InteractionEvent } from "./types.js";

const ID = /^[A-Za-z0-9_.:-]+$/;
const TOKEN = /^[A-Za-z0-9_-]+$/;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const PHONE = /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/;
const ALLOWED_KEYS = new Set([
  "userId",
  "surface",
  "component",
  "layout",
  "density",
  "signal",
  "dwellMs",
  "thumb",
  "feedback",
  "timestamp",
  "consent",
]);

export function validateEvent(event: InteractionEvent): string | null {
  const keys = Object.keys(event);
  for (const key of keys) {
    if (!ALLOWED_KEYS.has(key)) return `Unexpected field "${key}". Events cannot carry extra personal data.`;
  }

  if (!ID.test(event.userId) || event.userId.length > 128) {
    return "userId must be an opaque id, not an email or other personal data.";
  }
  if (containsPii(event.userId)) return "userId looks like personal data.";
  if (!SURFACES.includes(event.surface)) return "surface must be site or chat.";
  if (!TOKEN.test(event.component) || event.component.length > 64) {
    return "component must be a short id from the toolkit.";
  }
  if (event.layout !== undefined && (!TOKEN.test(event.layout) || event.layout.length > 64)) {
    return "layout must be a short id from the toolkit.";
  }
  if (event.density !== undefined && !DENSITIES.includes(event.density)) {
    return "density must be compact, comfortable, or spacious.";
  }
  if (!SIGNALS.includes(event.signal)) return "Unknown signal.";
  if (Number.isNaN(Date.parse(event.timestamp))) return "timestamp must be an ISO date.";
  if (event.consent !== true) return "consent must be true.";

  if (event.signal === "dwell") {
    if (!Number.isInteger(event.dwellMs) || event.dwellMs === undefined || event.dwellMs < 0 || event.dwellMs > 600000) {
      return "dwell events need dwellMs from 0 to 600000.";
    }
  }
  if (event.signal === "thumb" && (event.thumb === undefined || !THUMBS.includes(event.thumb))) {
    return "thumb events need thumb up or down.";
  }
  if (event.signal === "feedback") {
    if (typeof event.feedback !== "string" || event.feedback.trim().length === 0 || event.feedback.length > 280) {
      return "feedback must be 1 to 280 characters.";
    }
    if (containsPii(event.feedback)) return "feedback includes an email address or phone number.";
  } else if (event.feedback !== undefined && containsPii(event.feedback)) {
    return "feedback includes an email address or phone number.";
  }

  return null;
}

export function containsPii(value: string): boolean {
  return EMAIL.test(value) || PHONE.test(value);
}
