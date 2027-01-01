/**
 * A list of places and events carried by the link itself:
 * `/favorites?list=valea-morilor,tucano-coffee-kenya&events=rammstein-2027`.
 *
 * No server and no account: whoever opens the link sees the list, and it keeps
 * working as long as the slugs exist. Slugs that have since been removed are
 * simply skipped.
 */
export interface SharedList {
  places: string[];
  events: string[];
}

/** A link pasted from elsewhere must not be able to make the page render thousands of cards. */
const MAX_ITEMS = 100;

const split = (value: string | null): string[] =>
  [...new Set((value ?? '').split(',').map((slug) => slug.trim()))]
    .filter((slug) => /^[a-z0-9-]+$/.test(slug))
    .slice(0, MAX_ITEMS);

export function parseSharedList(query: URLSearchParams): SharedList | null {
  const list = { places: split(query.get('list')), events: split(query.get('events')) };
  return list.places.length + list.events.length > 0 ? list : null;
}

/** Commas are left readable: slugs never need escaping. */
export function sharedListQuery({ places, events }: SharedList): string {
  return [places.length && `list=${places.join(',')}`, events.length && `events=${events.join(',')}`]
    .filter(Boolean)
    .join('&');
}
