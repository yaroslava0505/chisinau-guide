/**
 * Public holidays in Moldova (Labour Code, art. 111, plus the city's own day on
 * 14 October). The dates for 2027 were checked against
 * https://qppstudio.net/publicholidays2027/moldova.htm.
 *
 * On these days a venue's usual schedule says little: some close, some open
 * late. The interface therefore stops claiming "open" from the schedule alone.
 */
export type HolidayId =
  | 'newYear'
  | 'orthodoxChristmas'
  | 'womensDay'
  | 'easter'
  | 'memorialEaster'
  | 'labourDay'
  | 'victoryDay'
  | 'childrensDay'
  | 'independenceDay'
  | 'languageDay'
  | 'cityDay'
  | 'christmas';

const FIXED: Record<string, HolidayId> = {
  '01-01': 'newYear',
  '01-07': 'orthodoxChristmas',
  '01-08': 'orthodoxChristmas',
  '03-08': 'womensDay',
  '05-01': 'labourDay',
  '05-09': 'victoryDay',
  '06-01': 'childrensDay',
  '08-27': 'independenceDay',
  '08-31': 'languageDay',
  '10-14': 'cityDay',
  '12-25': 'christmas',
};

/** Orthodox Easter Sunday in the Gregorian calendar (Meeus; valid 1900–2099). */
export function orthodoxEaster(year: number): Date {
  const d = (19 * (year % 19) + 15) % 30;
  const e = (2 * (year % 4) + 4 * (year % 7) - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const day = ((d + e + 114) % 31) + 1;
  return new Date(year, month - 1, day + 13);
}

export function publicHoliday(date: Date): HolidayId | null {
  const key = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  if (FIXED[key]) return FIXED[key];

  const easter = orthodoxEaster(date.getFullYear());
  const isEasterPlus = (days: number) => {
    const day = new Date(easter.getFullYear(), easter.getMonth(), easter.getDate() + days);
    return day.getMonth() === date.getMonth() && day.getDate() === date.getDate();
  };
  if (isEasterPlus(0) || isEasterPlus(1)) return 'easter';
  // Paștele Blajinilor, the Monday of the following week.
  if (isEasterPlus(8)) return 'memorialEaster';
  return null;
}
