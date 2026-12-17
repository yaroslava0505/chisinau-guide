import React from 'react';
import { Car, ExternalLink } from 'lucide-react';
import { useLocale } from '../../i18n';
import { partnerUrl, type PartnerId } from '../../data/partners';

/**
 * A paid recommendation, shown only when the partner is actually configured.
 *
 * Two things are deliberate. The disclosure sits above the button, not in
 * small print below it, so nobody clicks before knowing the guide is paid.
 * And the link carries `rel="sponsored"` — Google asks for it on affiliate
 * links, and without it the whole site's rankings are at risk, which would
 * cost far more than the commission.
 */
interface PartnerCalloutProps {
  partner: PartnerId;
}

export const PartnerCallout: React.FC<PartnerCalloutProps> = ({ partner }) => {
  const { locale, t } = useLocale();
  const href = partnerUrl(partner, locale);
  if (!href) return null;

  const copy = t.partners[partner];

  return (
    <aside className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6 space-y-3">
      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
        {t.partners.label}
      </p>
      <h2 className="text-lg font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
        {copy.title}
      </h2>
      <p className="text-sm text-zinc-700 leading-relaxed">{copy.text}</p>
      <p className="text-xs text-zinc-500 leading-relaxed">{t.partners.disclosure}</p>
      <a
        href={href}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className="inline-flex items-center gap-2 bg-zinc-900 text-white font-bold text-sm px-5 py-3 rounded-2xl hover:bg-zinc-800 transition-colors"
      >
        <Car className="w-4 h-4" aria-hidden="true" />
        {copy.cta}
        <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
      </a>
    </aside>
  );
};
