/**
 * The in-article ad has to be seen without getting in the way of the text:
 * early in the piece, but never between a heading and what it introduces.
 */
import { INITIAL_ARTICLES } from '../src/data/articles';
import { adPosition } from '../src/utils/articleBlocks';

let failed = 0;
const check = (name: string, ok: boolean, detail = '') => {
  if (ok) return;
  failed += 1;
  console.log(`FAIL  ${name}${detail ? ` → ${detail}` : ''}`);
};

check('короткий текст — без реклами всередині', adPosition(['a', 'b']) === -1);
check('після двох абзаців', adPosition(['a', 'b', 'c']) === 2);
check('не відразу після заголовка', adPosition(['a', '## h', 'b', 'c']) === 3);
check('не після рядка з двокрапкою', adPosition(['a', 'b:', '- x', 'c']) === 3);
check('не впритул до карти', adPosition(['a', 'b', 'c', 'd'], 2) === 3);

for (const article of INITIAL_ARTICLES) {
  const bodies = [article.body, article.i18n?.ru?.body, article.i18n?.ro?.body].filter(
    (body): body is string[] => Boolean(body),
  );
  for (const body of bodies) {
    const at = adPosition(body);
    check('реклама не відриває заголовок від тексту', at < 0 || !body[at - 1].startsWith('#'), article.slug);
  }
}

if (failed > 0) {
  console.log(`${failed} failing case(s).`);
  process.exit(1);
}
console.log('All ad position checks passed.');
