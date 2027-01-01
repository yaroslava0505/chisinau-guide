import type { Locale } from './i18n/types';

/** Fields of a Place that are worth translating. */
export interface PlaceTranslation {
  name?: string;
  description?: string;
  subcategory?: string;
  tags?: string[];
  photo_caption?: string;
  /** See `Place.seo_title`. */
  seo_title?: string;
}

/** Fields of a CityEvent that are worth translating. */
export interface EventTranslation {
  title?: string;
  description?: string;
  category?: string;
  price?: string;
  date?: string;
  time?: string;
  /** Venue name and address — they carry Ukrainian wording in the source record. */
  location_name?: string;
  address?: string;
  tags?: string[];
  image_caption?: string;
  /**
   * Only for graphics we draw ourselves, which carry words: each language
   * needs its own file. A photograph is the same picture everywhere and stays
   * on the event record.
   */
  image?: string;
}

/**
 * Translations live on the record itself so they survive localStorage and can
 * be edited in the admin panel. The default locale (uk) is stored in the
 * top-level fields; anything missing here falls back to it.
 */
export type PlaceI18n = Partial<Record<Exclude<Locale, 'uk'>, PlaceTranslation>>;
export type EventI18n = Partial<Record<Exclude<Locale, 'uk'>, EventTranslation>>;

/** A comment a visitor left on a place. */
export interface PlaceComment {
  id: string;
  place_id: string;
  /** Display name; empty means the visitor stayed anonymous. */
  author: string;
  text: string;
  /** ISO timestamp of when it was written. */
  created_at: string;
}

/** Fields that can be marked as verified on a Place. */
import type { PartnerId } from './data/partners';

export type ConfirmedField =
  | 'name'
  | 'address'
  | 'coordinates'
  | 'opening_hours'
  | 'website'
  | 'phone'
  | 'cuisine'
  | 'wifi'
  | 'terrace'
  | 'air_conditioning'
  | 'wheelchair'
  | 'pet_friendly'
  | 'kids_friendly'
  | 'parking'
  | 'free_entry'
  | 'photos'
  | 'price_range'
  | 'breakfast'
  | 'kids_room'
  | 'kids_menu'
  | 'reservation'
  | 'delivery'
  | 'banquet'
  | 'business_lunch'
  | 'live_music'
  | 'wifi_rating'
  | 'quiet_rating'
  | 'outlet_rating'
  | 'comfort_rating'
  | 'work_rating'
  | 'calls_rating';

export type CategoryId =
  | 'all'
  | 'remote_work'
  | 'quiet_places'
  | 'cafes'
  | 'food'
  | 'walks'
  | 'activities'
  | 'shopping_centers'
  | 'events';

/** Categories that actually hold Place records (events live in their own collection). */
export type PlaceCategoryId = Exclude<CategoryId, 'all' | 'events'>;

export type District =
  | 'Центр'
  | 'Ришканівка'
  | 'Ботаніка'
  | 'Буюкань'
  | 'Чокана'
  | 'Телецентр'
  | 'Скулянка';

export type Atmosphere = 'creative' | 'aesthetic' | 'cozy' | 'vibrant' | 'minimalist';

export type VenueType =
  | 'cafe'
  | 'coworking'
  | 'park'
  | 'library'
  | 'nature'
  | 'restaurant'
  | 'bistro'
  | 'bakery'
  | 'culture'
  | 'mall';

/** What a `price_range` describes, so the label can be translated. */
export type PriceKind =
  | 'menu'
  | 'drinks'
  | 'pastries'
  | 'tickets'
  | 'entry'
  | 'membership'
  | 'coworking'
  | 'products';

/** Extra structured data for walking routes (category `walks`). */
export interface WalkRoute {
  duration_min: number;
  distance_km: number;
  difficulty: 'easy' | 'moderate' | 'hard';
  start: string;
  finish: string;
  highlights: string[];
  cafes_on_route: string[];
}

export interface WorkInfo {
  outlets?: boolean;
  /** `zone` — there is a separate quiet room or area. */
  quiet?: 'quiet' | 'zone' | 'noisy';
  /**
   * `desks` — the venue rents out workplaces, so staying all day is the point.
   * `ok` — nobody hurries you; says nothing about laptops in particular.
   */
  laptops?: 'desks' | 'welcome' | 'ok' | 'discouraged';
}

