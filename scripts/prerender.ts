/**
 * Static pre-rendering for the SPA.
 *
 * A client-rendered app ships `<div id="root"></div>` and nothing else, so a
 * crawler that does not execute JavaScript sees a blank page — no headings, no
 * place names, no addresses. Google renders JS eventually, but on a second,
 * slower pass; most other crawlers (Bing, Yandex, social previews, LLM
 * fetchers) never do.
 *
 * This script writes one real HTML file per indexable URL: correct <title>,
 * description, canonical, hreflang set, Open Graph and JSON-LD in the head, and
 * the page's actual content inside #root. React replaces that content when it
 * mounts, so what a crawler reads and what a visitor sees are the same page —
 * progressive enhancement, not cloaking.
 *
 * Only facts already present on a record are rendered. Nothing is inferred.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { INITIAL_EVENTS, INITIAL_PLACES } from '../src/data/chisinauPlaces';
import { partnerUrl } from '../src/data/partners';
import { INITIAL_ARTICLES } from '../src/data/articles';
import { getDictionary } from '../src/i18n';
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale } from '../src/i18n/types';
import { categoryCopy, districtLabel } from '../src/i18n/labels';
import { absoluteUrl, parsePath, withLocale } from '../src/router';
import { articleSlugsFor } from '../src/utils/fullArticles';
import { articleChunk, placeChunk } from './splitContent';
import { localizeArticles, localizeEvents, localizePlaces } from '../src/utils/localize';
import {
  articleJsonLd,
  articlesIndexJsonLd,
  breadcrumbJsonLd,
  contactsJsonLd,
  businessJsonLd,
  dateJsonLd,
  eventJsonLd,
  getArticleImage,
  itemListJsonLd,
  placeJsonLd,
  privacyPolicyJsonLd,
  socialImageUrl,
  websiteJsonLd,
} from '../src/utils/seo';
import { PLACE_DETAILS } from '../src/data/placeDetails';
import { formatOpeningHours } from '../src/utils/openingHours';
import { formatPriceRange } from '../src/utils/priceRange';
import { isPastEvent, occurrenceLabel, upcomingEvents } from '../src/utils/events';
import { buildCalendar, calendarEventPath, calendarFeedPath } from '../src/utils/calendar';
import { getEventImage, getPlaceImage } from '../src/utils/illustrations';
import { dateActivities, dateEvents, dateFood, dateWalks } from '../src/utils/datePlan';
import { relatedArticles as pickRelatedArticles, relatedEvents as pickRelatedEvents } from '../src/utils/related';
import { parseArticleBlock, parseInline } from '../src/utils/articleBlocks';
import type { Article, CategoryId, CityEvent, Place } from '../src/types';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');

const esc = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const inlineHtml = (text: string): string =>
  parseInline(text)
    .map((part) => (part.href ? `<a href="${esc(part.href)}">${esc(part.text)}</a>` : esc(part.text)))
    .join('');

/** One entry of an article body as HTML — same markers the page itself reads. */
const bodyBlockHtml = (raw: string, index: number): string => {
  const block = parseArticleBlock(raw, index);
  switch (block.type) {
    case 'h2':
      return `<h2 id="${block.id}">${esc(block.text)}</h2>`;
    case 'h3':
      return `<h3>${esc(block.text)}</h3>`;
    case 'ul':
      return `<ul>${block.items.map((item) => `<li>${inlineHtml(item)}</li>`).join('')}</ul>`;
    case 'ol':
      return `<ol>${block.items.map((item) => `<li>${inlineHtml(item)}</li>`).join('')}</ol>`;
    case 'table':
      return `<table><thead><tr>${block.head.map((cell) => `<th>${esc(cell)}</th>`).join('')}</tr></thead><tbody>${block.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${inlineHtml(cell)}</td>`).join('')}</tr>`)
        .join('')}</tbody></table>`;
    default:
      return `<p>${inlineHtml(block.text)}</p>`;
  }
};

