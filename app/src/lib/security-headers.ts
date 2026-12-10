/**
 * Security headers sent on every response (wired in next.config.ts).
 * - No Content-Security-Policy yet: it needs per-request nonce work (Next inline scripts, JSON-LD).
 * - No HSTS: Vercel already sends it.
 * - Permissions-Policy lists only features the app never uses (no getUserMedia, geolocation, share, clipboard
 *   or payment API anywhere in src). The activation form's photo upload uses file inputs, which it does not govern.
 */
export const SECURITY_HEADERS: readonly { key: string; value: string }[] = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];
