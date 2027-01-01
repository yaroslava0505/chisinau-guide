import { INITIAL_EVENTS, INITIAL_PLACES } from '../src/data/chisinauPlaces';
import { INITIAL_ARTICLES } from '../src/data/articles';
import { collectSitemapPaths, generateSitemapXml } from '../src/utils/seo';

// One unescaped `&` in an image address once made the whole sitemap invalid,
// and Search Console reported 0 pages for weeks while the site looked fine.
let failed = 0;
const t = (label: string, actual: unknown, expected: unknown) => {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label} → ${JSON.stringify(actual)}`);
};

const xml = generateSitemapXml(INITIAL_PLACES, INITIAL_ARTICLES, INITIAL_EVENTS);
const bareAmpersands = xml.match(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);).{0,30}/gi) ?? [];
t('no unescaped ampersands', bareAmpersands.slice(0, 3), []);

const open: string[] = [];
const mismatched: string[] = [];
for (const [, closing, name, selfClosing] of xml.matchAll(/<(\/?)([a-z:]+)[^<>]*?(\/?)>/gi)) {
  if (selfClosing) continue;
  if (!closing) open.push(name);
  else if (open.pop() !== name) mismatched.push(name);
}
t('every tag is closed', [...mismatched, ...open], []);

const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const paths = collectSitemapPaths(INITIAL_PLACES, INITIAL_ARTICLES, INITIAL_EVENTS);
t('every page is listed in three languages', locs.length, paths.length * 3);
t('no page is listed twice', new Set(locs).size, locs.length);

console.log(failed === 0 ? 'All sitemap checks passed.' : `${failed} failing case(s).`);
process.exit(failed === 0 ? 0 : 1);
