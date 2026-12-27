/**
 * Sound-alike matching across scripts.
 *
 * Most venue names are Romanian or English, while visitors type them the way
 * they hear them: "ла плачента", "макдональдс", "андис пицца", "placinte".
 * `fold` turns any of those into one rough Latin spelling, and `similar`
 * forgives the slips that remain after that.
 */

const CYRILLIC: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', ґ: 'g', д: 'd', е: 'e', є: 'e', э: 'e', ё: 'io', ж: 'j', з: 'z',
  и: 'i', і: 'i', ї: 'i', ы: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'C', ч: 'C', ш: 'S', щ: 'S', ь: '', ъ: '', ю: 'iu', я: 'ia',
};

/** One lower-case word → its rough sound. `C` is a ts/ch sound, `S` is sh. */
function foldWord(word: string): string {
  let out = word;
  if (/[а-яёіїєґ]/.test(out)) {
    out = out.replace(/дж/g, 'ж').replace(/[а-яёіїєґ]/g, (letter) => CYRILLIC[letter] ?? '');
  } else {
    out = out
      .replace(/[șş]/g, 'S')
      .replace(/[țţ]/g, 'C')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/^mc/, 'mak')
      .replace(/sh/g, 'S')
      .replace(/ph/g, 'f')
      .replace(/ck/g, 'k')
      .replace(/ch(?=[ei])/g, 'k')
      .replace(/ch/g, 'C')
      .replace(/gh/g, 'g')
      .replace(/zz|tz|ts/g, 'C')
      .replace(/cc?(?=[eiy])/g, 'C')
      .replace(/[cq]/g, 'k')
      .replace(/ou|oo/g, 'u')
      .replace(/x/g, 'ks')
      .replace(/w/g, 'v')
      .replace(/y/g, 'i');
  }
  return out.replace(/(.)\1+/g, '$1');
}

/** Splits text into folded words; apostrophes and hyphens join, the rest separates. */
export function foldWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/['’ʼ`-]/g, '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map(foldWord)
    .filter(Boolean);
}

const VOWELS = new Set('aeiou');
/** Sounds people swap when writing a name by ear. */
const NEAR = ['td', 'bp', 'gk', 'gh', 'hk', 'vf', 'vu', 'zs', 'sS', 'CS', 'Cs', 'Cz', 'Ck', 'jC', 'jS', 'ji'];

function swapCost(a: string, b: string): number {
  if (a === b) return 0;
  if (VOWELS.has(a) && VOWELS.has(b)) return 0.5;
  return NEAR.some((pair) => pair.includes(a) && pair.includes(b)) ? 0.5 : 1;
}

const gapCost = (letter: string) => (VOWELS.has(letter) ? 0.5 : 1);

function distance(a: string, b: string): number {
  let previous = [0];
  for (let j = 1; j <= b.length; j += 1) previous[j] = previous[j - 1] + gapCost(b[j - 1]);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [previous[0] + gapCost(a[i - 1])];
    for (let j = 1; j <= b.length; j += 1) {
      row[j] = Math.min(
        previous[j] + gapCost(a[i - 1]),
        row[j - 1] + gapCost(b[j - 1]),
        previous[j - 1] + swapCost(a[i - 1], b[j - 1]),
      );
    }
    previous = row;
  }
  return previous[b.length];
}

/** Longer words forgive more; a three-letter word must be spelled right. */
const tolerance = (length: number) => (length <= 3 ? 0 : length <= 5 ? 0.5 : length <= 7 ? 1 : 1.5);

/** 1 = same word or its beginning, 0.7 = sounds alike, 0 = different. */
export function similar(typed: string, word: string): number {
  if (typed === word || (typed.length >= 3 && word.startsWith(typed))) return 1;
  const allowed = tolerance(Math.min(typed.length, word.length));
  if (allowed === 0) return 0;
  if (distance(typed, word) <= allowed) return 0.7;
  // Still typing: "плачен" against the start of "placinte".
  if (typed.length >= 5 && word.length > typed.length && distance(typed, word.slice(0, typed.length)) <= allowed) {
    return 0.7;
  }
  return 0;
}
