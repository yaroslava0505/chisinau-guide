import type { FilterState, Place, PlaceCategoryId } from '../types';
import { foldWords, similar } from './fold';

/**
 * Search is intentionally more than a name match: people type what they want
 * to do ("кава", "ноутбук", "cu copilul"), not what a venue is called. Each
 * rule below maps such an intent onto a category and/or a concrete predicate.
 *
 * Patterns are listed in all three site languages, so a Romanian query works
 * even while the interface is in Ukrainian and vice versa.
 */
interface IntentRule {
  /** Substrings that trigger the rule. Roots are kept short on purpose. */
  patterns: string[];
  category?: PlaceCategoryId;
  /** Extra condition a place must satisfy to count as a match for this intent. */
  matches?: (place: Place) => boolean;
  /** Filters applied when the user submits this query. */
  filters?: Partial<FilterState>;
}

const INTENT_RULES: IntentRule[] = [
  {
    patterns: ['кав', 'кофе', 'coffee', 'cafea', 'cafenea', 'espresso', 'еспресо', 'эспрессо', 'капучино', 'latte', 'лате'],
    category: 'cafes',
  },
  {
    patterns: ['тих', 'тиш', 'тишин', 'quiet', 'спокій', 'спокой', 'усаміт', 'уедин', 'liniș', 'linis', 'calm'],
    category: 'quiet_places',
  },
  {
    // A place is only offered for laptop work when its Wi-Fi is confirmed.
    patterns: ['ноутбук', 'laptop', 'робот', 'работ', 'work', 'коворк', 'cowork', 'фріланс', 'фрилан', 'freelance', 'lucr', 'muncă', 'munca', 'birou'],
    category: 'remote_work',
    matches: (place) => place.wifi === true,
    filters: { hasWifi: true },
  },
  {
    patterns: ['wifi', 'wi-fi', 'вайфай', 'вай-фай', 'інтернет', 'интернет', 'internet'],
    matches: (place) => place.wifi === true,
    filters: { hasWifi: true },
  },
  {
    patterns: ['терас', 'terrace', 'terasă', 'terasa', 'надвор', 'вулиц', 'на вулиці', 'на улице'],
    matches: (place) => place.terrace === true,
    filters: { hasTerrace: true },
  },
  {
    patterns: ['безкоштов', 'бесплат', 'free', 'даром', 'gratuit', 'gratis'],
    matches: (place) => place.free_entry === true,
    filters: { freeOnly: true },
  },
  {
    patterns: ['візок', 'коляск', 'wheelchair', 'accesibil', 'доступн'],
    matches: (place) => place.wheelchair === true,
    filters: { wheelchair: true },
  },
  {
    patterns: ['погуля', 'прогулян', 'гуля', 'парк', 'parc', 'walk', 'сквер', 'plimb'],
    category: 'walks',
  },
  {
    patterns: ['поїс', 'поес', 'їж', 'еда', 'обід', 'обед', 'вечер', 'ужин', 'ресторан', 'restaurant', 'food', 'голод', 'foame', 'mânca', 'manca', 'prânz', 'pranz'],
    category: 'food',
  },
  {
    patterns: ['читат', 'читан', 'книг', 'бібліот', 'библиот', 'read', 'citi', 'carte', 'bibliotec'],
    category: 'quiet_places',
    matches: (place) => place.venue_type === 'library',
  },
  {
    patterns: ['музе', 'muze', 'вистав', 'выстав', 'expozi', 'галере', 'galer', 'майстер', 'мастер', 'atelier', 'кіно', 'кино', 'cinema', 'театр', 'teatru', 'зайня', 'розваг', 'развлеч'],
    category: 'activities',
  },
  {
    patterns: ['побачен', 'свидан', 'романт', 'romantic', 'удвох', 'вдвоём', 'вдвоем', 'date', 'întâlnire', 'intalnire', 'în doi', 'in doi'],
    category: 'food',
  },
];

export interface QueryIntent {
  category?: PlaceCategoryId;
  filters: Partial<FilterState>;
  rules: IntentRule[];
}

const normalize = (value: string) => value.toLowerCase().trim();

/** Detects which intents a raw query expresses. */
export function analyzeQuery(rawQuery: string): QueryIntent {
  const query = normalize(rawQuery);
  const rules = query
    ? INTENT_RULES.filter((rule) => rule.patterns.some((pattern) => query.includes(pattern)))
    : [];

  const filters: Partial<FilterState> = {};
  rules.forEach((rule) => Object.assign(filters, rule.filters));

  return {
    category: rules.find((rule) => rule.category)?.category,
    filters,
    rules,
  };
}

/** Every text field a place can be found by. */
function haystack(place: Place): string {
  return [
    place.name,
    place.description,
    place.subcategory,
    place.district,
    place.address,
    place.atmosphere ?? '',
    place.venue_type ?? '',
    place.cuisine ?? '',
    place.activity_type ?? '',
    place.walk_type ?? '',
    ...(place.tags ?? []),
  ]
    .join(' ')
    .toLowerCase();
}

