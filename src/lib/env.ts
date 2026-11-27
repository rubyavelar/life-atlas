/**
 * Build flags.
 * VITE_PRESENTATION_ONLY=true builds a public site with only the
 * presentation (#/present, #/present/script, #/present/print). Used for the
 * public GitHub Pages link for the teacher while the full app lives behind
 * Cloudflare Access. See docs/16-cloudflare-access.md.
 */
export const PRESENTATION_ONLY = import.meta.env.VITE_PRESENTATION_ONLY === 'true';