/** `</script>` inside JSON would close the tag it lives in. */
const jsonLdScript = (data: unknown, id?: string): string =>
  `<script${id ? ` id="${id}"` : ''} type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

/**
 * Must match `SCHEMA_SCRIPT_ID`/`BREADCRUMB_SCRIPT_ID` in src/utils/seo.ts:
 * on client-side route changes `updateSEO` looks up these ids to replace the
 * page schema in place. Without them, SPA navigation finds no match and
 * appends duplicate scripts instead — leaving the previous page's schema
 * stale in the DOM alongside the new one.
 */
const SCHEMA_SCRIPT_ID = 'schema-structured-data';
const BREADCRUMB_SCRIPT_ID = 'schema-breadcrumb-data';

const CATEGORIES: CategoryId[] = [
  'remote_work',
  'quiet_places',
  'cafes',
  'food',
  'walks',
  'activities',
  'shopping_centers',
];

const placePath = (place: Place): string =>
  `/${place.category.replace('_', '-')}/${place.slug}`;

const eventPath = (event: CityEvent): string => `/events/${event.slug}`;

interface PageContent {
  path: string;
  title: string;
  description: string;
  /** Search terms, published as <meta name="keywords">. */
  keywords?: string[];
  heading: string;
  subtitle?: string;
  /** Rendered inside #root, below the heading. */
  body: string;
  jsonLd: unknown;
  /** Falls back to the site-wide default (set in index.html) when absent. */
  image?: string;
  /** Default is `index, follow` (the value already in the template). */
  noindex?: boolean;
}

/* ------------------------------------------------------------------ */
/* Content blocks                                                      */
/* ------------------------------------------------------------------ */

/**
 * One catalogue entry as a crawlable block: a linked name plus the facts the
 * record actually carries. Absent fields are omitted rather than filled in.
 */
function placeItem(place: Place, locale: Locale): string {
  const t = getDictionary(locale);
  const href = withLocale(placePath(place), locale);

  const facts = [
    place.subcategory,
    districtLabel(t, place.district),
    place.address,
    place.opening_hours ? formatOpeningHours(place.opening_hours, t.common) : null,
    place.all_night_service ? `${place.all_night_service} 24/7` : null,
  ].filter((value): value is string => Boolean(value));

  return `<li>
        <h3><a href="${esc(href)}">${esc(place.name)}</a></h3>
        <p>${esc(facts.join(' · '))}</p>
        <p>${esc(place.description)}</p>
      </li>`;
}

function placeList(places: Place[], locale: Locale): string {
  if (places.length === 0) return '';
  return `<ul>\n      ${places.map((place) => placeItem(place, locale)).join('\n      ')}\n    </ul>`;
}

function articleItem(article: Article, locale: Locale): string {
  const href = withLocale(`/articles/${article.slug}`, locale);
  return `<li>
        <h3><a href="${esc(href)}">${esc(article.title)}</a></h3>
        <p>${esc(article.excerpt)}</p>
      </li>`;
}

function articleList(articles: Article[], locale: Locale): string {
  if (articles.length === 0) return '';
  return `<ul>\n      ${articles.map((article) => articleItem(article, locale)).join('\n      ')}\n    </ul>`;
}

/** The detail page's own paragraphs, plus the real places it links out to. */
function articleDetail(article: Article, locale: Locale): string {
  const t = getDictionary(locale);

  const sourceEvent = article.eventSlug
    ? INITIAL_EVENTS.find((event) => event.slug === article.eventSlug)
    : undefined;
  const localizedEvent = sourceEvent ? localizeEvents([sourceEvent], locale)[0] : undefined;
  const eventBlock = localizedEvent
    ? `<ul>\n      ${eventItem(localizedEvent, locale)}\n    </ul>`
    : '';

  const related = INITIAL_PLACES.filter((place) => article.placeSlugs.includes(place.slug));
  const localizedRelated = localizePlaces(related, locale);

  // The map itself is a client-side Leaflet widget, so what gets prerendered
  // is the list beneath it: names, notes and links out to OpenStreetMap. That
  // is the part a crawler can read and a reader without JavaScript can use.
  const mapPoints = [
    ...(article.mapPoints ?? []),
    ...(article.mapFromPlaces
      ? localizedRelated.map((place) => ({
          name: place.name,
          latitude: place.latitude,
          longitude: place.longitude,
          note: place.address,
          href: withLocale(`/${place.category.replace('_', '-')}/${place.slug}`, locale),
        }))
      : []),
  ];
  const mapSplit =
    mapPoints.length > 0
      ? Math.min(Math.max(article.mapAfterParagraph ?? 2, 1), article.body.length)
      : article.body.length;
  const mapBlock = mapPoints.length
    ? `\n    <section>
      <h2>${esc(t.articles.mapTitle)}</h2>
      <ol>
        ${mapPoints
          .map(
            (point) =>
              `<li>${
                point.href
                  ? `<a href="${esc(point.href)}">${esc(point.name)}</a>`
                  : `<strong>${esc(point.name)}</strong>`
              }${point.note ? ` — ${esc(point.note)}` : ''} <a href="https://www.openstreetmap.org/?mlat=${point.latitude}&amp;mlon=${point.longitude}#map=15/${point.latitude}/${point.longitude}" rel="noopener">${esc(t.articles.openInOsm)}</a></li>`,
          )
          .join('\n        ')}
      </ol>
    </section>`
    : '';
  const paragraphs = [
    ...article.body.slice(0, mapSplit).map((paragraph, index) => bodyBlockHtml(paragraph, index)),
    ...(mapBlock ? [mapBlock] : []),
    ...article.body.slice(mapSplit).map((paragraph, index) => bodyBlockHtml(paragraph, mapSplit + index)),
  ].join('\n    ');

  const source = INITIAL_ARTICLES.find((item) => item.slug === article.slug);
  const more = source ? localizeArticles(pickRelatedArticles(INITIAL_ARTICLES, source), locale) : [];
  const moreBlock = more.length
    ? `\n    <h2>${esc(t.articles.readAlso)}</h2>\n    ${articleList(more, locale)}`
    : '';

  const galleryBlock = article.gallery?.length
    ? `\n    ${article.gallery
        .map(
          (image) => `<figure>
      <img src="${esc(image.src)}" alt="${esc(image.caption)}" loading="lazy" />
      <figcaption>${esc(image.caption)} — ${esc(t.common.photo)}: <a href="${esc(image.credit.url)}" rel="noopener">${esc(image.credit.author)} · ${esc(image.credit.license)}</a></figcaption>
    </figure>`,
        )
        .join('\n    ')}`
    : '';

  // The affiliate block is prerendered too, so the static HTML a crawler sees
  // matches the page a reader sees — and carries the same `sponsored` rel.
  const partnerHref = article.partner ? partnerUrl(article.partner, locale) : null;
  const partnerBlock =
    partnerHref && article.partner
      ? `\n    <aside>
      <h2>${esc(t.partners[article.partner].title)}</h2>
      <p>${esc(t.partners[article.partner].text)}</p>
      <p>${esc(t.partners.disclosure)}</p>
      <p><a href="${esc(partnerHref)}" rel="sponsored nofollow noopener">${esc(t.partners[article.partner].cta)}</a></p>
    </aside>`
      : '';

  return `${eventBlock}
    ${paragraphs}${galleryBlock}${partnerBlock}
    ${
      localizedRelated.length > 0
        ? `<h2>${esc(t.articles.relatedPlacesTitle)}</h2>\n    ${placeList(localizedRelated, locale)}`
        : ''
    }${moreBlock}`;
}

function eventItem(event: CityEvent, locale: Locale): string {
  const t = getDictionary(locale);
  const href = withLocale(eventPath(event), locale);
  const facts = [event.date, event.location_name, event.address, event.price].filter(Boolean);
  const tickets = event.ticket_url
    ? `\n        <p><a href="${esc(event.ticket_url)}" rel="noopener">${esc(t.events.tickets)}</a></p>`
    : '';
  return `<li>
        <h3><a href="${esc(href)}">${esc(event.title)}</a></h3>
        <p>${esc(facts.join(' · '))}</p>
        <p>${esc(event.description)}</p>${tickets}
      </li>`;
}

/** The event detail page's own facts, as a definition list. */
function eventDetail(event: CityEvent, locale: Locale): string {
  const t = getDictionary(locale);
  const rows: [string, string][] = [
    [t.admin.columns.date, `${occurrenceLabel(event, t)} · ${event.time}`],
    [t.admin.columns.place, `${event.location_name}, ${event.address}`],
    [t.admin.columns.price, event.price],
  ];
  const definitions = rows
    .map(([term, value]) => `      <dt>${esc(term)}</dt><dd>${esc(value)}</dd>`)
    .join('\n');

  const related = localizeArticles(
    INITIAL_ARTICLES.filter((article) => article.eventSlug === event.slug),
    locale,
  );
  const fullText = related.length
    ? `\n    <h2>${esc(t.events.aboutText)}</h2>\n    ${related
        .flatMap((article) => article.body)
        .map((paragraph) => `<p>${esc(paragraph)}</p>`)
        .join('\n    ')}`
    : '';
  const articlesBlock = related.length
    ? `\n    <h2>${esc(t.events.aboutEvent)}</h2>
    <ul>${related
      .map(
        (article) =>
          `<li><a href="${withLocale(`/articles/${article.slug}`, locale)}">${esc(article.title)}</a> — ${esc(article.excerpt)}</li>`,
      )
      .join('')}</ul>`
    : '';

  const tickets = event.ticket_url
    ? `\n    <p><a href="${esc(event.ticket_url)}" rel="noopener">${esc(t.events.tickets)}</a></p>`
    : '';

  const others = localizeEvents(
    pickRelatedEvents(INITIAL_EVENTS, INITIAL_EVENTS.find((item) => item.slug === event.slug)),
    locale,
  );
  const othersBlock = others.length
    ? `\n    <h2>${esc(t.events.otherEvents)}</h2>
    <ul>\n      ${others.map((other) => eventItem(other, locale)).join('\n      ')}\n    </ul>`
    : '';

  return `<p>${esc(event.description)}</p>
    <dl>