export interface Place {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: PlaceCategoryId;
  /**
   * Extra categories this place also belongs in — a mall whose own site states
   * free Wi-Fi and offices belongs in "remote work" too, without leaving the
   * shopping-centres feed. Only set it when the record carries the confirmed
   * fields that justify the second category.
   */
  also_in?: PlaceCategoryId[];
  subcategory: string;
  district: District;
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  website: string;
  instagram: string;
  opening_hours: string;
  /**
   * Hours a venue announced for particular dates, mostly public holidays:
   * `{ '2027-01-01': '14:00 – 22:00' }`, or an empty string for "closed".
   * Only from a published source — never the usual hours carried over.
   */
  special_hours?: Record<string, string>;
  price_level: 1 | 2 | 3; // 1 = $, 2 = $$, 3 = $$$
  /** Approximate prices in MDL as published on the venue's own site or menu. */
  price_range?: { from: number; to: number; kind: PriceKind };
  photos: string[];
  /**
   * What the photo shows, when it is not this exact venue — a chain's own
   * picture of its restaurants rather than of this branch. Shown as the note
   * on the photo, in place of the "illustrative" label, so a card never
   * implies more than it has.
   */
  photo_caption?: string;
  /**
   * Headline for the browser tab and search results, when the default
   * «name — type» does not say what people search for (an address, a
   * district, what the place is for). The on-page heading stays the name.
   */
  seo_title?: string;

  /**
   * Characteristic ratings, 1 to 5.
   *
   * Optional on purpose: a rating may only be present when somebody actually
   * measured it on the spot. An absent value means "not checked yet" and the
   * interface says so instead of guessing.
   */
  wifi_rating?: number;
  quiet_rating?: number;
  outlet_rating?: number;
  comfort_rating?: number;
  work_rating?: number;
  calls_rating?: number;

  /**
   * Amenities. `true` means confirmed present, `false` means confirmed absent,
   * and `undefined` means nobody has checked — the three states are different
   * and the interface must not collapse the last two into "no".
   */
  kids_friendly?: boolean;
  pet_friendly?: boolean;
  terrace?: boolean;
  parking?: boolean;
  air_conditioning?: boolean;
  wifi?: boolean;
  wheelchair?: boolean;
  free_entry?: boolean;
  low_crowd?: boolean;
  good_for_reading?: boolean;
  long_stay_ok?: boolean;
  solo_friendly?: boolean;
  breakfast?: boolean;
  /** Venue features stated on the venue's own site; same three-state rule. */
  kids_room?: boolean;
  kids_menu?: boolean;
  reservation?: boolean;
  delivery?: boolean;
  banquet?: boolean;
  business_lunch?: boolean;
  live_music?: boolean;
  atmosphere?: Atmosphere;
  venue_type?: VenueType;
  /**
   * What matters to somebody coming with a laptop. Only what the venue, its
   * visitors or our own visit established; an absent key is shown to the
   * reader as "not checked", never guessed.
   */
  work_info?: WorkInfo;

  // Scenario helpers ("удвох", "з дітьми", "великий стіл", "коворкінг")
  good_for_date?: boolean;
  big_table?: boolean;

  /**
   * A service the venue itself says keeps running around the clock while its
   * hall follows `opening_hours` — written the way the venue names it, e.g.
   * `McDrive`. Shown as "<name> 24/7", so it needs no translation.
   */
  all_night_service?: string;
  /** Kitchen / cuisine key for the `food` category, e.g. 'pizza' | 'sushi'. */
  cuisine?: string;
  /** Activity type key for the `activities` category, e.g. 'museum' | 'cinema'. */
  activity_type?: string;
  /** Walk type key for the `walks` category, e.g. 'park' | 'route' | 'sunset'. */
  walk_type?: string;
  /** Structured route info, only meaningful when `walk_type === 'route'`. */
  route?: WalkRoute;

  /** Ukrainian name and labels, kept on a translated copy so search still finds them. */
  search_aliases?: { name: string; text: string };
  /** Free-form search tags (Ukrainian + latin), improves discoverability. */
  tags?: string[];

