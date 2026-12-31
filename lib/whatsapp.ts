const confirmedWhatsAppUrl = "https://wa.me/8618752039879";
const retiredPath = "message/fn6f7wqzttx3p1";
const configuredWhatsAppUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim() || "";

export function isValidWhatsAppContactUrl(value: string) {
  if (!value) return false;

  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.hostname !== "wa.me" || url.username || url.password || url.port) return false;

    const path = url.pathname.replace(/^\/+|\/+$/g, "");
    if (path.toLowerCase() === retiredPath) return false;
    return (
      /^\d{7,15}$/.test(path) ||
      /^message\/[A-Za-z0-9_-]+$/.test(path) ||
      /^[A-Za-z][A-Za-z0-9._-]{2,29}$/.test(path)
    );
  } catch {
    return false;
  }
}

export function resolveWhatsAppUrl(value: string) {
  // Only a confirmed number may be exposed. Retain an optional prefilled message on that number.
  if (isValidWhatsAppContactUrl(value) && new URL(value).pathname.replace(/^\/+|\/+$/g, "") === "8618752039879") return value;
  return confirmedWhatsAppUrl;
}

export function getWhatsAppUrl() {
  return resolveWhatsAppUrl(configuredWhatsAppUrl);
}

export function hasWhatsAppContact() {
  return Boolean(getWhatsAppUrl());
}