${definitions}
    </dl>${tickets}${fullText}${articlesBlock}${othersBlock}`;
}

/** The detail page's own facts, as a definition list. */
function placeDetail(place: Place, locale: Locale): string {
  const t = getDictionary(locale);
  const rows: [string, string][] = [];

  // Field labels are reused from the editor's dictionary: they are the same
  // nouns ("Address", "Opening hours") and are already translated everywhere.
  rows.push([t.filters.district, districtLabel(t, place.district)]);
  if (place.address) rows.push([t.admin.fields.address, place.address]);
  if (place.opening_hours) {
    const hours = formatOpeningHours(place.opening_hours, t.common);
    rows.push([
      t.admin.fields.openingHours,
      place.all_night_service ? `${hours} · ${place.all_night_service} 24/7` : hours,
    ]);
  }
  const priceRange = formatPriceRange(place, t);
  if (priceRange) rows.push([t.detail.priceRange, priceRange]);
  if (place.website) rows.push([t.detail.website, place.website]);
  if (place.source?.name) rows.push([t.detail.source, place.source.name]);

  const definitions = rows
    .map(([term, value]) => `      <dt>${esc(term)}</dt><dd>${esc(value)}</dd>`)
    .join('\n');

  const nearby = INITIAL_PLACES.filter(
    (item) => item.category === place.category && item.id !== place.id,
  ).slice(0, 6);

  const localizedNearby = localizePlaces(nearby, locale);
  const copy = categoryCopy(getDictionary(locale), place.category);

  const details = PLACE_DETAILS[place.slug]?.[locale];

  return `<p>${esc(place.description)}</p>${details ? `\n    <p>${esc(details)}</p>` : ''}
    <dl>
