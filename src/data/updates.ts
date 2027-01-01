import type { Locale } from '../i18n/types';

/**
 * "Оновлено в січні": what actually changed in the guide, newest first.
 *
 * Only changes a reader would act on — new prices, new hours, a new route —
 * each linking to the page where it can be read. Not a changelog of the code.
 * The weekly task adds a line here when it changes something worth knowing.
 */
export interface GuideUpdate {
  /** `YYYY-MM-DD`, the day the page was changed. */
  date: string;
  /** Locale-less path of the page that changed. */
  path: string;
  text: Record<Locale, string>;
}

export const GUIDE_UPDATES: GuideUpdate[] = [
  {
    date: '2027-01-01',
    path: '/food',
    text: {
      uk: 'У картках кафе й ресторанів додалися телефони, Instagram і ціни — із сайтів закладів та OpenStreetMap',
      ru: 'В карточках кафе и ресторанов появились телефоны, Instagram и цены — с сайтов заведений и OpenStreetMap',
      ro: 'Fișele localurilor au primit telefoane, Instagram și prețuri — de pe site-urile lor și din OpenStreetMap',
    },
  },
  {
    date: '2027-01-01',
    path: '/food/salat-kiev',
    text: {
      uk: 'Новий заклад: Salat на Ришканівці, з дитячою кімнатою й тихою зоною — ми там були',
      ru: 'Новое заведение: Salat на Рышкановке, с детской комнатой и тихой зоной — мы там были',
      ro: 'Local nou: Salat din Rîșcani, cu cameră de joacă și zonă liniștită — am fost acolo',
    },
  },
  {
    date: '2027-01-01',
    path: '/articles/sarbatori-7-8-ianuarie-2027-chisinau',
    text: {
      uk: 'Свята 7–8 січня: що зачинено, що відкрито і чого ще не оголосили',
      ru: 'Праздники 7–8 января: что закрыто, что открыто и чего ещё не объявили',
      ro: 'Sărbătorile de 7–8 ianuarie: ce e închis, ce e deschis și ce nu s-a anunțat încă',
    },
  },
  {
    date: '2027-01-01',
    path: '/articles/walking-routes-chisinau',
    text: {
      uk: 'Маршрут центром: 3 години, цілий день, дощ і з дітьми — з картою',
      ru: 'Маршрут по центру: 3 часа, целый день, дождь и с детьми — с картой',
      ro: 'Traseu prin centru: 3 ore, o zi, pe ploaie și cu copii — cu hartă',
    },
  },
  {
    date: '2027-01-01',
    path: '/articles/mozaicuri-sovietice-chisinau',
    text: {
      uk: 'Новий маршрут: вісім радянських мозаїк за одну прогулянку',
      ru: 'Новый маршрут: восемь советских мозаик за одну прогулку',
      ro: 'Traseu nou: opt mozaicuri sovietice într-o singură plimbare',
    },
  },
  {
    date: '2027-01-01',
    path: '/articles/monasteries-near-chisinau',
    text: {
      uk: 'Монастирі біля Кишинева: відстані й готові маршрути на день',
      ru: 'Монастыри возле Кишинёва: расстояния и готовые маршруты на день',
      ro: 'Mănăstiri lângă Chișinău: distanțe și trasee gata făcute pentru o zi',
    },
  },
  {
    date: '2027-01-01',
    path: '/activities/gradina-zoologica-chisinau',
    text: {
      uk: 'Зоопарк: нові ціни з 1 січня, зимовий графік і точна адреса входу',
      ru: 'Зоопарк: новые цены с 1 января, зимний график и точный адрес входа',
      ro: 'Grădina Zoologică: prețuri noi de la 1 ianuarie, programul de iarnă și adresa exactă a intrării',
    },
  },
  {
    date: '2027-01-01',
    path: '/quiet-places',
    text: {
      uk: 'Бібліотеки: додали години вихідних для чотирьох читальних залів',
      ru: 'Библиотеки: добавили часы выходных для четырёх читальных залов',
      ro: 'Biblioteci: am adăugat programul de weekend pentru patru săli de lectură',
    },
  },
  {
    date: '2027-01-01',
    path: '/remote-work',
    text: {
      uk: 'Робота з ноутбуком: у картках видно, що відомо про розетки й шум, а що ще не перевіряли',
      ru: 'Работа с ноутбуком: в карточках видно, что известно о розетках и шуме, а что ещё не проверяли',
      ro: 'Lucru cu laptopul: fișele arată ce se știe despre prize și zgomot și ce nu am verificat încă',
    },
  },
];

const DAY = 24 * 60 * 60 * 1000;

/** Recent enough to be news: a block boasting of changes from last spring says the opposite. */
export function recentUpdates(now: Date, limit = 5, maxAgeDays = 45): GuideUpdate[] {
  return GUIDE_UPDATES.filter(({ date }) => {
    const age = now.getTime() - new Date(`${date}T00:00:00`).getTime();
    return age >= 0 && age <= maxAgeDays * DAY;
  })
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}
