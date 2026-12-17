import { PARTNER_DESTINATIONS, buildPartnerUrl, partnerUrl } from '../src/data/partners';

/**
 * The partner block must stay invisible until a real tracking link is in
 * place, and must carry the marker onto every locale's destination.
 */
const locales = ['uk', 'ru', 'ro'] as const;
let failed = 0;
const check = (name: string, ok: boolean) => {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
};

// The link configured in the repository must produce a tracked URL for every
// language — an untracked one would send readers away and earn nothing.
check(
  'налаштоване посилання працює в усіх трьох мовах',
  locales.every((locale) => {
    const url = partnerUrl('localrent', locale);
    return url !== null && new URL(url).searchParams.has('r');
  }),
);

const dest = PARTNER_DESTINATIONS.localrent;
const link = 'https://www.localrent.com/ru/moldova/?mrk=42&utm_source=x';
const urls = locales.map((locale) => buildPartnerUrl(link, dest[locale]));

check('із посиланням усі три мови отримують адресу', urls.every((url) => url !== null));
check('маркер переноситься на кожну мову', urls.every((url) => url?.includes('mrk=42')));
check('усі параметри маркера переносяться', urls.every((url) => url?.includes('utm_source=x')));
check(
  'румунська йде на власний домен Localrent',
  urls[2]?.startsWith('https://localrent.ro/moldova/chisinau/') === true,
);
check(
  'українська й російська ведуть на свої мовні сторінки',
  urls[0]?.includes('/uk/moldova/chisinau/') === true &&
    urls[1]?.includes('/ru/moldova/chisinau/') === true,
);
check(
  'сторінка призначення не підміняється сторінкою з кабінету',
  urls.every((url, i) => url?.startsWith(dest[locales[i]]) === true),
);
check(
  'посилання без параметрів не публікується — воно нічого не заробляє',
  locales.every((locale) => buildPartnerUrl('https://www.localrent.com/ru/moldova/', dest[locale]) === null),
);
check('зіпсоване посилання не публікується', buildPartnerUrl('не-посилання', dest.uk) === null);
check('порожнє посилання не публікується', buildPartnerUrl('   ', dest.uk) === null);

console.log(failed === 0 ? '\nAll partner cases pass.' : `\n${failed} failing case(s).`);