${definitions}
    </dl>
    ${
      localizedNearby.length > 0
        ? `<h2>${esc(copy?.h1 ?? '')}</h2>\n    ${placeList(localizedNearby, locale)}`
        : ''
    }`;
}

/* ------------------------------------------------------------------ */
/* Page definitions                                                    */
/* ------------------------------------------------------------------ */

function pagesForLocale(locale: Locale): PageContent[] {
  const t = getDictionary(locale);
  const places = localizePlaces(INITIAL_PLACES, locale);
  const events = localizeEvents(INITIAL_EVENTS, locale);
  // Newest first — matches the client-side homepage teaser (ArticlesSection).
  const articles = localizeArticles(INITIAL_ARTICLES, locale).sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const pages: PageContent[] = [];

  // Home — the whole catalogue is reachable from here in one hop.
  pages.push({
    path: '/',
    title: t.seo.homeTitle,
    description: t.seo.homeDescription,
    heading: t.hero.h1,
    subtitle: t.hero.subtitle,
    body: `<nav><ul>${CATEGORIES.map((id) => {
      const copy = categoryCopy(t, id)!;
      return `<li><a href="${esc(withLocale(`/${id.replace('_', '-')}`, locale))}">${esc(copy.h1)}</a></li>`;
    }).join('')}<li><a href="${esc(withLocale('/events', locale))}">${esc(
      categoryCopy(t, 'events')!.h1,
    )}</a></li><li><a href="${esc(withLocale('/map', locale))}">${esc(t.seo.mapTitle)}</a></li></ul></nav>
    ${
      articles.length > 0
        ? `<h2>${esc(t.articles.homeTitle)}</h2>\n    ${articleList(articles, locale)}`
        : ''
    }
    ${placeList(places, locale)}`,
    jsonLd: websiteJsonLd(locale),
  });

  // One page per category.
  CATEGORIES.forEach((id) => {
    const copy = categoryCopy(t, id)!;
    const path = `/${id.replace('_', '-')}`;
    const inCategory = places.filter(
      (place) => place.category === id || place.also_in?.includes(id as Place['category']),
    );
    const categoryArticles = articles.filter((article) => article.category === id);
    pages.push({
      path,
      title: copy.seoTitle,
      description: copy.seoDescription,
      heading: copy.h1,
      subtitle: copy.subtitle,
      body: [
        placeList(inCategory, locale),
        categoryArticles.length
          ? `<h2>${esc(t.articles.categoryTitle)}</h2>\n    ${articleList(categoryArticles, locale)}`
          : '',
      ]
        .filter(Boolean)
        .join('\n    '),
      jsonLd: itemListJsonLd(inCategory, absoluteUrl(withLocale(path, locale)), copy.h1, locale),
      image: inCategory[0] ? getPlaceImage(inCategory[0]) : undefined,
    });
  });

  const eventsCopy = categoryCopy(t, 'events')!;
  // Only events still ahead belong in the listing a crawler sees.
  const upcoming = upcomingEvents(events);
  pages.push({
    path: '/events',
    title: eventsCopy.seoTitle,
    description: eventsCopy.seoDescription,
    heading: eventsCopy.h1,
    subtitle: eventsCopy.subtitle,
    // An empty catalogue renders the same "nothing scheduled" line the app
    // shows. Inventing an afisha to fill the page is not an option.
    body:
      upcoming.length > 0
        ? `<ul>\n      ${upcoming.map((event) => eventItem(event, locale)).join('\n      ')}\n    </ul>`
        : `<p>${esc(t.events.emptyTitle)}. ${esc(t.events.emptyText)}</p>`,
    jsonLd: upcoming.map((event) =>
      eventJsonLd(event, absoluteUrl(withLocale('/events', locale)), locale),
    ),
    image: upcoming[0] ? getEventImage(upcoming[0]) : undefined,
  });

  pages.push({
    path: '/map',
    title: t.seo.mapTitle,
    description: t.seo.mapDescription,
    heading: t.seo.mapTitle,
    subtitle: t.seo.mapDescription,
    body: placeList(places, locale),
    jsonLd: itemListJsonLd(places, absoluteUrl(withLocale('/map', locale)), t.seo.mapTitle, locale),
    image: places[0] ? getPlaceImage(places[0]) : undefined,
  });

  pages.push({
    path: '/privacy',
    title: t.privacy.title,
    description: t.privacy.seoDescription,
    heading: t.privacy.title,
    subtitle: t.privacy.intro,
    body: `<p>${esc(t.privacy.updated(new Date().toISOString().slice(0, 10)))}</p>
    <h2>${esc(t.privacy.noDataTitle)}</h2>
    <p>${esc(t.privacy.noDataText)}</p>
    <h2>${esc(t.privacy.localStorageTitle)}</h2>
    <p>${esc(t.privacy.localStorageText)}</p>
    <h2>${esc(t.privacy.formTitle)}</h2>
    <p>${esc(t.privacy.formText)}</p>
    <h2>${esc(t.privacy.analyticsTitle)}</h2>
    <p>${esc(t.privacy.analyticsText)}</p>
    <h2>${esc(t.privacy.adsTitle)}</h2>
    <p>${esc(t.privacy.adsText)}</p>
    <h2>${esc(t.privacy.hostingTitle)}</h2>
    <p>${esc(t.privacy.hostingText)}</p>
    <h2>${esc(t.privacy.contactTitle)}</h2>
    <p>${esc(t.privacy.contactText)} myyarosfilm@gmail.com</p>`,
    jsonLd: privacyPolicyJsonLd(locale),
  });

  pages.push({
    path: '/contacts',
    title: t.contacts.title,
    description: t.contacts.seoDescription,
    heading: t.contacts.title,
    subtitle: t.contacts.intro,
    body: `<p>${esc(t.contacts.emailLabel)}: <a href="mailto:myyarosfilm@gmail.com">myyarosfilm@gmail.com</a></p>
    <h2>${esc(t.contacts.formTitle)}</h2>
    <p>${esc(t.contacts.formSubtitle)}</p>`,
    jsonLd: contactsJsonLd(locale),
  });

  pages.push({
    path: '/business',
    title: t.business.title,
    description: t.business.seoDescription,
    heading: t.business.title,
    subtitle: t.business.intro,
    body: `<h2>${esc(t.business.forVenuesTitle)}</h2>
    <ul>${t.business.forVenuesItems.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
    <h2>${esc(t.business.forOrganizersTitle)}</h2>
    <ul>${t.business.forOrganizersItems.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
    <h2>${esc(t.business.formatsTitle)}</h2>
    ${t.business.formats.map((format) => `<h3>${esc(format.name)}</h3><p>${esc(format.text)}</p>`).join('\n    ')}
    <p>${esc(t.business.formatsNote)}</p>
    <h2>${esc(t.business.honestTitle)}</h2>
    <p>${esc(t.business.honestText)}</p>
    <h2>${esc(t.business.ctaTitle)}</h2>
    <p>${esc(t.business.ctaText)} <a href="mailto:myyarosfilm@gmail.com">myyarosfilm@gmail.com</a></p>`,
    jsonLd: businessJsonLd(locale),
  });

  const dateSection = (title: string, hint: string, items: Place[]) =>
    items.length ? `<h2>${esc(title)}</h2>\n    <p>${esc(hint)}</p>\n    ${placeList(items, locale)}` : '';

  pages.push({
    path: '/date',
    title: t.date.title,
    description: t.date.seoDescription,
    heading: t.date.title,
    subtitle: t.date.intro,
    body: [
      dateSection(t.date.foodTitle, t.date.foodHint, dateFood(places)),
      dateEvents(events).length
        ? `<h2>${esc(t.date.eventsTitle)}</h2>\n    <p>${esc(t.date.eventsHint)}</p>\n    <ul>\n      ${dateEvents(events)
            .map((event) => eventItem(event, locale))
            .join('\n      ')}\n    </ul>`
        : '',
      dateSection(t.date.walksTitle, t.date.walksHint, dateWalks(places)),
      dateSection(t.date.activitiesTitle, t.date.activitiesHint, dateActivities(places)),
      `<p>${esc(t.date.selectionNote)}</p>`,
    ]
      .filter(Boolean)
      .join('\n    '),
    jsonLd: dateJsonLd(locale),
  });

  pages.push({
    path: '/articles',
    title: t.articles.indexTitle,
    description: t.articles.seoIndexDescription,
    heading: t.articles.indexTitle,
    subtitle: t.articles.indexSubtitle,
    body: articleList(articles, locale),
    jsonLd: articlesIndexJsonLd(articles, absoluteUrl(withLocale('/articles', locale)), locale),
  });

  // One page per article.
  articles.forEach((article) => {
    const path = `/articles/${article.slug}`;
    pages.push({
      path,
      title: article.seoTitle ?? article.title,
      keywords: article.keywords,
      description: article.excerpt,
      heading: article.title,
      subtitle: article.excerpt,
      body: articleDetail(article, locale),
      jsonLd: articleJsonLd(
        article,
        absoluteUrl(withLocale(path, locale)),
        locale,
        article.placeSlugs
          .map((slug) => places.find((place) => place.slug === slug))
          .filter((place): place is Place => Boolean(place)),
      ),
      image: getArticleImage(article),
    });
  });

  // One page per event. A past event stays reachable (so old links and
  // cross-references don't 404) but goes noindex — the sitemap already
  // leaves it out for the same reason (see generate-seo-files.ts).
  events.forEach((event) => {
    const path = eventPath(event);
    pages.push({
      path,
      title: event.title,
      description: event.description,
      heading: event.title,
      subtitle: event.description,
      body: eventDetail(event, locale),
      jsonLd: eventJsonLd(event, absoluteUrl(withLocale(path, locale)), locale),
      image: getEventImage(event),
      noindex: isPastEvent(event),
    });
  });

  // One page per place.
  places.forEach((place) => {
    const path = placePath(place);
    pages.push({
      path,
      title: place.seo_title ?? `${place.name} — ${place.subcategory}`,
      description: place.description.slice(0, 300),
      heading: place.name,
      subtitle: `${place.subcategory} · ${districtLabel(t, place.district)}`,
      body: placeDetail(place, locale),
      jsonLd: placeJsonLd(place, absoluteUrl(withLocale(path, locale)), locale),
      image: getPlaceImage(place),
    });
  });

  return pages;
}

/* ------------------------------------------------------------------ */
/* HTML assembly                                                       */
/* ------------------------------------------------------------------ */

const template = readFileSync(join(distDir, 'index.html'), 'utf8');

const assets = readdirSync(join(distDir, 'assets'));

/**
 * The page's own text is a separate file (see splitContent.ts). Naming it in
 * the HTML lets the browser fetch it together with the app, not after it.
 */
function textPreloads(path: string): string {
  const route = parsePath(path);
  const chunks =
    route.view === 'place'
      ? [placeChunk(route.slug)]
      : articleSlugsFor(route, INITIAL_ARTICLES).map(articleChunk);

  return chunks
    .map((chunk) => {
      // Vite's hash is 8 characters, so `article-a` cannot match `article-a-b`.
      const file = assets.find(
        (name) => name.startsWith(`${chunk}-`) && name.length === chunk.length + '-12345678.js'.length,
      );
      if (!file) throw new Error(`No text file for ${path}: ${chunk}`);
      return `    <link rel="modulepreload" crossorigin href="/assets/${file}">\n`;
    })
    .join('');
}

function render(page: PageContent, locale: Locale): string {
  const t = getDictionary(locale);
  const meta = LOCALE_META[locale];
  const siteName = t.common.siteName;
  const fullTitle = page.title.includes(siteName) ? page.title : `${page.title} | ${siteName}`;
  const canonical = absoluteUrl(withLocale(page.path, locale));

  const hreflang = [
    ...LOCALES.map(
      (other) =>
        `<link rel="alternate" hreflang="${LOCALE_META[other].htmlLang}" href="${esc(
          absoluteUrl(withLocale(page.path, other)),
        )}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${esc(
      absoluteUrl(withLocale(page.path, DEFAULT_LOCALE)),
    )}" />`,
  ].join('\n    ');

  let html = template.replace('</head>', () => `${textPreloads(page.path)}  </head>`);

  html = html.replace('<html lang="uk"', `<html lang="${meta.htmlLang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(fullTitle)}</title>`);
  html = html.replace(
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${esc(canonical)}" />`,
  );
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*"[^>]*>/g, '');
  html = html.replace('<link rel="canonical"', `${hreflang}\n    <link rel="canonical"`);

  const replaceMeta = (attr: string, key: string, value: string) => {
    const pattern = new RegExp(`<meta ${attr}="${key}"[^>]*>`);
    const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
    html = pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `  ${tag}\n</head>`);
  };

  replaceMeta('name', 'description', page.description);
  if (page.keywords?.length) replaceMeta('name', 'keywords', page.keywords.join(', '));
  replaceMeta('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow');
  replaceMeta('property', 'og:title', fullTitle);
  replaceMeta('property', 'og:description', page.description);
  replaceMeta('property', 'og:url', canonical);
  replaceMeta('property', 'og:locale', meta.ogLocale);
  replaceMeta('property', 'og:site_name', siteName);
  replaceMeta('name', 'twitter:title', fullTitle);
  replaceMeta('name', 'twitter:description', page.description);
  // Without its own image, a page keeps the site-wide default already in the
  // template rather than this tag being removed or left empty.
  if (page.image) {
    const social = socialImageUrl(page.image);
    replaceMeta('property', 'og:image', social);
    replaceMeta('name', 'twitter:image', social);
    replaceMeta('property', 'og:image:width', '1200');
    replaceMeta('property', 'og:image:height', '630');
  }

  // Replace the site-wide City block with this page's own structured data.
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `${jsonLdScript(page.jsonLd, SCHEMA_SCRIPT_ID)}\n    ${jsonLdScript(breadcrumbJsonLd(page.path, locale, page.heading), BREADCRUMB_SCRIPT_ID)}`,
  );

  // The classes of the real header (Navbar.tsx), so nothing jumps when React
  // replaces this. Shown and hidden by the .booting rules in index.html.
  const boot = `<div class="boot" aria-hidden="true">
    <div class="bg-white border-b border-zinc-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center h-[76px] sm:h-[84px] gap-2 sm:gap-3 font-['Manrope',sans-serif]">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-[11px] bg-zinc-900 text-[23px] sm:size-14 sm:rounded-[15px] sm:text-[33px] font-extrabold leading-none tracking-tight text-white">CH</span>
          <span class="block text-base font-extrabold leading-[1.1] tracking-tight text-zinc-900 sm:text-[30px]">${esc(siteName)}</span>
        </div>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="boot-block" style="height:300px;margin-top:24px"></div>
      <div class="boot-block" style="height:26px;width:70%;max-width:460px;margin-top:20px"></div>
      <div class="boot-block" style="height:16px;width:45%;max-width:300px;margin-top:12px"></div>
    </div>
  </div>`;

  const content = `${boot}<main class="static-page">
    <h1>${esc(page.heading)}</h1>
    ${page.subtitle ? `<p>${esc(page.subtitle)}</p>` : ''}
    ${page.body}
  </main>`;

  return html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
}

