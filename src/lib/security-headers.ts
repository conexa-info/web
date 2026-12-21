// Security headers added to every response the server renders.
//
// The Content-Security-Policy starts in report-only mode: the browser reports
// what it would block in the console but blocks nothing, so a missing source
// can't break analytics, the booking calendar or the video embeds. Once the
// console stays clean on the live site, rename the header to enforce it.
const CSP = [
  "default-src 'self'",
  // TanStack Start hydrates with inline scripts; gtag.js loads after consent.
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  // Booking calendar and the featured-video players.
  "frame-src https://calendar.google.com https://www.tiktok.com https://www.instagram.com https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

// Only the public domain refuses to be framed: Lovable's editor previews the
// site inside an iframe on its own domains, and that must keep working.
const PRODUCTION_HOST = /(^|\.)conexa-agency\.com\.ar$/i;

export function securityHeaders(host: string): Record<string, string> {
  const framed = !PRODUCTION_HOST.test(host);
  return {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy":
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
    "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
    ...(framed ? {} : { "X-Frame-Options": "DENY" }),
    "Content-Security-Policy-Report-Only": framed ? CSP : `${CSP}; frame-ancestors 'none'`,
  };
}

export function withSecurityHeaders(response: Response, request: Request): Response {
  const host = new URL(request.url).hostname;
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(securityHeaders(host))) {
    if (!headers.has(k)) headers.set(k, v);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