interface FoldedPlace {
  name: string[];
  rest: string[];
}

const foldedPlaces = new WeakMap<Place, FoldedPlace>();

/** Folded words of a place in every language it is written in, computed once. */
function foldedPlace(place: Place): FoldedPlace {
  const cached = foldedPlaces.get(place);
  if (cached) return cached;

  const names = foldWords(
    [place.name, place.search_aliases?.name, place.i18n?.ru?.name, place.i18n?.ro?.name].filter(Boolean).join(' '),
  );
  // "порт мол" typed as one word, "сити пицца" typed as two.
  const joined = names.slice(1).map((word, index) => names[index] + word);
  const rest = foldWords(
    [
      place.subcategory,
      place.district,
      place.address,
      ...(place.tags ?? []),
      place.search_aliases?.text ?? '',
      ...(place.i18n?.ru?.tags ?? []),
      ...(place.i18n?.ro?.tags ?? []),
    ].join(' '),
  );
  const folded = { name: [...new Set([...names, ...joined])], rest: [...new Set(rest)] };
  foldedPlaces.set(place, folded);
  return folded;
}

const best = (typed: string, words: string[]) =>
  words.reduce((top, word) => (top === 1 ? top : Math.max(top, similar(typed, word))), 0);

/**
 * How well a query matches by sound: `name` is 0–1 when every word is found in
 * the venue's name, `anywhere` tells whether the words are spread over the
 * name, tags, district and address.
 */
function soundMatch(place: Place, query: string): { name: number; anywhere: boolean } {
  const all = foldWords(query);
  const long = all.filter((word) => word.length > 2);
  const words = long.length > 0 ? long : all;
  if (words.length === 0) return { name: 0, anywhere: false };

  const { name, rest } = foldedPlace(place);
  const inName = words.map((word) => best(word, name));
  const whole = all.length > 1 ? best(all.join(''), name) : 0;
  const every = inName.every((value) => value > 0);
  return {
    name: Math.max(whole, every ? inName.reduce((sum, value) => sum + value, 0) / words.length : 0),
    anywhere: words.every(
      (word, index) => inName[index] > 0 || rest.some((item) => word.length > 2 && item.startsWith(word)),
    ),
  };
}

/**
 * Relevance score for one place against one query.
 * Returns 0 when the place does not match at all.
 */
export function scorePlace(place: Place, rawQuery: string, intent?: QueryIntent): number {
  const query = normalize(rawQuery);
  if (!query) return 1;

  const resolved = intent ?? analyzeQuery(query);
  const name = place.name.toLowerCase();

  let score = 0;

  if (name === query) score += 100;
  else if (name.startsWith(query)) score += 60;
  else if (name.includes(query)) score += 40;

  if (place.subcategory.toLowerCase().includes(query)) score += 25;
  if ((place.tags ?? []).some((tag) => tag.toLowerCase().includes(query))) score += 22;
  if (place.district.toLowerCase().includes(query)) score += 18;
  if (place.address.toLowerCase().includes(query)) score += 12;
  if (place.description.toLowerCase().includes(query)) score += 10;

  // Multi-word queries ("тихе кафе центр") match when every word is present.
  const words = query.split(/\s+/).filter((w) => w.length > 2);
  if (words.length > 1) {
    const text = haystack(place);
    if (words.every((word) => text.includes(word))) score += 20;
  }

  const sound = soundMatch(place, query);
  // The fewer other words in the name, the likelier it is the place meant.
  if (sound.name > 0) score += Math.round(50 * sound.name + 8 / foldWords(place.name).length);
  else if (sound.anywhere) score += 14;

  // A rule that states a requirement ("with Wi-Fi") filters rather than
  // boosts: a place whose Wi-Fi nobody confirmed must not surface just because
  // the words matched its description.
  const failsRequirement = resolved.rules.some((rule) => rule.matches && !rule.matches(place));
  if (failsRequirement) return 0;

  resolved.rules.forEach((rule) => {
    if (rule.category && place.category === rule.category) score += 30;
    if (rule.matches?.(place)) score += 26;
  });

  return score;
}

export interface SearchResult {
  places: Place[];
  intent: QueryIntent;
}

/** Filters and ranks places for a free-text query. */
export function searchPlaces(places: Place[], rawQuery: string): SearchResult {
  const query = normalize(rawQuery);
  const intent = analyzeQuery(query);

  if (!query) return { places, intent };

  const scored = places
    .map((place) => ({ place, score: scorePlace(place, query, intent) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return { places: scored.map((entry) => entry.place), intent };
}

/** True when the query matches this place at all — used by the list filter. */
export function matchesQuery(place: Place, rawQuery: string, intent?: QueryIntent): boolean {
  return scorePlace(place, rawQuery, intent) > 0;
}
