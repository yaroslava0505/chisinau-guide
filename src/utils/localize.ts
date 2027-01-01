import { INITIAL_EVENTS } from '../data/chisinauPlaces';
import type { Article, CityEvent, Place } from '../types';
import { DEFAULT_LOCALE, type Locale } from '../i18n/types';

/**
 * Returns the record with its text fields swapped for the active language.
 * Untranslated fields keep their Ukrainian value, so a partially translated
 * catalogue still reads correctly instead of showing blanks.
 *
 * The result is a shallow copy: every downstream component keeps working with
 * a plain `Place` / `CityEvent` and needs no locale awareness of its own.
 */
export function localizePlace(place: Place, locale: Locale): Place {
  if (locale === DEFAULT_LOCALE) return place;

  const translation = place.i18n?.[locale];
  if (!translation) return place;

  return {
    ...place,
    name: translation.name || place.name,
    description: translation.description || place.description,
    subcategory: translation.subcategory || place.subcategory,
    search_aliases: { name: place.name, text: `${place.subcategory} ${place.district}` },
    photo_caption: translation.photo_caption || place.photo_caption,
    seo_title: translation.seo_title || place.seo_title,
    // Keep both languages' tags so a search term from either one still matches.
    tags: [...(place.tags ?? []), ...(translation.tags ?? [])],
  };
}

export function localizeEvent(event: CityEvent, locale: Locale): CityEvent {
  if (locale === DEFAULT_LOCALE) return event;

  const translation = event.i18n?.[locale];
  if (!translation) return event;

  return {
    ...event,
    title: translation.title || event.title,
    description: translation.description || event.description,
    category: translation.category || event.category,
    price: translation.price || event.price,
    date: translation.date || event.date,
    time: translation.time || event.time,
    location_name: translation.location_name || event.location_name,
    address: translation.address || event.address,
    tags: translation.tags ?? event.tags,
    image_caption: translation.image_caption || event.image_caption,
    image: translation.image || event.image,
  };
}

export function localizeArticle(article: Article, locale: Locale): Article {
  if (locale === DEFAULT_LOCALE) return article;

  const translation = article.i18n?.[locale];
  if (!translation) return article;

  return {
    ...article,
    title: translation.title || article.title,
    seoTitle: translation.seoTitle || translation.title || article.seoTitle,
    excerpt: translation.excerpt || article.excerpt,
    body: translation.body && translation.body.length > 0 ? translation.body : article.body,
    // No Ukrainian fallback: search terms in the wrong language help nobody.
    keywords: translation.keywords,
    imageCaption: translation.imageCaption || article.imageCaption,
    gallery: article.gallery?.map((image, index) => ({
      ...image,
      caption: translation.gallery?.[index] || image.caption,
    })),
    mapPoints: article.mapPoints?.map((point, index) => ({
      ...point,
      name: translation.mapPoints?.[index]?.name || point.name,
      note: translation.mapPoints?.[index]?.note || point.note,
    })),
  };
}

export const localizePlaces = (places: Place[], locale: Locale): Place[] =>
  locale === DEFAULT_LOCALE ? places : places.map((place) => localizePlace(place, locale));

export const localizeEvents = (events: CityEvent[], locale: Locale): CityEvent[] =>
  locale === DEFAULT_LOCALE ? events : events.map((event) => localizeEvent(event, locale));

/**
 * A piece about an event with no cover of its own borrows the event's picture,
 * credit and caption, so the article never shows a generic stock photo while
 * the event page shows the real performer.
 */
function withEventCover(article: Article, locale: Locale): Article {
  if (article.image || !article.eventSlug) return article;
  const source = INITIAL_EVENTS.find((event) => event.slug === article.eventSlug);
  if (!source?.image.startsWith('/')) return article;

  const event = localizeEvent(source, locale);
  return {
    ...article,
    image: event.image,
    imageCredit: event.image_credit,
    imageCaption: event.image_caption,
  };
}

export const localizeArticles = (articles: Article[], locale: Locale): Article[] =>
  articles.map((article) => withEventCover(localizeArticle(article, locale), locale));