/* ------------------------------------------------------------------ */

let written = 0;

LOCALES.forEach((locale) => {
  pagesForLocale(locale).forEach((page) => {
    const urlPath = withLocale(page.path, locale);
    const html = render(page, locale);

    // Two files per URL, because a host may resolve an extensionless path
    // either way:
    //
    //   /ru        → ru.html          (sibling file — what canonical points at)
    //   /ru/       → ru/index.html    (directory index)
    //
    // Only the directory form was shipped first, and Netlify's catch-all SPA
    // rewrite claimed `/ru` before its directory lookup ran — so the exact URL
    // in every canonical tag and in the sitemap served the empty SPA shell.
    // A real file always wins over a redirect rule, so the sibling file is the
    // one that fixes it; the directory index keeps trailing-slash links working.
    const targets =
      urlPath === '/'
        ? [join(distDir, 'index.html')]
        : [join(distDir, `${urlPath}.html`), join(distDir, urlPath, 'index.html')];

    targets.forEach((target) => {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, html, 'utf8');
    });
    written += 1;
  });
});

// The afisha as calendar files: a feed per language and a file per event.
LOCALES.forEach((locale) => {
  const name = getDictionary(locale).calendar.feedName;
  const upcoming = localizeEvents(upcomingEvents(INITIAL_EVENTS), locale);
  const write = (path: string, events: CityEvent[]) => {
    const target = join(distDir, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, buildCalendar(events, name, locale), 'utf8');
  };
  write(calendarFeedPath(locale), upcoming);
  upcoming.forEach((event) => write(calendarEventPath(event.slug, locale), [event]));
});

// A real 404 for any path that isn't one of the pages above (see
// `public/_redirects`, which points unmatched requests here with HTTP 404 —
// without that, every bad URL served the home page with status 200, a
// textbook soft-404). The SPA still mounts: `parsePath` classifies whatever
// the visitor actually typed as `notfound` client-side and renders the same
// message, regardless of what generic URL this static file was built for.
const notFoundT = getDictionary(DEFAULT_LOCALE);
const notFoundPage: PageContent = {
  path: '/404',
  title: notFoundT.seo.notFoundTitle,
  description: notFoundT.seo.notFoundDescription,
  heading: notFoundT.seo.notFoundTitle,
  subtitle: notFoundT.seo.notFoundText,
  body: `<p><a href="/">${esc(notFoundT.seo.notFoundBackHome)}</a></p>`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: notFoundT.seo.notFoundTitle,
  },
  noindex: true,
};
writeFileSync(join(distDir, '404.html'), render(notFoundPage, DEFAULT_LOCALE), 'utf8');

console.log(`Prerendered ${written} pages → dist/ (+ 404.html)`);
