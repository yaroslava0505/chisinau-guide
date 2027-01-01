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