  /** Russian and Romanian versions of the text fields. */
  i18n?: PlaceI18n;

  /**
   * Where the address, coordinates and opening hours came from, e.g.
   * `OpenStreetMap`. Required attribution for ODbL data, and it tells a reader
   * which records are backed by a real source rather than invented for the demo.
   */
  source?: { name: string; url?: string };

  /**
   * Which fields of this record have actually been verified, and when.
   *
   * Anything not listed here is unknown rather than false: the interface hides
   * it instead of presenting a guess as a fact.
   */
  confirmed?: {
    fields: ConfirmedField[];
    checked_at?: string;
  };

  is_demo: boolean;
  is_featured?: boolean;
  is_popular?: boolean;
  created_at?: string;
}

export interface CityEvent {
  id: string;
  title: string;
  slug: string;
  /** Human readable date shown in the UI, e.g. '12 вересня 2026'. */
  date: string;
  /** Machine readable start date `YYYY-MM-DD` — required for the today/tomorrow/weekend filters. */
  date_iso: string;
  /** Machine readable end date for multi-day events. Falls back to `date_iso`. */
  end_date_iso?: string;
  /** Set for events that repeat every week on the weekday of `date_iso`. */
  recurring_weekly?: boolean;
  time: string;
  location_name: string;
  address: string;
  /** Human readable category label. */
  category: string;
  /** Machine readable event type used by the type filter. */
  event_type: EventType;
  price: string;
  free_entry?: boolean;
  description: string;
  image: string;
  /** Set only when `image` is a real licensed photo rather than an illustration. */
  image_credit?: ImageCredit;
  /**
   * What the photo actually shows, when that is not the event itself — the
   * venue, the objects on display, the performer at another show. Without it
   * a credited photo is taken to be a photo of this event, which for a venue
   * shot would be a quiet lie.
   */
  image_caption?: string;
  /** CSS object-position for the tall phone poster, when the subject is off-centre. */
  image_focus?: string;
  /** The event's own page on a ticketing platform or the venue's site. */
  ticket_url?: string;
  tags: string[];
  /** Russian and Romanian versions of the text fields. */
  i18n?: EventI18n;
  is_demo: boolean;
}

export type EventType =
  | 'concert'
  | 'festival'
  | 'exhibition'
  | 'theatre'
  | 'lecture'
  | 'workshop'
  | 'kids'
  | 'sport'
  | 'cinema';

export type EventWhen = 'all' | 'today' | 'tomorrow' | 'weekend' | 'week';

/** Who took a licensed photo and under which licence — shown next to it. */
export interface ImageCredit {
  author: string;
  license: string;
  /** Page the photo was taken from (e.g. its Wikimedia Commons file page). */
  url: string;
}

/**
 * A real photograph inside an article, with the attribution its licence
 * requires. Illustrations never go here — the gallery exists precisely to
 * show the reader what a place actually looks like.
 */
export interface ArticleImage {
  src: string;
  /** What the photo shows. Doubles as the alt text, so it must be literal. */
  caption: string;
  credit: ImageCredit;
}

/**
 * A pin on an article's own map. These are places the piece is about that the
 * catalogue does not hold — everything outside Chișinău — so the coordinates
 * live with the article rather than in `chisinauPlaces`. They come from
 * OpenStreetMap, like every other coordinate on the site.
 */
export interface ArticleMapPoint {
  name: string;
  latitude: number;
  longitude: number;
  /** One line under the name: distance, direction, what it is. */
  note?: string;
  /**
   * The point's own page on this site, for a pin that is a catalogue place.
   * Pins outside the city have no page and link only to OpenStreetMap.
   */
  href?: string;
}

/** Fields of an Article that are worth translating. */
export interface ArticleTranslation {
  title?: string;
  /** Shorter headline for the browser tab and search results. */
  seoTitle?: string;
  excerpt?: string;
  body?: string[];
  /**
   * Search terms in this language. Readers of each locale type different
   * words, so Ukrainian keywords on the Russian page help nobody; without
   * this the uk list is reused as a fallback.
   */
  keywords?: string[];
  /** Caption under the cover photo. */
  imageCaption?: string;
  /**
   * Captions for `Article.gallery`, in the same order. Only the words are
   * translated: the photos and their attribution are the same everywhere.
   */
  gallery?: string[];
  /** Names and notes for `Article.mapPoints`, in the same order. */
  mapPoints?: { name?: string; note?: string }[];
}

