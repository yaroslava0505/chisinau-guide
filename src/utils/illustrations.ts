import type { CityEvent, Place, PlaceCategoryId } from '../types';
import { INITIAL_ARTICLES } from '../data/articles';
import { INITIAL_EVENTS } from '../data/chisinauPlaces';

/**
 * Thematic illustrations.
 *
 * The catalogue holds no photographs of the venues themselves. Rather than
 * leaving every card blank, the interface shows a stock image that matches the
 * *kind* of place — always labelled as illustrative, so it is never mistaken
 * for a picture of that particular venue. A real photo, once added to
 * `place.photos`, replaces the illustration.
 *
 * Selection is deterministic (hashed from the slug) so a place keeps the same
 * image between visits and never flickers between renders.
 */

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=1000&auto=format&fit=crop`;

/** Pools keyed by the most specific thing known about a place. */
const BY_SUBTYPE: Record<string, string[]> = {
  // food — cuisine
  pizza: [U('1513104890138-7c749659a591'), U('1565299624946-b28f40a0ae38')],
  burgers: [U('1568901346375-23c9450c58cd'), U('1571091718767-18b5b1457add')],
  sushi: [U('1579871494447-9811cf80d66c'), U('1553621042-f6e147245754')],
  italian: [U('1555396273-367ea4eb4db5'), U('1481931098730-318b6f776db0')],
  meat: [U('1546964124-0cce460f38ef'), U('1558030006-450675393462')],
  moldovan: [U('1555939594-58d7cb561ad1'), U('1476224203421-9ac39bcb3327')],
  vegetarian: [U('1512621776951-a57141f2eefd'), U('1540420773420-3366772f4999')],
  bakery: [U('1509440159596-0249088772ff'), U('1608198093002-ad4e005484ec')],
  desserts: [U('1488477181946-6428a0291777'), U('1551024506-0bccd828d307')],
  street_food: [U('1601050690597-df0568f70950'), U('1550547660-d9450f859349')],
  healthy: [U('1540189549336-e6e99c3679fe'), U('1512621776951-a57141f2eefd')],

  // activities — type
  museum: [U('1554907984-15263bfd63bd'), U('1770910195254-d0f97308c30f')],
  exhibition: [U('1518998053901-5348d3961a04'), U('1531058020387-3be344556be6')],
  cinema: [U('1489599849927-2ee91cede3ba'), U('1517604931442-7e0c8ed2963c')],
  theatre: [U('1503095396549-807759245b35'), U('1507924538820-ede94a04019d')],
  concert: [U('1465847899084-d164df4dedc6'), U('1493225457124-a3eb161ffa5f')],
  workshop: [U('1522202176988-66273c2fd55f'), U('1544928147-79a2dbc1f389')],
  sport: [U('1534438327276-14e5300c3a48'), U('1571019613454-1cb2f99b2d8b')],
  creative: [U('1513364776144-60967b0f800f'), U('1753164725860-ffcd260b7b32')],
  wellness: [U('1544161515-4ab6ce6db874'), U('1540555700478-4be289fbecef')],
  entertainment: [U('1596464716127-f2a82984de30'), U('1503919545889-aef636e10ad4')],

  // walks — type
  park: [U('1519331379826-f10be5486c6f'), U('1441974231531-c6227db76b6e'), U('1742827620052-af00b20fab71')],
  square: [U('1519331379826-f10be5486c6f'), U('1441974231531-c6227db76b6e')],
  route: [U('1572170490453-fdf4bc1f4679'), U('1672430172282-fd2167ba8067')],
  nature: [U('1448375240586-882707db888b'), U('1476231682828-37e571bc172f'), U('1742931568565-aca88c43ada7')],
  scenic: [U('1470252649378-9c29740c9fa8'), U('1731857796983-4e392cd86726')],
  sunset: [U('1495616811223-4d98c6e9c869'), U('1472120435266-53107fd0c44a')],
  photo: [U('1553592742-def0a198f084'), U('1766126535244-b75a7b8d511d')],

  // quiet places — venue type
  library: [
    U('1521587760476-6c12a4b040da'), U('1507842217343-583bb7270b66'),
    U('1760166699654-5d0e10f51994'), U('1754697831323-6d51e460ba8f'),
  ],

  // remote work / cafes — venue type
  coworking: [U('1497215728101-856f4ea42174'), U('1527192491265-7e15c55b1ed2'), U('1758691737060-3814f16d5aba')],
  cafe: [
    U('1554118811-1e0d58224f24'), U('1501339847302-ac426a4a7cbb'),
    U('1749733600739-23f17b79f788'), U('1753873555674-1d6698c7537b'),
    U('1762754105061-8082763619e6'), U('1746933117276-a5520d0f6aae'),
  ],
  bistro: [U('1555396273-367ea4eb4db5'), U('1414235077428-338989a2e8c0')],
  restaurant: [U('1517248135467-4c7edcad34c4'), U('1552566626-52f8b828add9')],
  culture: [U('1518998053901-5348d3961a04'), U('1507924538820-ede94a04019d')],

  // shopping centres — venue type
  mall: [
    U('1758448501002-8c7bb7a7d9ff'), U('1761333482894-700fc6aebd47'),
    U('1742602446126-e10f78b518b6'),
  ],
};

/**
 * Pools for events, keyed by `event_type`. Kept separate from the place pools
 * and deliberately several images deep: the afiș shows many events of the same
 * type side by side, and a one-image-per-type pool made neighbouring cards look
 * like duplicates of each other.
 */
const BY_EVENT_TYPE: Record<string, string[]> = {
  concert: [
    U('1465847899084-d164df4dedc6'), U('1493225457124-a3eb161ffa5f'),
    U('1470225620780-dba8ba36b745'), U('1501386761578-eac5c94b800a'),
    U('1459749411175-04bf5292ceea'), U('1524368535928-5b5e00ddc76b'),
  ],
  theatre: [
    U('1503095396549-807759245b35'), U('1507924538820-ede94a04019d'),
    U('1514306191717-452ec28c7814'), U('1580809361436-42a7ec204889'),
  ],
  exhibition: [
    U('1518998053901-5348d3961a04'), U('1554907984-15263bfd63bd'),
    U('1536924940846-227afb31e2a5'), U('1544967082-d9d25d867d66'),
    U('1770910195254-d0f97308c30f'),
  ],
  festival: [
    U('1531058020387-3be344556be6'), U('1533174072545-7a4b6ad7a6c3'),
    U('1506157786151-b8491531f063'),
  ],
  kids: [
    U('1503919545889-aef636e10ad4'), U('1472162072942-cd5147eb3902'),
    U('1503454537195-1dcabb73ffb9'), U('1596464716127-f2a82984de30'),
  ],
  sport: [
    U('1534438327276-14e5300c3a48'), U('1552674605-db6ffd4facb5'),
    U('1461896836934-ffe607ba8211'), U('1476480862126-209bfaa8edc8'),
    U('1571019613454-1cb2f99b2d8b'),
  ],
  cinema: [
    U('1489599849927-2ee91cede3ba'), U('1517604931442-7e0c8ed2963c'),
    U('1536440136628-849c177e76a1'), U('1485846234645-a62644f84728'),
    U('1542204165-65bf26472b9b'),
  ],
  workshop: [
    U('1522202176988-66273c2fd55f'), U('1544928147-79a2dbc1f389'),
    U('1556910103-1c02745aae4d'), U('1452860606245-08befc0ff44b'),
    U('1513364776144-60967b0f800f'),
  ],
  lecture: [
    U('1524178232363-1fb2b075b655'), U('1540575467063-178a50c2df87'),
    U('1587825140708-dfaf72ae4b04'), U('1521587760476-6c12a4b040da'),
  ],
};

const unique = (urls: string[]) => [...new Set(urls)];

/**
 * Fallback pools when nothing more specific is known — also what an article
 * gets, since an article covers a whole category. They are built from the
 * subtype and event pools above rather than two images each: with dozens of
 * articles in one category, a short pool puts the same picture on cards
 * sitting next to each other.
 */
const BY_CATEGORY: Record<PlaceCategoryId, string[]> = {
  remote_work: unique([
    U('1497215728101-856f4ea42174'), U('1442512595331-e89e73853f31'),
    U('1524178232363-1fb2b075b655'), U('1540575467063-178a50c2df87'),
    ...BY_SUBTYPE.library,
  ]),
  quiet_places: unique([
    ...BY_SUBTYPE.library, ...BY_SUBTYPE.park, ...BY_SUBTYPE.nature,
    U('1587825140708-dfaf72ae4b04'),
  ]),
  cafes: unique([
    U('1554118811-1e0d58224f24'), U('1442512595331-e89e73853f31'),
    ...BY_SUBTYPE.bakery, ...BY_SUBTYPE.desserts, ...BY_SUBTYPE.healthy,
  ]),
  food: unique([
    U('1517248135467-4c7edcad34c4'),
    ...BY_SUBTYPE.moldovan, ...BY_SUBTYPE.italian, ...BY_SUBTYPE.meat,
    ...BY_SUBTYPE.sushi, ...BY_SUBTYPE.pizza, ...BY_SUBTYPE.burgers,
    ...BY_SUBTYPE.street_food, ...BY_SUBTYPE.vegetarian,
  ]),
  walks: unique([
    ...BY_SUBTYPE.park, ...BY_SUBTYPE.nature, ...BY_SUBTYPE.scenic,
    ...BY_SUBTYPE.sunset, ...BY_SUBTYPE.route, ...BY_SUBTYPE.photo,
  ]),
  activities: unique([
    ...BY_EVENT_TYPE.concert, ...BY_EVENT_TYPE.theatre, ...BY_EVENT_TYPE.exhibition,
    ...BY_EVENT_TYPE.cinema, ...BY_EVENT_TYPE.festival, ...BY_EVENT_TYPE.kids,
    ...BY_EVENT_TYPE.sport, ...BY_EVENT_TYPE.workshop, ...BY_EVENT_TYPE.lecture,
    ...BY_SUBTYPE.museum, ...BY_SUBTYPE.creative, ...BY_SUBTYPE.entertainment,
  ]),
  shopping_centers: unique([
    U('1758448501002-8c7bb7a7d9ff'), U('1761333482894-700fc6aebd47'),
    U('1555529669-e69e7aa0ba9a'), U('1441986300917-64674bd600d8'),
    U('1472851294608-062f824d29cc'), U('1519415510236-718bdfcd89c8'),
  ]),
};

/** Small stable hash so a place always gets the same image from its pool. */
function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = (h * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/**
 * The illustration for a place, or null when it has a real photograph and
 * needs none.
 */
export function getIllustration(place: Place): string | null {
  if (place.photos.length > 0) return null;

  const key = place.cuisine ?? place.activity_type ?? place.walk_type ?? place.venue_type;
  const pool = (key && BY_SUBTYPE[key]) || BY_CATEGORY[place.category];
  return pool[hash(place.slug) % pool.length];
}

/**
 * The image actually shown for a place — its own photo if it has one,
 * otherwise the same illustration `PlacePhoto` renders. Used for SEO (meta
 * tags, JSON-LD `image`) so a shared link's preview matches the page itself
 * instead of falling back to the site-wide default image.
 */
export function getPlaceImage(place: Place): string {
  return place.photos[0] ?? getIllustration(place) ?? '';
}

/**
 * A themed illustration for content that isn't a place record — currently
 * just articles, keyed by category rather than cuisine/venue type since an
 * article covers a whole category, not one specific subtype. `seed` (the
 * article's slug) keeps the pick stable between renders, same as `getIllustration`.
 */
/**
 * Walks a list in the order it is displayed and hands out pool images one
 * after another, so neighbouring cards never share a picture. Hashing alone
 * cannot promise that: two slugs can land on the same index and the repeat
 * then sits in plain sight, side by side.
 */
function spread(slugs: string[], pool: string[]): Map<string, string> {
  return new Map(slugs.map((slug, index) => [slug, pool[index % pool.length]]));
}

/** Articles, in the order they are listed: newest first, slug to break ties. */
const ARTICLE_IMAGES = (() => {
  const byCategory = new Map<PlaceCategoryId, string[]>();
  for (const article of INITIAL_ARTICLES) {
    const list = byCategory.get(article.category) ?? [];
    list.push(article.slug);
    byCategory.set(article.category, list);
  }

  const assigned = new Map<string, string>();
  for (const [category, slugs] of byCategory) {
    const order = [...slugs].sort((a, b) => {
      const byDate = (INITIAL_ARTICLES.find((x) => x.slug === b)?.publishedAt ?? '').localeCompare(
        INITIAL_ARTICLES.find((x) => x.slug === a)?.publishedAt ?? '',
      );
      return byDate !== 0 ? byDate : a.localeCompare(b);
    });
    for (const [slug, image] of spread(order, BY_CATEGORY[category])) assigned.set(slug, image);
  }
  return assigned;
})();

/** Events, in the order the listing shows them: soonest first. */
const EVENT_IMAGES = (() => {
  const byType = new Map<string, string[]>();
  const order = [...INITIAL_EVENTS].sort((a, b) => a.date_iso.localeCompare(b.date_iso));
  for (const event of order) {
    const list = byType.get(event.event_type) ?? [];
    list.push(event.slug);
    byType.set(event.event_type, list);
  }

  const assigned = new Map<string, string>();
  for (const [type, slugs] of byType) {
    const pool = BY_EVENT_TYPE[type] ?? BY_CATEGORY.activities;
    for (const [slug, image] of spread(slugs, pool)) assigned.set(slug, image);
  }
  return assigned;
})();

export function getCategoryIllustration(category: PlaceCategoryId, seed: string): string {
  const pool = BY_CATEGORY[category];
  return ARTICLE_IMAGES.get(seed) ?? pool[hash(seed) % pool.length];
}

/**
 * The image shown for an event. Anything we host ourselves wins: a licensed
 * photo (marked by `image_credit`) or a poster drawn for this event, which
 * carries no credit but is still deliberate. Only an event with neither falls
 * back to an illustration from the pool for its type — picked by slug, so the
 * choice is stable and two events of the same type don't share a picture.
 */
export function getEventImage(event: CityEvent): string {
  if (event.image.startsWith('/') || event.image_credit) return event.image;

  const pool = BY_EVENT_TYPE[event.event_type] ?? BY_CATEGORY.activities;
  return EVENT_IMAGES.get(event.slug) ?? pool[hash(event.slug) % pool.length];
}
