import type { Locale } from '../i18n/types';

/**
 * Affiliate partners.
 *
 * One rule governs this file: a partner block is rendered only when a real
 * tracking link has been pasted in below. An affiliate link without the
 * marker earns nothing, so publishing one would mean sending readers to a
 * third party for no reason at all — worse than showing nothing.
 */
export type PartnerId = 'localrent';

/**
 * Paste the affiliate link exactly as the partner cabinet hands it over, e.g.
 * `https://www.localrent.com/ru/moldova/?mrk=12345`.
 *
 * Only its query string is used, and it is copied onto whichever destination
 * page the reader is sent to. That way the programme can rename its marker
 * parameter — `mrk`, `marker`, `partner_id` — without a code change here.
 *
 * The marker is public by nature (it travels in every outbound link), so it
 * belongs in the repository rather than in a secret, exactly like the AdSense
 * ids in `AdSlot`. The env var is an override for testing.
 */
/**
 * Reads a build-time variable from the Vite bundle or, when the prerender
 * script runs the same module in plain Node, from the process environment.
 * Both must agree: static HTML that differs from the rendered page would make
 * a crawler see a link the reader does not, or the reverse.
 */
function readEnv(name: string): string {
  try {
    const fromVite = (import.meta.env as Record<string, string | undefined> | undefined)?.[name];
    if (fromVite) return fromVite;
  } catch {
    // Not a Vite bundle (the prerender script runs in plain Node).
  }
  if (typeof process !== 'undefined' && process.env?.[name]) return process.env[name] as string;
  return '';
}

const TRACKING_LINKS: Record<PartnerId, string> = {
  // Generated in the Localrent cabinet (Инструменты → Генератор партнерской
  // ссылки) on 2026-12-17. `r` is the account's own marker and is identical
  // for every language and for the Romanian domain, which is why one link
  // serves all three destinations.
  localrent: readEnv('VITE_LOCALRENT_LINK') || 'https://www.localrent.com/ru/moldova/chisinau/?r=19721',
};

/**
 * Where each locale's readers are sent. Localrent serves Romanian from its own
 * domain, and has no Romanian path on the .com — hence the per-locale table
 * rather than a single URL with a language segment.
 */
export const PARTNER_DESTINATIONS: Record<PartnerId, Record<Locale, string>> = {
  localrent: {
    uk: 'https://www.localrent.com/uk/moldova/chisinau/',
    ru: 'https://www.localrent.com/ru/moldova/chisinau/',
    ro: 'https://localrent.ro/moldova/chisinau/',
  },
};

/** True once a tracking link has been configured for this partner. */
export function isPartnerActive(id: PartnerId): boolean {
  return TRACKING_LINKS[id].trim().length > 0;
}

/**
 * Copies the tracking parameters of `tracking` onto `destination`.
 *
 * Returns `null` whenever the result would not actually be tracked: no link
 * configured, a link that does not parse, or one with no parameters at all.
 * Each of those would send a reader to a partner for nothing.
 */
export function buildPartnerUrl(tracking: string, destination: string): string | null {
  const trimmed = tracking.trim();
  if (!trimmed) return null;

  let marker: URLSearchParams;
  try {
    marker = new URL(trimmed).searchParams;
  } catch {
    return null;
  }
  if ([...marker].length === 0) return null;

  const target = new URL(destination);
  marker.forEach((value, key) => target.searchParams.set(key, value));
  return target.toString();
}

/**
 * The destination for `locale` carrying the partner's tracking parameters,
 * or `null` while the partner has no usable tracking link yet.
 */
export function partnerUrl(id: PartnerId, locale: Locale): string | null {
  return buildPartnerUrl(TRACKING_LINKS[id], PARTNER_DESTINATIONS[id][locale]);
}
