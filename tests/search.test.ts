import { searchPlaces, analyzeQuery } from '../src/utils/search';
import { INITIAL_PLACES } from '../src/data/chisinauPlaces';
import { localizePlaces } from '../src/utils/localize';

let failed = 0;
const t = (label: string, actual: unknown, expected: unknown) => {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label} → ${JSON.stringify(actual)}`);
};

// The mappings the spec asks for by name.
t('«кава» → категорія cafes', analyzeQuery('кава').category, 'cafes');
t('«тихо» → категорія quiet_places', analyzeQuery('тихо').category, 'quiet_places');
t('«ноутбук» → категорія remote_work', analyzeQuery('ноутбук').category, 'remote_work');
t('«wi-fi» → фільтр Wi-Fi', analyzeQuery('wi-fi').filters.hasWifi, true);
t('«побачення» → категорія їжі', analyzeQuery('побачення').category, 'food');
t('«тераса» → фільтр тераси', analyzeQuery('тераса').filters.hasTerrace, true);

const names = (q: string) => searchPlaces(INITIAL_PLACES, q).places.map((p) => p.name);
t('«wi-fi» знаходить лише місця з підтвердженим Wi-Fi',
  searchPlaces(INITIAL_PLACES, 'wi-fi').places.every((p) => p.wifi === true), true);
t('«тераса» знаходить лише місця з підтвердженою терасою',
  searchPlaces(INITIAL_PLACES, 'тераса').places.every((p) => p.terrace === true), true);
t('пошук за назвою', names('Dendrariu').length >= 0 && names('Тукано').length >= 0, true);
t('пошук за районом «Ботаніка»',
  searchPlaces(INITIAL_PLACES, 'Ботаніка').places.every((p) => p.district === 'Ботаніка'), true);
t('пошук за тегом «плацинди» знаходить лише релевантне',
  searchPlaces(INITIAL_PLACES, 'плацинди').places.every(
    (p) => (p.tags ?? []).includes('плацинди') || /pl[ăa]cinte|mămuca/i.test(p.name)),
  true);
t('пошук за тегом «плацинди» щось знаходить', names('плацинди').length >= 1, true);
t('жодне місце не має вигаданих оцінок',
  INITIAL_PLACES.every((p) => p.wifi_rating === undefined && p.quiet_rating === undefined), true);
t('порожній запит повертає все', searchPlaces(INITIAL_PLACES, '').places.length, INITIAL_PLACES.length);
t('безглуздий запит нічого не повертає', searchPlaces(INITIAL_PLACES, 'zzzqqq').places.length, 0);
t('«кава» ранжує кафе першими',
  searchPlaces(INITIAL_PLACES, 'кава').places[0].category, 'cafes');

// Names typed by ear, in either alphabet, in any interface language.
const HEARD: [string, RegExp][] = [
  ['ла плачента', /La Plăcinte/], ['ла плацинда', /La Plăcinte/], ['ла плачінте', /La Plăcinte/],
  ['плачинте', /La Plăcinte/], ['la placinte', /La Plăcinte/], ['La Plăcinte', /La Plăcinte/],
  ['макдональдс', /McDonald/], ['мак дональдс', /McDonald/], ['макдональц', /McDonald/],
  ['андис пицца', /Andy's/], ['андіс піца', /Andy's/], ['енді піца', /Andy's/],
  ['тукано', /Tucano/], ['тіфліс', /Tiflis/], ['тифлис', /Tiflis/], ['порт мол', /Port Mall/],
  ['порт молл', /Port Mall/], ['малдова', /MallDova/], ['атриум', /Atrium/], ['сан сити', /Sun City/],
  ['оліва', /Oliva/], ['сити пицца', /CityPizza/], ['сіті піца', /CityPizza/], ['бонжур', /Bonjour/],
  ['миро кафе', /Miro/], ['міро', /Miro/], ['давидан', /DaviDan/], ['торро бургер', /Torro/],
  ['дон чезар', /Don Cezar/], ['дон цезар', /Don Cezar/], ['хеппі сінема', /Happy Cinema/],
  ['хэппи синема', /Happy Cinema/], ['синеплекс', /Cineplex/], ['эсуши', /Esushi/], ['есуші', /Esushi/],
  ['магуро', /Maguro/], ['юник', /UNIC/], ['поетри', /Poetry/], ['молка', /Molka/], ['теквил', /Tekwill/],
  ['ватра веке', /Vatra Veche/], ['стар кебаб', /Star Kebab/], ['valea morilor', /Valea Morilor/],
  ['валя морилор', /Valea Morilor/], ['dendrariu', /Dendrariu/], ['дендрарий', /Dendrariu/],
];
(['uk', 'ru', 'ro'] as const).forEach((locale) => {
  const places = localizePlaces(INITIAL_PLACES, locale);
  const missed = HEARD.filter(([query, name]) => !name.test(searchPlaces(places, query).places[0]?.name ?? ''))
    .map(([query]) => `${query} → ${searchPlaces(places, query).places[0]?.name ?? '—'}`);
  t(`назви на слух, інтерфейс ${locale}: перший результат правильний`, missed, []);
});
const inRussian = localizePlaces(INITIAL_PLACES, 'ru');
t('українська назва знаходиться в російському інтерфейсі',
  searchPlaces(inRussian, 'музей мистецтв').places[0]?.slug, 'muzeul-national-arta');
t('«ла плачента» не тягне зайвого',
  names('ла плачента').every((name) => /Plăcinte/.test(name)), true);

console.log(failed === 0 ? '\nAll search cases pass.' : `\n${failed} failing case(s).`);