export type ArticleI18n = Partial<Record<Exclude<Locale, 'uk'>, ArticleTranslation>>;

/**
 * An editorial guide piece — a few paragraphs of hand-written commentary that
 * links out to real catalogue entries, rather than another bare list of
 * places. `placeSlugs` must only reference places that exist in the
 * catalogue; the article text itself should stick to what is generally true
 * of the category rather than asserting specifics (amenities, hours) that
 * belong on the place record and may not be confirmed there.
 */
export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** Paragraphs, rendered one per `<p>`. */
  body: string[];
  /** The category this piece is about — drives its cover image and "see all" link. */
  category: PlaceCategoryId;
  /** Slugs of real places referenced in the article, shown at the end as cards. */
  placeSlugs: string[];
  /** Slug of a real CityEvent this piece is about, shown as a live event card. */
  eventSlug?: string;
  /**
   * A shorter headline for <title> and search results — the on-page `title`
   * can be longer and more descriptive without being truncated in the SERP.
   */
  seoTitle?: string;
  /** Search terms this piece answers, published as Schema.org `keywords`. */
  keywords?: string[];
  /**
   * A real, licensed cover photo, or a graphic drawn for this site. Without it
   * a themed illustration is shown.
   */
  image?: string;
  /**
   * Required attribution whenever `image` is someone else's photo. A graphic of
   * our own carries none and keeps the "illustrative" badge — it is not a photo
   * of the place.
   */
  imageCredit?: ImageCredit;
  /** What the photo shows, when that is not the subject itself. */
  imageCaption?: string;
  /** Real photographs shown under the text, each with its own attribution. */
  gallery?: ArticleImage[];
  /** Pins for a map placed inside the text. */
  mapPoints?: ArticleMapPoint[];
  /**
   * Put every place from `placeSlugs` on that map. For a piece that is a list
   * of addresses — every McDonald's in the city — the map is the whole point,
   * and the coordinates already live in the catalogue, so they are not
   * repeated here.
   */
  mapFromPlaces?: boolean;
  /**
   * How many paragraphs go above that map. Default 2 — far enough in that the
   * reader knows what the pins are, early enough to be useful.
   */
  mapAfterParagraph?: number;
  /**
   * An affiliate partner whose block belongs under this piece. Set it only
   * where the recommendation genuinely follows from the text — a car rental
   * under a day-trips guide, not under every article on the site.
   */
  partner?: PartnerId;
  /** ISO date, e.g. `2026-10-20`. */
  publishedAt: string;
  /** ISO date of the last rewrite, when the text is no longer the one first published. */
  updatedAt?: string;
  /** Russian and Romanian versions of the text fields. */
  i18n?: ArticleI18n;
}

/** One of the 8 quick user intents on the home page. */
export type ScenarioId =
  | 'work'
  | 'relax'
  | 'coffee'
  | 'eat'
  | 'walk'
  | 'date'
  | 'fun'
  | 'events';

/** Only filters that a confirmed field can answer. */
export interface FilterState {
  searchQuery: string;
  district: District | 'all';
  priceLevel: number | 'all';

  /** Amenity filters — each requires a confirmed `true` on the record. */
  hasWifi: boolean;
  hasTerrace: boolean;
  hasAirConditioning: boolean;
  wheelchair: boolean;
  freeOnly: boolean;
  openNowOnly: boolean;
  /** Places you can use at any hour: open 24/7, or with an all-night service. */
  aroundTheClock: boolean;

  /** Structural filters, driven by OpenStreetMap classification. */
  workVenue: 'all' | 'coworking' | 'cafe';
  quietType: 'all' | 'park' | 'cafe' | 'library' | 'nature';
  cafeType: 'all' | 'specialty' | 'bakery' | 'bistro';
  cuisine: string;
  walkType: string;
  activityType: string;
}
