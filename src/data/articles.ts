import type { Article } from '../types';

/**
 * Editorial guide pieces. Each one links out to real catalogue entries via
 * `placeSlugs` — the prose itself stays general (what the category is like,
 * how to choose) rather than asserting specifics about any one place, since
 * those specifics belong on the place record and may not be confirmed there.
 */
export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'article-1',
    slug: 'best-cafes-chisinau',
    title: 'Де випити каву в Кишиневі: кавʼярні для неспішної розмови',
    excerpt:
      'Спешелті, мус-десерти чи просто тиха кава зранку — короткий гід по кавʼярнях Кишинева, які варто знати.',
    body: [
      'Кишинів давно переріс стандартну розчинну каву в барі на розі. За останні кілька років у місті з’явилося достатньо спешелті-кавʼярень, щоб обирати не лише напій, а й атмосферу — від камерного закутка на кілька столиків до просторого залу, де можна засидітися на годину.',
      'Якщо для вас кава — це насамперед напій, а не привід побути за ноутбуком, шукайте місця з акцентом на фільтр-каву та альтернативні методи заварювання: V60, аеропрес, кемекс. Там зазвичай уважніше ставляться до зерна і готові розповісти, звідки воно.',
      'Для зустрічі чи неспішної розмови краще підійдуть кавʼярні з окремим затишним залом — десертні заклади з авторською випічкою або невеликі кавʼярні в історичному центрі, де мало людей і немає поспіху.',
      'Нижче — кілька перевірених варіантів із каталогу. Повний список із адресами, графіком роботи та фільтрами за районом — на сторінці категорії «Кафе».',
    ],
    category: 'cafes',
    placeSlugs: [
      'coffee-molka-chisinau',
      'kive-cafe-columna',
      'poetry-coffeeshop-julius-meinl',
      'tucano-coffee-kenya',
    ],
    image: '/images/articles/tucano-cafe-interior.jpg',
    imageCredit: {
      author: 'Adam Jones',
      license: 'CC BY-SA 2.0',
      url: 'https://commons.wikimedia.org/wiki/File:Interior_of_Tucano_Cafe_-_Chisinau_-_Moldova_(36892533705).jpg',
    },
    imageCaption: 'Tucano Cafe в Кишиневі, 2017 рік',
    publishedAt: '2026-10-22',
    i18n: {
      ru: {
        imageCaption: 'Tucano Cafe в Кишинёве, 2017 год',
        title: 'Где выпить кофе в Кишинёве: кофейни для неспешного разговора',
        excerpt:
          'Спешелти, мусс-десерты или просто тихий кофе с утра — короткий гид по кофейням Кишинёва, которые стоит знать.',
        body: [
          'Кишинёв давно перерос стандартный растворимый кофе в баре на углу. За последние несколько лет в городе появилось достаточно спешелти-кофеен, чтобы выбирать не только напиток, но и атмосферу — от камерного уголка на несколько столиков до просторного зала, где можно задержаться на час.',
          'Если для вас кофе — это прежде всего напиток, а не повод посидеть с ноутбуком, ищите места с акцентом на фильтр-кофе и альтернативные методы заваривания: V60, аэропресс, кемекс. Там обычно внимательнее относятся к зерну и готовы рассказать, откуда оно.',
          'Для встречи или неспешного разговора лучше подойдут кофейни с отдельным уютным залом — десертные заведения с авторской выпечкой или небольшие кофейни в историческом центре, где мало людей и нет спешки.',
          'Ниже — несколько проверенных вариантов из каталога. Полный список с адресами, графиком работы и фильтрами по району — на странице категории «Кафе».',
        ],
      },
      ro: {
        imageCaption: 'Tucano Cafe din Chișinău, anul 2017',
        title: 'Unde bei o cafea bună în Chișinău',
        excerpt:
          'Specialty, deserturi mousse sau pur și simplu o cafea liniștită dimineața — un ghid scurt al cafenelelor din Chișinău pe care merită să le cunoști.',
        body: [
          'Chișinăul a depășit de mult cafeaua solubilă de la barul din colț. În ultimii ani au apărut suficiente cafenele specialty încât să poți alege nu doar băutura, ci și atmosfera — de la un colțișor intim cu câteva mese până la o sală spațioasă unde poți rămâne o oră întreagă.',
          'Dacă pentru tine cafeaua e în primul rând o băutură, nu un pretext să stai cu laptopul, caută locuri axate pe filtru și metode alternative de preparare: V60, aeropress, chemex. Acolo, de regulă, se acordă mai multă atenție boabelor și știu să-ți spună de unde vin.',
          'Pentru o întâlnire sau o conversație fără grabă sunt mai potrivite cafenelele cu o sală proprie, liniștită — locuri cu deserturi de casă sau cafenele mici din centrul istoric, cu puțini oameni și fără agitație.',
          'Mai jos găsești câteva variante verificate din catalog. Lista completă, cu adrese, program și filtre pe sector — pe pagina categoriei „Cafenele”.',
        ],
      },
    },
  },
  {
    id: 'article-2',
    slug: 'remote-work-chisinau',
    title: 'Де попрацювати з ноутбуком у Кишиневі',
    excerpt:
      'Коворкінги з окремими місцями і кавʼярні, де не поженуть через дві години з ноутбуком, — підбірка для фрилансерів і віддаленої роботи.',
    body: [
      'Працювати з ноутбуком у Кишиневі можна по-різному: орендувати місце в коворкінгу на день чи на місяць, або просто знайти кавʼярню, де вас не поженуть, щойно спорожніє чашка.',
      'Коворкінги — надійніший варіант для довгого робочого дня: стабільний Wi-Fi, розетки на кожному столі, переговорні кімнати для дзвінків. У Кишиневі їх кілька — від великих ІТ-хабів біля університетів до невеликих просторів на кілька столів.',
      'Якщо формат коворкінгу не потрібен, шукайте кавʼярні, які самі себе позиціонують як місце для роботи — зазвичай це видно з того, що вони відкриваються рано і не обмежують, скільки часу можна провести за одним столиком.',
      'Нижче — кілька перевірених адрес. Повний список із фільтром за типом (коворкінг чи кавʼярня) — у категорії «Віддалена робота».',
    ],
    category: 'remote_work',
    placeSlugs: [
      'tekwill-studentilor',
      'ihub-31-august',
      'naringi-banulescu-bodoni',
      'totem-coworking-decebal',
    ],
    image: '/images/articles/ilustratie-birou.jpg',
    publishedAt: '2026-10-22',
    i18n: {
      ru: {
        title: 'Где поработать с ноутбуком в Кишинёве',
        excerpt:
          'Коворкинги с отдельными местами и кофейни, где не попросят на выход через два часа с ноутбуком, — подборка для фрилансеров и удалённой работы.',
        body: [
          'Работать с ноутбуком в Кишинёве можно по-разному: снять место в коворкинге на день или на месяц, или просто найти кофейню, где вас не поторопят, как только опустеет чашка.',
          'Коворкинги — более надёжный вариант для долгого рабочего дня: стабильный Wi-Fi, розетки на каждом столе, переговорные для звонков. В Кишинёве их несколько — от крупных IT-хабов рядом с университетами до небольших пространств на пару столов.',
          'Если формат коворкинга не нужен, ищите кофейни, которые сами позиционируют себя как место для работы — обычно это видно по тому, что они открываются рано и не ограничивают, сколько времени можно провести за одним столиком.',
          'Ниже — несколько проверенных адресов. Полный список с фильтром по типу (коворкинг или кофейня) — в категории «Удалённая работа».',
        ],
      },
      ro: {
        title: 'Unde poți lucra cu laptopul în Chișinău',
        excerpt:
          'Spații de coworking cu locuri proprii și cafenele unde nu te grăbește nimeni după două ore cu laptopul — o selecție pentru freelanceri și muncă la distanță.',
        body: [
          'Poți lucra cu laptopul în Chișinău în mai multe feluri: închiriezi un loc într-un spațiu de coworking pentru o zi sau o lună, sau pur și simplu găsești o cafenea unde nu te grăbește nimeni imediat ce ți se golește ceașca.',
          'Spațiile de coworking sunt o variantă mai sigură pentru o zi de lucru lungă: Wi-Fi stabil, prize la fiecare masă, săli pentru apeluri. În Chișinău sunt câteva — de la hub-uri IT mari, lângă universități, până la spații mici, cu câteva mese.',
          'Dacă nu ai nevoie de formatul de coworking, caută cafenele care se poziționează ele însele ca loc de lucru — de obicei se vede din faptul că se deschid devreme și nu limitează cât timp poți sta la o masă.',
          'Mai jos — câteva adrese verificate. Lista completă, cu filtru după tip (coworking sau cafenea) — în categoria „Muncă la distanță”.',
        ],
      },
    },
  },
  {
    id: 'article-3',
    slug: 'walking-routes-chisinau',
    title: 'Найкращі маршрути для прогулянок Кишиневом',
    excerpt:
      'Від набережної Валя Морілор до вуличних музикантів на Євгена Доги — куди піти пішки, якщо хочеться просто побути в місті.',
    body: [
      'Кишинів — зелене місто: великих парків тут більше, ніж здається на перший погляд, а в центрі можна скласти цілий маршрут, не виходячи за межі кількох кварталів.',
      'Для довгої прогулянки чи пробіжки найкраще підходять великі парки з власною інфраструктурою — доріжками, набережною, лавками в тіні. Для короткої вечірньої прогулянки — пішохідні вулиці й сквери в центрі, де завжди людно і є де присісти.',
      'Якщо хочеться поєднати прогулянку з кавою чи вечерею, варто обирати маршрути через центр — там прогулянкові вулиці межують із кавʼярнями та ресторанами просто по дорозі.',
      'Нижче — кілька місць, з яких можна почати. Повний список маршрутів, парків і скверів — у категорії «Прогулянки».',
    ],
    category: 'walks',
    placeSlugs: [
      'parcul-valea-morilor-chisinau',
      'gradina-publica-stefan-cel-mare',
      'valea-trandafirilor-chisinau',
      'strada-eugen-doga-chisinau',
    ],
    image: '/images/articles/strada-eugen-doga-sculpturi.jpg',
    imageCredit: {
      author: 'Gikü',
      license: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Eugen_Doga_street_-_sculptural_composition_-_02.jpg',
    },
    imageCaption: 'Скульптури на пішохідній вулиці Євгена Доги',
    publishedAt: '2026-10-22',
    i18n: {
      ru: {
        imageCaption: 'Скульптуры на пешеходной улице Евгения Доги',
        title: 'Лучшие маршруты для прогулок по Кишинёву',
        excerpt:
          'От набережной Вале Морилор до уличных музыкантов на Еуджен Дога — куда пойти пешком, если хочется просто побыть в городе.',
        body: [
          'Кишинёв — зелёный город: больших парков здесь больше, чем кажется на первый взгляд, а в центре можно составить целый маршрут, не выходя за пределы нескольких кварталов.',
          'Для долгой прогулки или пробежки лучше всего подходят крупные парки с собственной инфраструктурой — дорожками, набережной, скамейками в тени. Для короткой вечерней прогулки — пешеходные улицы и скверы в центре, где всегда людно и есть где присесть.',
          'Если хочется совместить прогулку с кофе или ужином, стоит выбирать маршруты через центр — там прогулочные улицы соседствуют с кофейнями и ресторанами прямо по пути.',
          'Ниже — несколько мест, с которых можно начать. Полный список маршрутов, парков и скверов — в категории «Прогулки».',
        ],
      },
      ro: {
        imageCaption: 'Sculpturi pe strada pietonală Eugen Doga',
        title: 'Cele mai bune trasee de plimbare prin Chișinău',
        excerpt:
          'De la faleza Valea Morilor până la muzicanții stradali de pe strada Eugen Doga — unde mergi pe jos când vrei doar să fii prin oraș.',
        body: [
          'Chișinăul e un oraș verde: are mai multe parcuri mari decât pare la prima vedere, iar în centru poți face un traseu întreg fără să ieși din câteva cartiere.',
          'Pentru o plimbare lungă sau alergare, cele mai potrivite sunt parcurile mari, cu infrastructură proprie — alei, faleză, bănci la umbră. Pentru o plimbare scurtă de seară — străzile pietonale și scuarurile din centru, unde e mereu lume și ai unde să te așezi.',
          'Dacă vrei să combini plimbarea cu o cafea sau o cină, alege trasee prin centru — acolo străzile pietonale se învecinează cu cafenele și restaurante chiar pe drum.',
          'Mai jos — câteva locuri de unde poți începe. Lista completă de trasee, parcuri și scuaruri — în categoria „Plimbări”.',
        ],
      },
    },
  },
  {
    id: 'article-4',
    slug: 'shopping-centers-chisinau',
    title: 'Торгові центри Кишинева: куди йти за покупками й не тільки',
    excerpt:
      'Великий мол на пів дня, універмаг у центрі чи сусідній ТЦ із кінотеатром — як обрати торговий центр у Кишиневі під свою задачу.',
    body: [
      'Торговий центр у Кишиневі — це рідко лише магазини. Майже в кожному великому ТЦ під одним дахом є продуктовий супермаркет, фудкорт, зона розваг для дітей, іноді кінотеатр — тому сюди їдуть не тільки за покупками, а й щоб перечекати дощ, пообідати або зайняти дітей на пару годин.',
      'Якщо потрібен один заїзд «за всім одразу», орієнтуйтеся на великі моли на околицях і вздовж основних магістралей: там більше площі, безкоштовний паркінг і повний набір якірних орендарів. Якщо ж ви в центрі й маєте пів години між справами, зручніші невеликі центри та історичні універмаги на бульварі Штефан чел Маре — туди можна зайти пішки й не загубитися в коридорах.',
      'З дітьми варто дивитися не на кількість магазинів, а на те, чи є в центрі ігрова зона й кінотеатр: у таких ТЦ прогулянка легко перетворюється на повноцінний сімейний вихід, а на фудкорті завжди знайдеться щось просте. У будні після обіду людей значно менше, ніж у вихідні ввечері — якщо не любите черги, це найкращий час.',
      'Нижче — кілька центрів із каталогу. Повний список із адресами, графіком роботи та фільтрами за районом — у категорії «Торгові центри».',
    ],
    category: 'shopping_centers',
    placeSlugs: [
      'malldova-shopping-center',
      'port-mall-chisinau',
      'atrium-albisoara-chisinau',
      'unic-stefan-cel-mare-chisinau',
      'sun-city-pushkin-chisinau',
    ],
    image: '/images/articles/ilustratie-centru-comercial.jpg',
    publishedAt: '2026-10-26',
    i18n: {
      ru: {
        title: 'Торговые центры Кишинёва: куда идти за покупками и не только',
        excerpt:
          'Большой молл на полдня, универмаг в центре или соседний ТЦ с кинотеатром — как выбрать торговый центр в Кишинёве под свою задачу.',
        body: [
          'Торговый центр в Кишинёве — это редко только магазины. Почти в каждом крупном ТЦ под одной крышей есть продуктовый супермаркет, фудкорт, зона развлечений для детей, иногда кинотеатр — поэтому сюда едут не только за покупками, но и чтобы переждать дождь, пообедать или занять детей на пару часов.',
          'Если нужен один заезд «за всем сразу», ориентируйтесь на большие моллы на окраинах и вдоль основных магистралей: там больше площади, бесплатная парковка и полный набор якорных арендаторов. Если же вы в центре и у вас полчаса между делами, удобнее небольшие центры и исторические универмаги на бульваре Штефан чел Маре — туда можно зайти пешком и не потеряться в коридорах.',
          'С детьми стоит смотреть не на количество магазинов, а на то, есть ли в центре игровая зона и кинотеатр: в таких ТЦ прогулка легко превращается в полноценный семейный выход, а на фудкорте всегда найдётся что-то простое. В будни после обеда людей значительно меньше, чем в выходные вечером — если не любите очереди, это лучшее время.',
          'Ниже — несколько центров из каталога. Полный список с адресами, графиком работы и фильтрами по району — в категории «Торговые центры».',
        ],
      },
      ro: {
        title: 'Centrele comerciale din Chișinău: unde mergi la cumpărături și nu numai',
        excerpt:
          'Un mall mare pentru o jumătate de zi, un magazin universal din centru sau un centru comercial de cartier cu cinema — cum alegi centrul comercial potrivit în Chișinău.',
        body: [
          'Un centru comercial în Chișinău înseamnă rar doar magazine. Aproape fiecare mall mare are, sub același acoperiș, un supermarket alimentar, un food court, o zonă de distracții pentru copii, uneori și un cinema — de aceea lumea vine aici nu doar la cumpărături, ci și ca să aștepte să treacă ploaia, să ia prânzul sau să ocupe copiii câteva ore.',
          'Dacă vrei o singură deplasare „pentru tot”, orientează-te spre mall-urile mari de la periferie și de-a lungul arterelor principale: au mai mult spațiu, parcare gratuită și setul complet de chiriași-ancoră. Dacă însă ești în centru și ai o jumătate de oră între două treburi, sunt mai comode centrele mici și magazinele universale istorice de pe bulevardul Ștefan cel Mare — ajungi pe jos și nu te pierzi pe coridoare.',
          'Cu copiii, nu te uita la numărul de magazine, ci dacă centrul are zonă de joacă și cinema: în astfel de mall-uri o plimbare devine ușor o ieșire de familie, iar la food court se găsește mereu ceva simplu. În zilele de lucru, după-amiaza, e mult mai puțină lume decât în weekend seara — dacă nu îți plac cozile, acela e cel mai bun moment.',
          'Mai jos — câteva centre din catalog. Lista completă, cu adrese, program și filtre pe sector — în categoria „Centre comerciale”.',
        ],
      },
    },
  },
  {
    id: 'article-5',
    slug: 'rammstein-symphonic-experience-chisinau',
    title: 'Rammstein у Кишиневі: Till Lindemann 30 листопада 2027 і що з симфонічним шоу',
    seoTitle: 'Rammstein у Кишиневі: Till Lindemann 30.11.2027',
    excerpt:
      'Чи приїде Rammstein до Кишинева? Гурт — поки що ні, а соліст Till Lindemann виступить 30 листопада 2027: дата, ціни, вік 18+ і де купувати квитки.',
    body: [
      'Самого гурту Rammstein у Кишиневі поки що немає в афіші: підтверджених дат гурту в Молдові ми не знайшли. Зате 30 листопада 2027 року на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) виступить соліст Rammstein Till Lindemann — із сольною програмою «World Tour 2027». Початок о 20:00, вхід лише з 18 років. Квитки продаються на MTicket і Entertix: ціни залежать від категорії й продавця, приблизно від 1 450 до 2 200 лей.',
      'Це сольний проєкт Ліндеманна, а не концерт Rammstein. За повідомленням iConcert, тур налічує понад 50 концертів, 33 з яких — у 22 європейських країнах; європейська частина стартує 2 жовтня 2027 року в Ризі. Кишинів — одна з зупинок поруч із Белградом, Стамбулом, Краковом і Прагою, а румунський Клуж-Напока відбудеться за два дні до Кишинева, 28 листопада.',
      'Про квитки. Продаж стартував 28 жовтня 2026 року. На Entertix зал поділено на Golden Circle, General Admission і Tribune Low (Best, Normal, Corners) — ціни там від близько 1 455 лей за Tribune Low Corners до близько 2 205 лей за Golden Circle; на MTicket вказано діапазон 1 650–2 150 лей. Купуйте в офіційних продавців і обходьте перепродаж з рук: на вторинних майданчиках квитки коштують значно дорожче.',
      'Вік і формат. Вхід дозволено лише з 18 років: Entertix позначає подію як 18+, а iConcert пояснює обмеження відвертим візуальним змістом шоу. За описом iConcert, виступ поєднує індастріал-метал із театральними елементами та проєкціями — тобто це інша естетика, ніж у концертів Rammstein.',
      'А що було із симфонічним шоу? «Rammstein Symphonic Experience» — це оркестровий трибʼют без учасників гурту; його було заплановано в Національному театрі опери та балету на 28 листопада 2026 року. Ліндеманн у 2027-му — інша подія й інший формат, тож не плутайте їх при купівлі квитка.',
      'До концерту ще майже рік, тож дату, час і умови краще перевірити на сторінці продавця ближче до події. До Chișinău Arena ходять тролейбус 32 і автобуси 2, 37, 47, 48, 52 — з центру це приблизно 30–40 хвилин.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/chisinau-arena-exterior.jpg',
        caption: 'Chișinău Arena — будівля, де проходить захід',
        credit: {
          author: 'Melange',
          license: 'CC BY-SA 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:Arena_Chi%C8%99in%C4%83u_3.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'till-lindemann-chisinau-2027',
    keywords: ['Rammstein Кишинів', 'Till Lindemann Кишинів', 'Ліндеманн концерт Кишинів 2027', 'квитки Till Lindemann Chișinău Arena'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Rammstein в Кишинёве: Till Lindemann 30 ноября 2027 и что с симфоническим шоу',
        seoTitle: 'Рамштайн в Кишинёве: Till Lindemann 30.11.2027',
        excerpt:
          'Приедет ли Rammstein в Кишинёв? Группа — пока нет, а солист Till Lindemann выступит 30 ноября 2027: дата, цены, возраст 18+ и где купить билеты.',
        keywords: ['Рамштайн Кишинёв', 'рамштайн концерт в Кишинёве', 'Тилль Линдеманн Кишинёв 2027', 'билеты Till Lindemann Кишинёв'],
        body: [
          'Самой группы Rammstein в афише Кишинёва пока нет: подтверждённых дат группы в Молдове мы не нашли. Зато 30 ноября 2027 года на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) выступит солист Rammstein Till Lindemann — с сольной программой «World Tour 2027». Начало в 20:00, вход только с 18 лет. Билеты продаются на MTicket и Entertix: цены зависят от категории и продавца, примерно от 1 450 до 2 200 леев.',
          'Это сольный проект Линдеманна, а не концерт Rammstein. По сообщению iConcert, тур включает больше 50 концертов, 33 из которых — в 22 европейских странах; европейская часть стартует 2 октября 2027 года в Риге. Кишинёв — одна из остановок рядом с Белградом, Стамбулом, Краковом и Прагой, а румынский Клуж-Напока пройдёт за два дня до Кишинёва, 28 ноября.',
          'О билетах. Продажи стартовали 28 октября 2026 года. На Entertix зал разделён на Golden Circle, General Admission и Tribune Low (Best, Normal, Corners) — цены там от примерно 1 455 леев за Tribune Low Corners до примерно 2 205 леев за Golden Circle; на MTicket указан диапазон 1 650–2 150 леев. Покупайте у официальных продавцов и обходите перепродажу с рук: на вторичных площадках билеты стоят заметно дороже.',
          'Возраст и формат. Вход разрешён только с 18 лет: Entertix помечает событие как 18+, а iConcert объясняет ограничение откровенным визуальным содержанием шоу. По описанию iConcert, выступление сочетает индастриал-метал с театральными элементами и проекциями — то есть это другая эстетика, чем у концертов Rammstein.',
          'А что с симфоническим шоу? «Rammstein Symphonic Experience» — это оркестровый трибьют без участников группы; его планировали в Национальном театре оперы и балета на 28 ноября 2026 года. Линдеманн в 2027-м — другое событие и другой формат, так что не путайте их при покупке билета.',
          'До концерта ещё почти год, поэтому дату, время и условия лучше перепроверить на странице продавца ближе к событию. До Chișinău Arena ходят троллейбус 32 и автобусы 2, 37, 47, 48, 52 — из центра это примерно 30–40 минут.',
        ],
        gallery: ['Chișinău Arena — здание, где проходит мероприятие'],
      },
      ro: {
        title: 'Rammstein la Chișinău: Till Lindemann pe 30 noiembrie 2027 și ce e cu show-ul simfonic',
        seoTitle: 'Rammstein la Chișinău: Till Lindemann, 30.11.2027',
        excerpt:
          'Vine Rammstein la Chișinău? Trupa — deocamdată nu, dar solistul Till Lindemann cântă pe 30 noiembrie 2027: data, prețurile, vârsta 18+ și unde se vând biletele.',
        keywords: ['Rammstein Chișinău', 'Till Lindemann Chișinău 2027', 'concert Till Lindemann bilete', 'Rammstein concert Moldova'],
        body: [
          'Trupa Rammstein în sine nu este deocamdată în afișul Chișinăului: nu am găsit date confirmate ale trupei în Moldova. În schimb, pe 30 noiembrie 2027, la Chișinău Arena (Calea Orheiului 130, Stăuceni), cântă solistul Rammstein, Till Lindemann, cu programul solo „World Tour 2027”. Începutul este la 20:00, accesul se permite doar de la 18 ani. Biletele se vând pe MTicket și Entertix: prețurile depind de categorie și de vânzător, aproximativ între 1 450 și 2 200 de lei.',
          'Este proiectul solo al lui Lindemann, nu un concert Rammstein. Potrivit iConcert, turneul are peste 50 de concerte, dintre care 33 în 22 de țări europene; segmentul european începe pe 2 octombrie 2027, la Riga. Chișinăul este o oprire alături de Belgrad, Istanbul, Cracovia și Praga, iar Cluj-Napoca urmează cu două zile înainte, pe 28 noiembrie.',
          'Despre bilete. Vânzarea a început pe 28 octombrie 2026. Pe Entertix sala este împărțită în Golden Circle, General Admission și Tribune Low (Best, Normal, Corners) — prețurile merg de la circa 1 455 de lei pentru Tribune Low Corners până la circa 2 205 de lei pentru Golden Circle; pe MTicket este indicat intervalul 1 650–2 150 de lei. Cumpărați de la vânzători oficiali și evitați revânzarea: pe platformele secundare biletele costă mult mai mult.',
          'Vârsta și formatul. Accesul este permis doar de la 18 ani: Entertix marchează evenimentul ca 18+, iar iConcert explică restricția prin conținutul vizual explicit al spectacolului. Potrivit descrierii iConcert, show-ul combină industrial metal cu elemente teatrale și proiecții — adică o estetică diferită de cea a concertelor Rammstein.',
          'Și show-ul simfonic? „Rammstein Symphonic Experience” este un tribute orchestral fără membrii trupei; fusese programat la Teatrul Național de Operă și Balet pe 28 noiembrie 2026. Lindemann în 2027 este alt eveniment și alt format, așa că nu le confundați la cumpărarea biletului.',
          'Până la concert mai e aproape un an, așa că data, ora și condițiile merită verificate pe pagina vânzătorului mai aproape de eveniment. Până la Chișinău Arena circulă troleibuzul 32 și autobuzele 2, 37, 47, 48, 52 — din centru durează circa 30–40 de minute.',
        ],
        gallery: ['Chișinău Arena — clădirea unde are loc evenimentul'],
      },
    },
  },
  {
    id: 'article-6',
    slug: 'sviatoslav-vakarchuk-chisinau-2026',
    title: 'Святослав Вакарчук у Кишиневі 15 грудня: сольний концерт у Палаці Націонал',
    seoTitle: 'Вакарчук у Кишиневі 15 грудня',
    excerpt:
      'Лідер «Океану Ельзи» привозить камерну програму — лише голос, гітара й фортепіано. Дата, ціни, де купити квитки і де повечеряти поруч.',
    body: [
      '15 грудня 2026 року Святослав Вакарчук виступить у Кишиневі із сольним концертом у Палаці Націонал «Ніколае Сулак» (вул. Пушкіна, 21). Початок о 19:00. Це не концерт гурту «Океан Ельзи» в повному складі, а камерна програма: на сцені — сам Вакарчук, голос, гітара та фортепіано.',
      'У програмі — відомі пісні «Океану Ельзи», твори з сольних проєктів і нові композиції. Організатори анонсують вечір як розмову з залом без великого продакшену, де головне — пісні та їхні історії. Концерт проходить за підтримки Посольства України в Республіці Молдова.',
      'Квитки коштують від 750 до 2050 лей залежно від сектора й продаються на livetickets.md. Для українців Кишинева це, ймовірно, найбільша українська музична подія зими.',
      'Палац Націонал стоїть у самому центрі, за два квартали від бульвару Штефан чел Маре. Повечеряти перед концертом можна на тій самій вулиці Пушкіна: Fuior Gourmet — винний ресторан з молдовською авторською кухнею за адресою Пушкіна, 30, або Torro Burgers на Пушкіна, 12, якщо хочеться швидко й без церемоній. Після концерту кавʼярні вже зачинені, а от ресторани в центрі працюють до 23:00.',
      'Інші концерти й вистави в Кишиневі на грудень — у розділі «Події»: там же 17 грудня в тому ж залі — різдвяна програма Паули Селінг, а 13 грудня на площі Великих національних зборів — святковий забіг на 3 км.',
    ],
    category: 'activities',
    placeSlugs: ['fuior-gourmet-chisinau', 'torro-burgers-puskin', 'bellucci-cafe-kogalniceanu'],
    eventSlug: 'sviatoslav-vakarchuk-chisinau-2026',
    image: '/images/articles/sviatoslav-vakarchuk-2023.jpg',
    imageCredit: {
      author: 'Посольство США в Україні',
      license: 'суспільне надбання',
      url: 'https://commons.wikimedia.org/wiki/File:Ambassador_Bridget_Brink_attended_a_concert_of_one_of_her_favorite_musicians_%E2%80%94_Svyatoslav_Vakarchuk,_the_legendary_Ukrainian_singer_and_lead_of_Okean_Elzy_band,_Dec._9,_2023_-_2.jpg',
    },
    publishedAt: '2026-11-01',
    i18n: {
      ru: {
        title: 'Святослав Вакарчук в Кишинёве 15 декабря: сольный концерт в Национальном дворце',
        seoTitle: 'Вакарчук в Кишинёве 15 декабря',
        excerpt:
          'Лидер «Океана Ельзи» привозит камерную программу — только голос, гитара и фортепиано. Дата, цены, где купить билеты и где поужинать рядом.',
        body: [
          '15 декабря 2026 года Святослав Вакарчук выступит в Кишинёве с сольным концертом в Национальном дворце «Николае Сулак» (ул. Пушкина, 21). Начало в 19:00. Это не концерт группы «Океан Ельзи» в полном составе, а камерная программа: на сцене — сам Вакарчук, голос, гитара и фортепиано.',
          'В программе — известные песни «Океана Ельзи», произведения из сольных проектов и новые композиции. Организаторы анонсируют вечер как разговор с залом без большого продакшена, где главное — песни и их истории. Концерт проходит при поддержке Посольства Украины в Республике Молдова.',
          'Билеты стоят от 750 до 2050 леев в зависимости от сектора и продаются на livetickets.md. Для украинцев Кишинёва это, вероятно, самое крупное украинское музыкальное событие зимы.',
          'Национальный дворец стоит в самом центре, в двух кварталах от бульвара Штефан чел Маре. Поужинать перед концертом можно на той же улице Пушкина: Fuior Gourmet — винный ресторан с молдавской авторской кухней по адресу Пушкина, 30, или Torro Burgers на Пушкина, 12, если хочется быстро и без церемоний. После концерта кофейни уже закрыты, а рестораны в центре работают до 23:00.',
          'Другие концерты и спектакли в Кишинёве на декабрь — в разделе «События»: там же 17 декабря в том же зале — рождественская программа Паулы Селинг, а 13 декабря на Площади Великого национального собрания — праздничный забег на 3 км.',
        ],
      },
      ro: {
        title: 'Sviatoslav Vakarciuk la Chișinău pe 15 decembrie: concert solo la Palatul Național',
        seoTitle: 'Vakarciuk la Chișinău pe 15 decembrie',
        excerpt:
          'Liderul trupei Okean Elzy aduce un program de cameră — doar voce, chitară și pian. Data, prețurile, de unde iei bilete și unde cinezi în apropiere.',
        body: [
          'Pe 15 decembrie 2026, Sviatoslav Vakarciuk susține un concert solo la Palatul Național „Nicolae Sulac” din Chișinău (str. Pușkin 21). Începe la ora 19:00. Nu este un concert al trupei Okean Elzy în formulă completă, ci un program de cameră: pe scenă — Vakarciuk însuși, voce, chitară și pian.',
          'În program: piese cunoscute ale trupei Okean Elzy, lucrări din proiectele solo și compoziții noi. Organizatorii anunță seara ca pe un dialog cu sala, fără producție mare, în care contează piesele și poveștile lor. Concertul are loc cu sprijinul Ambasadei Ucrainei în Republica Moldova.',
          'Biletele costă între 750 și 2050 lei, în funcție de sector, și se vând pe livetickets.md. Pentru comunitatea ucraineană din Chișinău este, probabil, cel mai mare eveniment muzical ucrainean al iernii.',
          'Palatul Național e chiar în centru, la două cvartale de bulevardul Ștefan cel Mare. Înainte de concert poți cina pe aceeași stradă Pușkin: Fuior Gourmet — restaurant cu vinuri și bucătărie moldovenească de autor, la Pușkin 30, sau Torro Burgers la Pușkin 12, dacă vrei ceva rapid. După concert cafenelele sunt deja închise, dar restaurantele din centru lucrează până la 23:00.',
          'Alte concerte și spectacole din Chișinău pentru decembrie — în secțiunea „Evenimente”: tot acolo, pe 17 decembrie, în aceeași sală — programul de Crăciun al Paulei Seling, iar pe 13 decembrie, în Piața Marii Adunări Naționale — cursa festivă de 3 km.',
        ],
      },
    },
  },
  {
    id: 'article-7',
    slug: '3-sud-est-chisinau-2026',
    title: '3 Sud Est у Кишиневі 18 і 19 листопада: два концерти в Палаці Націонал',
    seoTitle: '3 Sud Est у Кишиневі',
    excerpt:
      'Румунський гурт, чиї хіти знають усі, хто ріс у 2000-х, дає два вечори поспіль. Ціни, час, квитки і що поруч.',
    body: [
      '3 Sud Est — один із найвідоміших румунських поп-гуртів, що виник наприкінці 1990-х. 18 і 19 листопада 2026 року гурт грає два концерти в Кишиневі — обидва в Палаці Націонал «Ніколае Сулак» на вул. Пушкіна, 21, початок о 19:00.',
      'Програма — головні хіти майже тридцятирічної карʼєри; організатори Sens Music і 1AM обіцяють повну живу програму без скорочень. Якщо перший вечір розкуплять, другий — така сама програма, тож можна спокійно обирати зручнішу дату.',
      'Квитки — від 300 до 830 лей залежно від сектора, у продажу на iticket.md.',
      'Палац Націонал — у двох кварталах від бульвару Штефан чел Маре, тож зручно дійти пішки з центру. Повечеряти до концерту можна на тій самій вулиці Пушкіна — від Torro Burgers (Пушкіна, 12) до винного Fuior Gourmet (Пушкіна, 30).',
      'Інші концерти в Кишиневі в листопаді — Alternosfera в Chișinău Arena 12 листопада, відкриття органного фестивалю «J.S. Bach» 12 листопада, Rammstein Symphonic Experience 28 листопада — у розділі «Події».',
    ],
    category: 'activities',
    placeSlugs: ['torro-burgers-puskin', 'fuior-gourmet-chisinau', 'bellucci-cafe-kogalniceanu'],
    image: '/images/articles/palatul-national-chisinau.jpg',
    imageCredit: {
      author: 'Tomasz Bladyniec',
      license: 'CC BY 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Palatul_Na%C8%9Bional,_Chi%C8%99in%C4%83u.jpg',
    },
    publishedAt: '2026-11-01',
    i18n: {
      ru: {
        title: '3 Sud Est в Кишинёве 18 и 19 ноября: два концерта в Национальном дворце',
        seoTitle: '3 Sud Est в Кишинёве',
        excerpt:
          'Румынская группа, чьи хиты знают все, кто рос в 2000-х, даёт два вечера подряд. Цены, время, билеты и что рядом.',
        body: [
          '3 Sud Est — одна из самых известных румынских поп-групп, возникшая в конце 1990-х. 18 и 19 ноября 2026 года группа играет два концерта в Кишинёве — оба в Национальном дворце «Николае Сулак» на ул. Пушкина, 21, начало в 19:00.',
          'Программа — главные хиты почти тридцатилетней карьеры; организаторы Sens Music и 1AM обещают полную живую программу без сокращений. Если первый вечер раскупят, второй — та же программа, так что можно спокойно выбирать более удобную дату.',
          'Билеты — от 300 до 830 леев в зависимости от сектора, в продаже на iticket.md.',
          'Национальный дворец — в двух кварталах от бульвара Штефан чел Маре, так что удобно дойти пешком из центра. Поужинать до концерта можно на той же улице Пушкина — от Torro Burgers (Пушкина, 12) до винного Fuior Gourmet (Пушкина, 30).',
          'Другие концерты в Кишинёве в ноябре — Alternosfera в Chișinău Arena 12 ноября, открытие органного фестиваля «J.S. Bach» 12 ноября, Rammstein Symphonic Experience 28 ноября — в разделе «События».',
        ],
      },
      ro: {
        title: '3 Sud Est la Chișinău pe 18 și 19 noiembrie: două concerte la Palatul Național',
        seoTitle: '3 Sud Est la Chișinău',
        excerpt:
          'Trupa românească ale cărei hituri le știe oricine a crescut în anii 2000 cântă două seri la rând. Prețuri, ore, bilete și ce e în apropiere.',
        body: [
          '3 Sud Est este una dintre cele mai cunoscute trupe pop românești, apărută la sfârșitul anilor 1990. Pe 18 și 19 noiembrie 2026, trupa susține două concerte la Chișinău — ambele la Palatul Național „Nicolae Sulac”, str. Pușkin 21, de la ora 19:00.',
          'Programul cuprinde hiturile celor aproape trei decenii de carieră; organizatorii Sens Music și 1AM promit un program live complet. Dacă prima seară se epuizează, a doua are același program, așa că poți alege liniștit data mai convenabilă.',
          'Biletele costă între 300 și 830 lei, în funcție de sector, și se vând pe iticket.md.',
          'Palatul Național e la două cvartale de bulevardul Ștefan cel Mare, așa că ajungi comod pe jos din centru. Înainte de concert poți cina pe aceeași stradă Pușkin — de la Torro Burgers (Pușkin 12) la restaurantul cu vinuri Fuior Gourmet (Pușkin 30).',
          'Alte concerte din Chișinău în noiembrie — Alternosfera la Chișinău Arena pe 12 noiembrie, deschiderea Festivalului „J.S. Bach” la Sala cu Orgă pe 12 noiembrie, Rammstein Symphonic Experience pe 28 noiembrie — în secțiunea „Evenimente”.',
        ],
      },
    },
  },
  {
    id: 'article-8',
    slug: 'maratonul-de-craciun-chisinau-2026',
    title: 'Різдвяний забіг у Кишиневі 13 грудня: 3 км у центрі для всієї родини',
    seoTitle: 'Різдвяний забіг у Кишиневі',
    excerpt:
      'Maratonul de Crăciun — не змагання, а святкова пробіжка від площі Великих національних зборів. Як зареєструватися, скільки коштує і що дають учасникам.',
    body: [
      '13 грудня 2026 року о 12:00 у центрі Кишинева стартує Maratonul de Crăciun by Moldcell — святковий забіг, який організатор Sporter проводить щороку перед Різдвом. Попри назву, це не марафон: дистанція — 3 км, темп вільний, результати не фіксують. Старт і фініш — на площі Великих національних зборів, навпроти Тріумфальної арки.',
      'Участь відкрита для всіх віків і рівнів підготовки: бігти, йти швидким кроком чи котити візочок — на вибір. Діти до 14 років беруть участь лише в супроводі батьків.',
      'Реєстрація на sporter.md. Стартовий пакет коштує 200 лей за одного учасника, 350 лей за двох і 500 лей за трьох — тобто сімейна реєстрація помітно вигідніша. У пакет входять стартовий номер, святкова шапка та «їстівна медаль» на фініші.',
      'Після забігу центр уже живе в передсвятковому режимі. Зігрітися можна в кавʼярнях за кілька хвилин ходи: Coffee Molka на вул. 31 Серпня 1989, 78/3 — кавʼярня-музей зі сніданками, або La Plăcinte на Дософтей, 100, де є дитяча ігрова зона — зручно, якщо бігли з малечею.',
      'Дату відкриття різдвяного ярмарку на площі мерія зазвичай оголошує в середині листопада — щойно вона буде відома, вона зʼявиться в розділі «Події».',
    ],
    category: 'activities',
    placeSlugs: ['coffee-molka-chisinau', 'la-placinte-chisinau', 'bouchee-stefan-cel-mare'],
    image: '/images/articles/arcul-de-triumf-chisinau.jpg',
    imageCredit: {
      author: 'ValentinVrz',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Arcul_de_triumf_(Chi%C8%99in%C4%83u).jpg',
    },
    publishedAt: '2026-11-01',
    i18n: {
      ru: {
        title: 'Рождественский забег в Кишинёве 13 декабря: 3 км в центре для всей семьи',
        seoTitle: 'Рождественский забег в Кишинёве',
        excerpt:
          'Maratonul de Crăciun — не соревнование, а праздничная пробежка от Площади Великого национального собрания. Как зарегистрироваться, сколько стоит и что дают участникам.',
        body: [
          '13 декабря 2026 года в 12:00 в центре Кишинёва стартует Maratonul de Crăciun by Moldcell — праздничный забег, который организатор Sporter проводит каждый год перед Рождеством. Несмотря на название, это не марафон: дистанция — 3 км, темп свободный, результаты не фиксируются. Старт и финиш — на Площади Великого национального собрания, напротив Триумфальной арки.',
          'Участие открыто для всех возрастов и уровней подготовки: бежать, идти быстрым шагом или катить коляску — на выбор. Дети до 14 лет участвуют только в сопровождении родителей.',
          'Регистрация на sporter.md. Стартовый пакет стоит 200 леев за одного участника, 350 леев за двоих и 500 леев за троих — семейная регистрация заметно выгоднее. В пакет входят стартовый номер, праздничная шапка и «съедобная медаль» на финише.',
          'После забега центр уже живёт в предпраздничном режиме. Согреться можно в кофейнях в нескольких минутах ходьбы: Coffee Molka на ул. 31 Августа 1989, 78/3 — кофейня-музей с завтраками, или La Plăcinte на Дософтей, 100, где есть детская игровая зона — удобно, если бежали с малышами.',
          'Дату открытия рождественской ярмарки на площади мэрия обычно объявляет в середине ноября — как только она станет известна, она появится в разделе «События».',
        ],
      },
      ro: {
        title: 'Cursa de Crăciun din Chișinău pe 13 decembrie: 3 km în centru pentru toată familia',
        seoTitle: 'Cursa de Crăciun la Chișinău',
        excerpt:
          'Maratonul de Crăciun nu e o competiție, ci o alergare festivă din Piața Marii Adunări Naționale. Cum te înscrii, cât costă și ce primesc participanții.',
        body: [
          'Pe 13 decembrie 2026, la ora 12:00, în centrul Chișinăului pornește Maratonul de Crăciun by Moldcell — cursa festivă pe care organizatorul Sporter o ține în fiecare an înainte de Crăciun. În ciuda numelui, nu e un maraton: distanța e de 3 km, ritmul e liber, iar rezultatele nu se cronometrează. Startul și sosirea — în Piața Marii Adunări Naționale, vizavi de Arcul de Triumf.',
          'Participarea e deschisă tuturor vârstelor și nivelurilor: alergi, mergi în pas rapid sau împingi căruciorul — cum vrei. Copiii sub 14 ani participă doar însoțiți de părinți.',
          'Înscrierile se fac pe sporter.md. Pachetul de start costă 200 lei pentru un participant, 350 lei pentru doi și 500 lei pentru trei — înscrierea în familie e vizibil mai avantajoasă. Pachetul include numărul de concurs, căciulița festivă și o „medalie comestibilă” la sosire.',
          'După cursă, centrul e deja în ritm de sărbătoare. Te poți încălzi în cafenelele aflate la câteva minute de mers: Coffee Molka pe str. 31 August 1989, 78/3 — cafenea-muzeu cu mic dejun, sau La Plăcinte de pe Dosoftei 100, unde există loc de joacă pentru copii — util dacă ai alergat cu cei mici.',
          'Data deschiderii Târgului de Crăciun din piață e anunțată de primărie de obicei la mijlocul lunii noiembrie — imediat ce va fi cunoscută, va apărea în secțiunea „Evenimente”.',
        ],
      },
    },
  },
  {
    id: 'article-9',
    slug: 'kudy-pity-chisinau-lystopad-2026',
    title: 'Куди піти в Кишиневі в листопаді 2026: концерти, премʼєри, фестивалі',
    seoTitle: 'Куди піти в листопаді 2026',
    excerpt:
      'Перевірена добірка подій місяця — від Uriah Heep і Alternosfera до органного фестивалю Баха, трьох театральних премʼєр і документального кіно MOLDOX.',
    body: [
      'Листопад у Кишиневі — найщільніший концертний місяць осені. Нижче — лише події, які ми перевірили на сайтах організаторів і в касах; повний список із цінами й адресами — у розділі «Події», де кожну подію можна відкрити окремо.',
      'Концерти. 2 листопада Палац Націонал приймає прощальний тур Uriah Heep, 5 листопада там же — ювілейний вечір формації «Noroc» до 60-річчя. 12 листопада Alternosfera в Chișinău Arena святкує 20 років альбому «Orașul 511», а того ж вечора в Органній залі молодий німецький органіст Ян Ліберман відкриває XV фестиваль «J.S. Bach» (150–400 лей; фестиваль триває до 26 листопада). 18 і 19 листопада — два концерти 3 Sud Est у Палаці Націонал (300–830 лей). 19 листопада в Палаці Республіки — вечір української хорової музики капели «Doina» (100 лей). 28 листопада в Опері — Rammstein Symphonic Experience (900–1300 лей).',
      'Театр. Три премʼєри за один тиждень: 12 листопада в Студійній залі Національного театру ім. Емінеску — документальна вистава «Oameni care dispar» про Анну Політковську; 13 і 14 листопада в Satiricus — «Приборкання норовливої» Шекспіра в постановці Александру Греку (від 100 лей); 14 листопада в театрі Чехова — драма «Лошади за окном» (150 лей, 14+). В Опері — балет «Dracula» 8 листопада.',
      'З дітьми. 14 листопада о 13:00 — балет «Червона Шапочка» в Опері, 22 листопада о 17:00 там же — «Спляча красуня» Чайковського в недільний час (150–400 лей; дітей до 7 років в Оперу не пускають). У Національному музеї історії до 30 листопада триває виставка про міську археологію Кишинева, а поруч із нею відкрилася довга експозиція артефактів Кукутень–Трипілля (дорослі 50 лей, діти 10).',
      'Фестивалі й кіно. 21–22 листопада Chișinău Arena приймає танцювальний JDC Dance Weekend (від 370 лей), а 25–29 листопада в Cineplex Loteanu — XI фестиваль документального кіно MOLDOX із близько 50 фільмами, ретроспективою Аньєс Варда і дискусіями.',
      'Якщо плануєте вечір у центрі: майже всі перелічені зали — Палац Націонал, Органна зала, Опера, театри Емінеску та Satiricus — стоять уздовж бульвару Штефан чел Маре або за квартал від нього, тож повечеряти чи випити кави до вистави можна пішки. Картки залів із адресами й фото — нижче.',
    ],
    category: 'activities',
    placeSlugs: ['teatrul-opera-balet', 'sala-cu-orga', 'teatrul-national-mihai-eminescu', 'teatrul-satiricus', 'palatul-republicii', 'muzeul-national-de-istorie-chisinau'],
    image: '/images/articles/sala-cu-orga-chisinau.jpg',
    imageCredit: {
      author: 'Pelin Oleg',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Sala_cu_Org%C4%83_din_Chi%C8%99in%C4%83u_2.jpg',
    },
    publishedAt: '2026-11-01',
    i18n: {
      ru: {
        title: 'Куда пойти в Кишинёве в ноябре 2026: концерты, премьеры, фестивали',
        seoTitle: 'Куда пойти в ноябре 2026',
        excerpt:
          'Проверенная подборка событий месяца — от Uriah Heep и Alternosfera до органного фестиваля Баха, трёх театральных премьер и документального кино MOLDOX.',
        body: [
          'Ноябрь в Кишинёве — самый плотный концертный месяц осени. Ниже — только события, которые мы проверили на сайтах организаторов и в кассах; полный список с ценами и адресами — в разделе «События», где каждое событие можно открыть отдельно.',
          'Концерты. 2 ноября Национальный дворец принимает прощальный тур Uriah Heep, 5 ноября там же — юбилейный вечер формации «Noroc» к 60-летию. 12 ноября Alternosfera в Chișinău Arena отмечает 20 лет альбома «Orașul 511», а в тот же вечер в Органном зале молодой немецкий органист Ян Либерманн открывает XV фестиваль «J.S. Bach» (150–400 леев; фестиваль длится до 26 ноября). 18 и 19 ноября — два концерта 3 Sud Est в Национальном дворце (300–830 леев). 19 ноября во Дворце Республики — вечер украинской хоровой музыки капеллы «Doina» (100 леев). 28 ноября в Опере — Rammstein Symphonic Experience (900–1300 леев).',
          'Театр. Три премьеры за одну неделю: 12 ноября в Студийном зале Национального театра им. Эминеску — документальный спектакль «Oameni care dispar» об Анне Политковской; 13 и 14 ноября в Satiricus — «Укрощение строптивой» Шекспира в постановке Александру Греку (от 100 леев); 14 ноября в театре Чехова — драма «Лошади за окном» (150 леев, 14+). В Опере — балет «Dracula» 8 ноября.',
          'С детьми. 14 ноября в 13:00 — балет «Красная Шапочка» в Опере, 22 ноября в 17:00 там же — «Спящая красавица» Чайковского в воскресное время (150–400 леев; детей до 7 лет в Оперу не пускают). В Национальном музее истории до 30 ноября идёт выставка о городской археологии Кишинёва, а рядом открылась долгая экспозиция артефактов Кукутень–Триполье (взрослые 50 леев, дети 10).',
          'Фестивали и кино. 21–22 ноября Chișinău Arena принимает танцевальный JDC Dance Weekend (от 370 леев), а 25–29 ноября в Cineplex Loteanu — XI фестиваль документального кино MOLDOX с примерно 50 фильмами, ретроспективой Аньес Варда и дискуссиями.',
          'Если планируете вечер в центре: почти все перечисленные залы — Национальный дворец, Органный зал, Опера, театры Эминеску и Satiricus — стоят вдоль бульвара Штефан чел Маре или в квартале от него, так что поужинать или выпить кофе до спектакля можно пешком. Карточки залов с адресами и фото — ниже.',
        ],
      },
      ro: {
        title: 'Unde mergi în Chișinău în noiembrie 2026: concerte, premiere, festivaluri',
        seoTitle: 'Unde mergi în noiembrie 2026',
        excerpt:
          'O selecție verificată a evenimentelor lunii — de la Uriah Heep și Alternosfera la festivalul de orgă Bach, trei premiere de teatru și documentarele MOLDOX.',
        body: [
          'Noiembrie este cea mai aglomerată lună de concerte a toamnei la Chișinău. Mai jos — doar evenimente pe care le-am verificat pe site-urile organizatorilor și la case; lista completă, cu prețuri și adrese, e în secțiunea „Evenimente”, unde fiecare eveniment are pagina lui.',
          'Concerte. Pe 2 noiembrie Palatul Național găzduiește turneul de adio Uriah Heep, pe 5 noiembrie tot acolo — seara aniversară a formației „Noroc”, la 60 de ani. Pe 12 noiembrie Alternosfera sărbătorește la Chișinău Arena 20 de ani ai albumului „Orașul 511”, iar în aceeași seară, la Sala cu Orgă, tânărul organist german Jan Liebermann deschide ediția a XV-a a Festivalului „J.S. Bach” (150–400 lei; festivalul ține până pe 26 noiembrie). Pe 18 și 19 noiembrie — două concerte 3 Sud Est la Palatul Național (300–830 lei). Pe 19 noiembrie la Palatul Republicii — seară de muzică corală ucraineană cu capela „Doina” (100 lei). Pe 28 noiembrie la Operă — Rammstein Symphonic Experience (900–1300 lei).',
          'Teatru. Trei premiere într-o singură săptămână: pe 12 noiembrie, în Sala Studio a Teatrului Național „Mihai Eminescu” — spectacolul documentar „Oameni care dispar” despre Anna Politkovskaia; pe 13 și 14 noiembrie la Satiricus — „Îmblânzirea scorpiei” de Shakespeare în regia lui Alexandru Grecu (de la 100 lei); pe 14 noiembrie la Teatrul Cehov — drama „Лошади за окном” (150 lei, 14+). La Operă — baletul „Dracula” pe 8 noiembrie.',
          'Cu copiii. Pe 14 noiembrie, ora 13:00 — baletul „Scufița Roșie” la Operă; pe 22 noiembrie, ora 17:00, tot acolo — „Frumoasa din Pădurea Adormită” de Ceaikovski, într-un orar de duminică (150–400 lei; copiii sub 7 ani nu au acces la Operă). La Muzeul Național de Istorie, până pe 30 noiembrie, continuă expoziția despre arheologia urbană a Chișinăului, iar alături s-a deschis o expoziție de lungă durată cu artefacte Cucuteni–Trypillia (adulți 50 lei, copii 10).',
          'Festivaluri și film. Pe 21–22 noiembrie Chișinău Arena găzduiește JDC Dance Weekend (de la 370 lei), iar pe 25–29 noiembrie, la Cineplex Loteanu — ediția a XI-a a festivalului de film documentar MOLDOX, cu circa 50 de filme, o retrospectivă Agnès Varda și dezbateri.',
          'Dacă plănuiești o seară în centru: aproape toate sălile enumerate — Palatul Național, Sala cu Orgă, Opera, teatrele Eminescu și Satiricus — sunt pe bulevardul Ștefan cel Mare sau la un cvartal de el, așa că poți cina sau bea o cafea înainte de spectacol mergând pe jos. Cardurile sălilor, cu adrese și fotografii — mai jos.',
        ],
      },
    },
  },
  {
    id: 'article-10',
    slug: 'where-to-eat-chisinau',
    title: 'Де поїсти в Кишиневі: від плацинд до стейка',
    excerpt:
      'Молдовська класика, грузинська кухня, суші, бургери й винні вечері — як орієнтуватися в ресторанах Кишинева і вибирати під нагоду, а не навмання.',
    body: [
      'Кишинів — місто, де поїсти недорого й смачно все ще легше, ніж у більшості європейських столиць. Основа — молдовська кухня: плацинди, зама, мамалига з брину, мʼясо на вуглинні. Але одним цим місто не обмежується: за останнє десятиліття тут міцно осіли грузинські ресторани, італійські траторії, суші-бари, бургерні та кебабні, а поряд із ними працюють пекарні й кондитерські, куди ходять просто за хлібом і десертом.',
      'Найпростіший спосіб не загубитися — обирати не «найкращий ресторан», а формат під нагоду. Якщо ви вперше в Молдові або приймаєте гостей, починати варто з традиційної кухні: там зрозуміле меню, великі порції й та сама їжа, яку тут готують удома. Для особливого вечора логічніше дивитися на заклади з власною винною картою — Молдова все-таки винна країна, і місцеве вино в ресторані зазвичай коштує стільки ж, скільки в магазині в Європі. Для щоденного обіду чи швидкої вечері працює третя категорія: бургери, піца, кебаб, боули — те, що готують за десять хвилин.',
      'Кілька практичних речей, які економлять час. У будні багато ресторанів у центрі пропонують бізнес-ланч — та сама кухня, але помітно дешевше, ніж вечірнє меню. У пʼятницю й суботу ввечері в популярні місця варто телефонувати заздалегідь: зал на 10–12 столиків заповнюється до вісімнадцятої. І ще — більшість закладів поза центром зачиняються раніше, ніж здається, тож пізню вечерю надійніше планувати на бульварі Штефан чел Маре або в кварталах поруч.',
      'З дітьми орієнтуйтеся не на кухню, а на простір: заклади з ігровою зоною й дитячим меню є і серед молдовських, і серед піцерій — у каталозі це видно по фільтрах. А якщо потрібно просто швидко перекусити між справами, зверніть увагу на пекарні: у Кишиневі це окрема й дуже конкурентна категорія, де свіжий ковриг або плацинда коштують дрібні гроші.',
      'Нижче — кілька закладів із каталогу, різних за форматом. Повний список із фільтрами за кухнею, районом, ціною та зручностями — у категорії «Їжа».',
    ],
    category: 'food',
    placeSlugs: [
      'la-placinte-chisinau',
      'vatra-veche-melestiu',
      'tiflis-studentilor',
      'fuior-gourmet-chisinau',
      'torro-burgers-puskin',
    ],
    image: '/images/articles/la-placinte-sarmale.jpg',
    imageCredit: {
      author: 'MOs810',
      license: 'CC BY 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:La_Pl%C4%83cinte,_Kiev_Street_12,_Kiszyni%C3%B3w_(4).jpg',
    },
    imageCaption: 'Страва в ресторані La Plăcinte, Кишинів',
    publishedAt: '2026-11-02',
    i18n: {
      ru: {
        imageCaption: 'Блюдо в ресторане La Plăcinte, Кишинёв',
        title: 'Где поесть в Кишинёве: от плацинд до стейка',
        excerpt:
          'Молдавская классика, грузинская кухня, суши, бургеры и винные ужины — как ориентироваться в ресторанах Кишинёва и выбирать под повод, а не наугад.',
        body: [
          'Кишинёв — город, где поесть недорого и вкусно всё ещё проще, чем в большинстве европейских столиц. Основа — молдавская кухня: плацинды, зама, мамалыга с брынзой, мясо на углях. Но одним этим город не ограничивается: за последнее десятилетие здесь прочно осели грузинские рестораны, итальянские траттории, суши-бары, бургерные и кебабные, а рядом с ними работают пекарни и кондитерские, куда ходят просто за хлебом и десертом.',
          'Самый простой способ не потеряться — выбирать не «лучший ресторан», а формат под повод. Если вы впервые в Молдове или принимаете гостей, начинать стоит с традиционной кухни: там понятное меню, большие порции и та самая еда, которую здесь готовят дома. Для особенного вечера логичнее смотреть на заведения с собственной винной картой — Молдова всё-таки винная страна, и местное вино в ресторане обычно стоит столько же, сколько в магазине в Европе. Для ежедневного обеда или быстрого ужина работает третья категория: бургеры, пицца, кебаб, боулы — то, что готовят за десять минут.',
          'Несколько практических вещей, которые экономят время. В будни многие рестораны в центре предлагают бизнес-ланч — та же кухня, но заметно дешевле вечернего меню. В пятницу и субботу вечером в популярные места стоит звонить заранее: зал на 10–12 столиков заполняется к шести. И ещё — большинство заведений вне центра закрываются раньше, чем кажется, поэтому поздний ужин надёжнее планировать на бульваре Штефан чел Маре или в кварталах рядом.',
          'С детьми ориентируйтесь не на кухню, а на пространство: заведения с игровой зоной и детским меню есть и среди молдавских, и среди пиццерий — в каталоге это видно по фильтрам. А если нужно просто быстро перекусить между делами, обратите внимание на пекарни: в Кишинёве это отдельная и очень конкурентная категория, где свежий ковриг или плацинда стоят копейки.',
          'Ниже — несколько заведений из каталога, разных по формату. Полный список с фильтрами по кухне, району, цене и удобствам — в категории «Еда».',
        ],
      },
      ro: {
        imageCaption: 'Un fel de mâncare la restaurantul La Plăcinte, Chișinău',
        title: 'Unde mănânci în Chișinău: de la plăcinte la friptură',
        excerpt:
          'Clasici moldovenești, bucătărie georgiană, sushi, burgeri și cine cu vin — cum te orientezi printre restaurantele Chișinăului și alegi după ocazie, nu la întâmplare.',
        body: [
          'Chișinăul rămâne un oraș în care mănânci bine și ieftin mai ușor decât în majoritatea capitalelor europene. Baza e bucătăria moldovenească: plăcinte, zeamă, mămăligă cu brânză, carne la grătar. Dar orașul nu se oprește aici: în ultimul deceniu s-au așezat solid restaurante georgiene, trattorii italiene, baruri de sushi, burgerii și kebaberii, iar alături de ele funcționează brutării și cofetării unde lumea intră doar după pâine și desert.',
          'Cel mai simplu mod de a nu te pierde e să alegi nu „cel mai bun restaurant”, ci formatul potrivit ocaziei. Dacă ești pentru prima dată în Moldova sau ai oaspeți, începe cu bucătăria tradițională: meniu limpede, porții mari și exact mâncarea care se gătește aici în familie. Pentru o seară specială, uită-te mai bine la localurile cu carte de vinuri proprie — Moldova e totuși o țară a vinului, iar vinul local la restaurant costă de obicei cât într-un magazin din Europa. Pentru prânzul de zi cu zi sau o cină rapidă funcționează a treia categorie: burgeri, pizza, kebab, bowl-uri — lucruri gata în zece minute.',
          'Câteva detalii practice care economisesc timp. În zilele de lucru, multe restaurante din centru au business lunch — aceeași bucătărie, dar vizibil mai ieftin decât meniul de seară. Vineri și sâmbătă seara, la locurile populare merită să suni din timp: o sală de 10–12 mese se umple până la ora șase. Și încă ceva — majoritatea localurilor din afara centrului se închid mai devreme decât pare, așa că o cină târzie e mai sigur planificată pe bulevardul Ștefan cel Mare sau în cvartalele din apropiere.',
          'Cu copiii, uită-te nu la bucătărie, ci la spațiu: locuri cu zonă de joacă și meniu pentru copii există și printre cele moldovenești, și printre pizzerii — în catalog se vede după filtre. Iar dacă vrei doar să iei ceva rapid între două treburi, uită-te spre brutării: în Chișinău e o categorie separată și foarte competitivă, unde un covrig proaspăt sau o plăcintă costă mărunțiș.',
          'Mai jos — câteva localuri din catalog, diferite ca format. Lista completă, cu filtre după bucătărie, sector, preț și facilități — în categoria „Mâncare”.',
        ],
      },
    },
  },
  {
    id: 'article-11',
    slug: 'kudy-pity-chisinau-hruden-2026',
    title: 'Зимовий Кишинів: куди піти в грудні 2026',
    excerpt:
      'Колядки з оркестром «Lăutarii», K-pop на Арені, боксерський гала-вечір, різдвяний забіг і китайський цирк — перевірена афіша грудня з цінами й годинами.',
    body: [
      'Грудень у Кишиневі влаштований інакше, ніж листопад. Осінь тут — місяці театральних премʼєр і фестивалів у залах на бульварі Штефан чел Маре; грудень же зміщується на північ міста, на Chișinău Arena, і будується навколо двох речей — великих шоу та святкової програми з колядками. Нижче — лише ті події, дати й ціни яких ми звірили з календарями залів і сайтами організаторів.',
      'Великі шоу на Арені. 3 грудня о 19:30 — K-POP FOREVER, програма з хітів BTS, BLACKPINK, TWICE та інших гуртів корейської сцени (900–1800 лей). 5 грудня в Малій арені — Chișinău Boxing Night IV: у головному бою 12 раундів за титул чемпіона світу WBF, а всього понад 15 поєдинків із боксу, MMA та кікбоксингу зі спортсменами з семи країн (400–600 лей; час початку організатори ще не оголосили). 22 грудня о 19:00 Арена приймає Китайський національний цирк із програмою ZENsation — «best-of» найвідоміших номерів колективу (450–1000 лей).',
      'Святкова програма. 12 грудня о 19:00 Іон Паладі дає концерт «Colindăm cu drag tot neamul» разом із Національним оркестром народної музики «Lăutarii» під керівництвом Ніколае Ботгроса (350–1300 лей) — це найбільший вечір колядок місяця. 17 грудня о 19:00 у Палаці Націонал із різдвяною програмою «Colindăm, colindăm prin viață» виступає Паула Селінг (250–1000 лей). А 15 грудня там же — камерний сольний концерт Святослава Вакарчука: лише голос, гітара й фортепіано (750–2050 лей).',
      'На вулиці та з дітьми. 13 грудня о 12:00 від площі Великих національних зборів стартує Maratonul de Crăciun by Moldcell — неконкурентний забіг на 3 км, куди беруть усіх і будь-яким темпом; сімейна реєстрація помітно вигідніша за одиночну (200 лей за одного, 500 за трьох). Якщо потрібен варіант «у теплі», у Національному музеї історії працює довга експозиція артефактів Кукутень–Трипілля — дорослий квиток 50 лей, дитячий 10.',
      'Дві речі, яких у цьому списку свідомо немає. Станом на 10 листопада мерія ще не оголосила дати різдвяного ярмарку на площі Великих національних зборів на сезон 2026–2027, а Національний театр опери та балету ще не опублікував грудневу афішу — тож ні ярмарку, ні традиційного «Спăргăторул де нучі» ми тут не вказуємо, щоб не писати неперевірених дат. Щойно обидва календарі зʼявляться, події додамо в розділ «Події», і вони одразу будуть на головній.',
      'Практична порада про логістику: Chișinău Arena стоїть не в центрі, а на Каля Орхеюлуй у Стеученях, тож на вечірнє шоу варто закласти час на дорогу й заздалегідь продумати, як вертатися. Події в Палаці Націонал, Органній залі та Опері, навпаки, лежать у межах пішої прогулянки одна від одної — повечеряти перед концертом у центрі цілком реально.',
    ],
    category: 'activities',
    placeSlugs: [
      'teatrul-opera-balet',
      'sala-cu-orga',
      'muzeul-national-de-istorie-chisinau',
      'coffee-molka-chisinau',
      'la-placinte-chisinau',
    ],
    keywords: [
      'куди піти в Кишиневі в грудні',
      'афіша Кишинів грудень 2026',
      'концерти Кишинів грудень',
      'Кишинів Різдво 2026',
      'Chișinău Arena грудень',
    ],
    image: '/images/articles/arcul-de-triumf-chisinau.jpg',
    imageCredit: {
      author: 'ValentinVrz',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Arcul_de_triumf_(Chi%C8%99in%C4%83u).jpg',
    },
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        title: 'Зимний Кишинёв: куда пойти в декабре 2026',
        excerpt:
          'Колядки с оркестром «Lăutarii», K-pop на Арене, боксёрский гала-вечер, рождественский забег и китайский цирк — проверенная афиша декабря с ценами и временем.',
        body: [
          'Декабрь в Кишинёве устроен иначе, чем ноябрь. Осень здесь — месяцы театральных премьер и фестивалей в залах на бульваре Штефан чел Маре; декабрь же смещается на север города, на Chișinău Arena, и строится вокруг двух вещей — больших шоу и праздничной программы с колядками. Ниже — только те события, даты и цены которых мы сверили с календарями залов и сайтами организаторов.',
          'Большие шоу на Арене. 3 декабря в 19:30 — K-POP FOREVER, программа из хитов BTS, BLACKPINK, TWICE и других групп корейской сцены (900–1800 леев). 5 декабря в Малой арене — Chișinău Boxing Night IV: в главном бою 12 раундов за титул чемпиона мира WBF, а всего больше 15 поединков по боксу, MMA и кикбоксингу со спортсменами из семи стран (400–600 леев; время начала организаторы пока не объявили). 22 декабря в 19:00 Арена принимает Китайский национальный цирк с программой ZENsation — «best-of» самых известных номеров коллектива (450–1000 леев).',
          'Праздничная программа. 12 декабря в 19:00 Ион Палади даёт концерт «Colindăm cu drag tot neamul» вместе с Национальным оркестром народной музыки «Lăutarii» под управлением Николае Ботгроса (350–1300 леев) — это самый большой вечер колядок месяца. 17 декабря в 19:00 в Национальном дворце с рождественской программой «Colindăm, colindăm prin viață» выступает Паула Селинг (250–1000 леев). А 15 декабря там же — камерный сольный концерт Святослава Вакарчука: только голос, гитара и фортепиано (750–2050 леев).',
          'На улице и с детьми. 13 декабря в 12:00 от Площади Великого национального собрания стартует Maratonul de Crăciun by Moldcell — неконкурентный забег на 3 км, куда берут всех и любым темпом; семейная регистрация заметно выгоднее одиночной (200 леев за одного, 500 за троих). Если нужен вариант «в тепле», в Национальном музее истории работает долгая экспозиция артефактов Кукутень–Триполье — взрослый билет 50 леев, детский 10.',
          'Две вещи, которых в этом списке сознательно нет. На 10 ноября мэрия ещё не объявила даты рождественской ярмарки на Площади Великого национального собрания на сезон 2026–2027, а Национальный театр оперы и балета ещё не опубликовал декабрьскую афишу — поэтому ни ярмарку, ни традиционного «Щелкунчика» мы здесь не указываем, чтобы не писать непроверенных дат. Как только оба календаря появятся, события добавим в раздел «События», и они сразу будут на главной.',
          'Практический совет про логистику: Chișinău Arena стоит не в центре, а на Каля Орхеюлуй в Стэучень, так что на вечернее шоу стоит заложить время на дорогу и заранее продумать, как возвращаться. События в Национальном дворце, Органном зале и Опере, наоборот, лежат в пределах пешей прогулки друг от друга — поужинать перед концертом в центре вполне реально.',
        ],
      },
      ro: {
        title: 'Chișinăul de iarnă: unde mergi în decembrie 2026',
        excerpt:
          'Colinde cu orchestra „Lăutarii”, K-pop la Arenă, o gală de box, cursa de Crăciun și circul chinez — programul verificat al lunii decembrie, cu prețuri și ore.',
        body: [
          'Decembrie e altfel construit la Chișinău decât noiembrie. Toamna aici înseamnă premiere de teatru și festivaluri în sălile de pe bulevardul Ștefan cel Mare; decembrie se mută însă spre nordul orașului, la Chișinău Arena, și se organizează în jurul a două lucruri — show-uri mari și programul festiv de colinde. Mai jos — doar evenimentele ale căror date și prețuri le-am verificat în calendarele sălilor și pe site-urile organizatorilor.',
          'Show-urile mari de la Arenă. Pe 3 decembrie, ora 19:30 — K-POP FOREVER, un program din hiturile BTS, BLACKPINK, TWICE și ale altor trupe ale scenei coreene (900–1800 lei). Pe 5 decembrie, în Arena Mică — Chișinău Boxing Night IV: în main event, 12 runde pentru titlul mondial WBF, iar în total peste 15 lupte de box, MMA și kickboxing cu sportivi din șapte țări (400–600 lei; ora de start nu a fost încă anunțată). Pe 22 decembrie, ora 19:00, Arena găzduiește Circul Național Chinez cu programul ZENsation — un „best-of” al celor mai cunoscute numere ale trupei (450–1000 lei).',
          'Programul de sărbători. Pe 12 decembrie, ora 19:00, Ion Paladi susține concertul „Colindăm cu drag tot neamul” împreună cu Orchestra Națională de Muzică Populară „Lăutarii”, dirijată de Nicolae Botgros (350–1300 lei) — cea mai mare seară de colinde a lunii. Pe 17 decembrie, ora 19:00, la Palatul Național cântă Paula Seling, cu programul de Crăciun „Colindăm, colindăm prin viață” (250–1000 lei). Iar pe 15 decembrie, tot acolo — recitalul solo de cameră al lui Sviatoslav Vakarciuk: doar voce, chitară și pian (750–2050 lei).',
          'Afară și cu copiii. Pe 13 decembrie, ora 12:00, din Piața Marii Adunări Naționale pornește Maratonul de Crăciun by Moldcell — o cursă necompetitivă de 3 km, deschisă tuturor și în orice ritm; înscrierea în familie e vizibil mai avantajoasă decât cea individuală (200 lei pentru unu, 500 pentru trei). Dacă vrei o variantă „la căldură”, la Muzeul Național de Istorie e deschisă expoziția de lungă durată cu artefacte Cucuteni–Trypillia — bilet adult 50 lei, copii 10.',
          'Două lucruri care lipsesc intenționat din această listă. La 10 noiembrie, primăria nu anunțase încă datele Târgului de Crăciun din Piața Marii Adunări Naționale pentru sezonul 2026–2027, iar Teatrul Național de Operă și Balet nu publicase încă afișul de decembrie — așa că nici târgul, nici tradiționalul „Spărgătorul de nuci” nu apar aici, ca să nu scriem date neverificate. Imediat ce ambele calendare apar, adăugăm evenimentele în secțiunea „Evenimente” și vor fi vizibile pe prima pagină.',
          'Un sfat practic de logistică: Chișinău Arena nu e în centru, ci pe Calea Orheiului, în Stăuceni, așa că pentru un show de seară merită să calculezi timpul de drum și să te gândești din timp cum te întorci. Evenimentele de la Palatul Național, Sala cu Orgă și Operă sunt, în schimb, la distanță de mers pe jos unul de altul — poți cina în centru înainte de concert fără probleme.',
        ],
      },
    },
  },
  {
    id: 'article-12',
    slug: 'ion-paladi-colinde-chisinau-2026',
    title: 'Колядки з «Lăutarii»: концерт Іона Паладі 12 грудня',
    excerpt:
      'Найбільший вечір колядок грудня — Іон Паладі з Національним оркестром народної музики «Lăutarii» і Ніколае Ботгросом на Chișinău Arena. Ціни, час і як дістатися.',
    body: [
      '12 грудня 2026 року о 19:00 на Chișinău Arena Іон Паладі дає концерт «Colindăm cu drag tot neamul» — програму, повністю складену із зимового репертуару: колядки, традиційні пісні й святкові обробки. Виступає він не сам: разом із ним на сцені Національний оркестр народної музики «Lăutarii» під керівництвом Ніколае Ботгроса. Квитки — 350–1300 лей залежно від сектора, продаж на livetickets.md.',
      'Для тих, хто в Молдові недавно, варто пояснити, чому це подія, а не просто ще один концерт у грудні. Колядки тут — не фонова музика з торгових центрів, а живий жанр із власними виконавцями й великою аудиторією; «Lăutarii» ж — найвідоміший оркестр народної музики країни, і поєднання Паладі з ботгросівським складом традиційно збирає повний зал. Якщо ви хочете один раз почути молдовську святкову традицію в її «великій» концертній формі, цей вечір — найочевидніший вибір сезону.',
      'Практичне. Арена стоїть на Каля Орхеюлуй, 130, у Стеученях — це північ агломерації, а не центр, тож закладайте час на дорогу в обидві сторони й заздалегідь вирішуйте, як повертатися після 21:00. Зал великий, і різниця між найдешевшим і найдорожчим квитком тут — це насамперед відстань до сцени, а не якість звуку.',
      'Якщо квитки розійдуться або формат великої арени вам не близький, у грудні в місті є ще два святкові вечори меншого масштабу: 17 грудня в Палаці Націонал із різдвяною програмою виступає Паула Селінг, а камерну класику й органні програми цілий сезон дає Органна зала на бульварі Штефан чел Маре. Обидва варіанти — у центрі, пішки від вечері.',
    ],
    category: 'activities',
    placeSlugs: ['sala-cu-orga', 'teatrul-opera-balet', 'la-placinte-chisinau', 'coffee-molka-chisinau'],
    keywords: [
      'Іон Паладі концерт Кишинів',
      'колядки Кишинів 2026',
      'Lăutarii Ботгрос концерт',
      'Colindăm cu drag tot neamul квитки',
    ],
    image: '/images/articles/chisinau-arena-seara.jpg',
    imageCredit: {
      author: 'Gikü',
      license: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Arena_Chi%C8%99in%C4%83u_-_oct_2025.jpg',
    },
    imageCaption: 'Chișinău Arena, де проходить подія',
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        imageCaption: 'Chișinău Arena, где проходит событие',
        title: 'Колядки с «Lăutarii»: концерт Иона Палади 12 декабря',
        excerpt:
          'Самый большой вечер колядок декабря — Ион Палади с Национальным оркестром народной музыки «Lăutarii» и Николае Ботгросом на Chișinău Arena. Цены, время и как добраться.',
        body: [
          '12 декабря 2026 года в 19:00 на Chișinău Arena Ион Палади даёт концерт «Colindăm cu drag tot neamul» — программу, целиком составленную из зимнего репертуара: колядки, традиционные песни и праздничные обработки. Выступает он не один: вместе с ним на сцене Национальный оркестр народной музыки «Lăutarii» под управлением Николае Ботгроса. Билеты — 350–1300 леев в зависимости от сектора, продажа на livetickets.md.',
          'Тем, кто в Молдове недавно, стоит объяснить, почему это событие, а не просто ещё один концерт в декабре. Колядки здесь — не фоновая музыка из торговых центров, а живой жанр со своими исполнителями и большой аудиторией; «Lăutarii» же — самый известный оркестр народной музыки страны, и сочетание Палади с ботгросовским составом традиционно собирает полный зал. Если вы хотите один раз услышать молдавскую праздничную традицию в её «большой» концертной форме, этот вечер — самый очевидный выбор сезона.',
          'Практическое. Арена стоит на Каля Орхеюлуй, 130, в Стэучень — это север агломерации, а не центр, так что закладывайте время на дорогу в обе стороны и заранее решайте, как возвращаться после 21:00. Зал большой, и разница между самым дешёвым и самым дорогим билетом здесь — это прежде всего расстояние до сцены, а не качество звука.',
          'Если билеты разойдутся или формат большой арены вам не близок, в декабре в городе есть ещё два праздничных вечера меньшего масштаба: 17 декабря в Национальном дворце с рождественской программой выступает Паула Селинг, а камерную классику и органные программы весь сезон даёт Органный зал на бульваре Штефан чел Маре. Оба варианта — в центре, пешком от ужина.',
        ],
      },
      ro: {
        imageCaption: 'Chișinău Arena, unde are loc evenimentul',
        title: 'Colinde cu „Lăutarii”: concertul lui Ion Paladi pe 12 decembrie',
        excerpt:
          'Cea mai mare seară de colinde a lunii decembrie — Ion Paladi cu Orchestra Națională de Muzică Populară „Lăutarii” și Nicolae Botgros, la Chișinău Arena. Prețuri, ore și cum ajungi.',
        body: [
          'Pe 12 decembrie 2026, ora 19:00, la Chișinău Arena, Ion Paladi susține concertul „Colindăm cu drag tot neamul” — un program alcătuit integral din repertoriul de iarnă: colinde, cântece tradiționale și prelucrări festive. Nu cântă singur: pe scenă, alături de el, este Orchestra Națională de Muzică Populară „Lăutarii”, dirijată de Nicolae Botgros. Biletele costă 350–1300 lei, în funcție de sector, și se vând pe livetickets.md.',
          'Pentru cei care sunt de puțin timp în Moldova, merită explicat de ce acesta e un eveniment, nu doar un alt concert de decembrie. Colindele nu sunt aici muzică de fundal din mall-uri, ci un gen viu, cu interpreții și publicul lui; iar „Lăutarii” e cea mai cunoscută orchestră de muzică populară din țară, așa că formula Paladi plus orchestra lui Botgros umple de obicei sala. Dacă vrei să auzi o dată tradiția festivă moldovenească în forma ei concertistică „mare”, seara aceasta e alegerea cea mai evidentă a sezonului.',
          'Partea practică. Arena se află pe Calea Orheiului 130, în Stăuceni — nordul aglomerației, nu centrul, așa că socotește timpul de drum în ambele sensuri și decide din timp cum te întorci după ora 21:00. Sala e mare, iar diferența dintre cel mai ieftin și cel mai scump bilet ține în primul rând de distanța până la scenă, nu de calitatea sunetului.',
          'Dacă biletele se epuizează sau formatul unei arene mari nu e pe gustul tău, în decembrie orașul mai are două seri festive de dimensiuni mai mici: pe 17 decembrie, la Palatul Național, cântă Paula Seling cu un program de Crăciun, iar Sala cu Orgă de pe bulevardul Ștefan cel Mare oferă programe camerale și de orgă pe tot parcursul sezonului. Ambele sunt în centru, la câțiva pași de o cină.',
        ],
      },
    },
  },
  {
    id: 'article-13',
    slug: 'circul-chinez-zensation-chisinau-2026',
    title: 'Китайський національний цирк у Кишиневі: ZENsation 22 грудня',
    excerpt:
      'Акробатика, еквілібр і номери на межі можливого — програма ZENsation на Chișinău Arena. Що це за колектив, скільки коштують квитки і чи варто йти з дітьми.',
    body: [
      '22 грудня 2026 року о 19:00 на Chișinău Arena виступає Китайський національний цирк із програмою ZENsation. Це не класичний цирк із тваринами, а суто акробатичне шоу: еквілібр, групова акробатика, номери на реквізиті й трюки, побудовані на точності та балансі. Сама програма зібрана як «best-of» — у неї увійшли найвідоміші номери колективу за минулі роки. Квитки коштують 450–1000 лей.',
      'Чи брати дітей — найчастіше питання про такі гастролі. Формат для цього підходить: у шоу немає тексту, який потрібно розуміти, воно тримається на візуальному ефекті, а номери короткі й змінюються швидко, тож увагу легше втримати, ніж на виставі. Єдине обмеження суто практичне — початок о 19:00 і великий зал: для малечі, яка рано засинає, вечір вийде довгим, тож варто заздалегідь подивитися схему залу й узяти місця, з яких видно без бінокля.',
      'Логістика. Chișinău Arena — це Каля Орхеюлуй, 130, у Стеученях, тобто на північ від центру, а не в межах пішої прогулянки від бульвару Штефан чел Маре. На грудневий вечір закладайте час на дорогу в обидві сторони; якщо йдете з дітьми, подумайте про зворотний шлях ще до того, як купувати квитки.',
      'Якщо 22 грудня не складається, у грудні в місті є й інші варіанти «з дітьми»: 13 грудня — різдвяний забіг на 3 км у центрі, куди беруть сімʼї з візочками, а в Національному музеї історії весь сезон відкрита експозиція артефактів Кукутень–Трипілля з дитячим квитком за 10 лей. У теплу погоду цілком робочий план на день — парки Валя Морілор і Дендраріум, обидва з прогулянковими маршрутами.',
    ],
    category: 'activities',
    placeSlugs: [
      'parcul-valea-morilor-chisinau',
      'parcul-dendrariu-chisinau',
      'muzeul-national-de-istorie-chisinau',
      'la-placinte-chisinau',
    ],
    eventSlug: 'grand-chinese-national-circus-zensation-2026',
    keywords: [
      'китайський цирк Кишинів',
      'ZENsation Chișinău Arena',
      'куди піти з дітьми Кишинів грудень',
      'цирк Кишинів 2026 квитки',
    ],
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        title: 'Китайский национальный цирк в Кишинёве: ZENsation 22 декабря',
        excerpt:
          'Акробатика, эквилибр и номера на грани возможного — программа ZENsation на Chișinău Arena. Что это за коллектив, сколько стоят билеты и стоит ли идти с детьми.',
        body: [
          '22 декабря 2026 года в 19:00 на Chișinău Arena выступает Китайский национальный цирк с программой ZENsation. Это не классический цирк с животными, а чисто акробатическое шоу: эквилибр, групповая акробатика, номера на реквизите и трюки, построенные на точности и балансе. Сама программа собрана как «best-of» — в неё вошли самые известные номера коллектива за прошлые годы. Билеты стоят 450–1000 леев.',
          'Брать ли детей — самый частый вопрос про такие гастроли. Формат для этого подходит: в шоу нет текста, который нужно понимать, оно держится на визуальном эффекте, а номера короткие и быстро сменяются, так что внимание удержать легче, чем на спектакле. Единственное ограничение чисто практическое — начало в 19:00 и большой зал: для малышей, которые рано засыпают, вечер выйдет длинным, поэтому стоит заранее посмотреть схему зала и взять места, с которых видно без бинокля.',
          'Логистика. Chișinău Arena — это Каля Орхеюлуй, 130, в Стэучень, то есть к северу от центра, а не в пределах пешей прогулки от бульвара Штефан чел Маре. На декабрьский вечер закладывайте время на дорогу в обе стороны; если идёте с детьми, продумайте обратный путь ещё до покупки билетов.',
          'Если 22 декабря не складывается, в декабре в городе есть и другие варианты «с детьми»: 13 декабря — рождественский забег на 3 км в центре, куда берут семьи с коляской, а в Национальном музее истории весь сезон открыта экспозиция артефактов Кукутень–Триполье с детским билетом за 10 леев. В тёплую погоду вполне рабочий план на день — парки Валя Морилор и Дендрарий, оба с прогулочными маршрутами.',
        ],
      },
      ro: {
        title: 'Circul Național Chinez la Chișinău: ZENsation pe 22 decembrie',
        excerpt:
          'Acrobație, echilibristică și numere la limita posibilului — programul ZENsation la Chișinău Arena. Ce este această trupă, cât costă biletele și dacă merită să mergi cu copiii.',
        body: [
          'Pe 22 decembrie 2026, ora 19:00, la Chișinău Arena evoluează Circul Național Chinez cu programul ZENsation. Nu e un circ clasic, cu animale, ci un show pur acrobatic: echilibristică, acrobație de grup, numere cu recuzită și trucuri construite pe precizie și echilibru. Programul în sine e gândit ca un „best-of” — adună cele mai cunoscute numere ale trupei din anii trecuți. Biletele costă 450–1000 lei.',
          'Dacă să iei copiii e cea mai frecventă întrebare la astfel de turnee. Formatul se potrivește: show-ul nu are text de înțeles, se sprijină pe efectul visual, iar numerele sunt scurte și se schimbă repede, așa că atenția se ține mai ușor decât la un spectacol de teatru. Singura limitare e practică — începe la 19:00, într-o sală mare: pentru cei mici, care adorm devreme, seara va fi lungă, deci merită să te uiți din timp la harta sălii și să iei locuri de unde se vede fără binoclu.',
          'Logistica. Chișinău Arena se află pe Calea Orheiului 130, în Stăuceni, adică la nord de centru, nu la distanță de mers pe jos de bulevardul Ștefan cel Mare. Pentru o seară de decembrie, calculează timpul de drum în ambele sensuri; dacă mergi cu copiii, gândește-te la drumul de întoarcere înainte să cumperi biletele.',
          'Dacă pe 22 decembrie nu iese, orașul are și alte variante „cu copiii” în decembrie: pe 13 decembrie — cursa de Crăciun de 3 km din centru, deschisă familiilor, inclusiv cu cărucior, iar la Muzeul Național de Istorie e deschisă tot sezonul expoziția cu artefacte Cucuteni–Trypillia, cu bilet pentru copii la 10 lei. Pe vreme bună, un plan bun de zi sunt parcurile Valea Morilor și Dendrariu, ambele cu trasee de plimbare.',
        ],
      },
    },
  },
  {
    id: 'article-20',
    slug: 'quiet-places-chisinau',
    title: 'Де побути в тиші в Кишиневі: бібліотеки, сквери та тихі парки',
    seoTitle: 'Тихі місця Кишинева',
    excerpt:
      'Потрібно попрацювати в тиші, почитати або просто побути наодинці — місця, де в Кишиневі справді тихо, з адресами й графіком.',
    body: [
      'Тиша в місті — рідкісний ресурс. Якщо треба зосередитися над текстом, почитати книжку або просто побути без шуму, у Кишиневі є два надійні типи місць: публічні бібліотеки та невеликі сквери подалі від магістралей.',
      'Бібліотеки — найпередбачуваніший варіант. У муніципальній мережі «B. P. Hasdeu» доступ за безкоштовним читацьким квитком, у філіях є Wi-Fi і місця для індивідуальної роботи; Національна бібліотека працює за схожим принципом. Це тиша з розеткою, столом і опаленням — на відміну від кавʼярні, де за сусіднім столиком може початися нарада.',
      'Якщо хочеться тиші на повітрі, шукайте не великі парки біля проспектів, а сквери в глибині кварталів і лісопарки: там менше людей і немає транспортного гулу. Узимку й у негоду логіка зворотна — бібліотека виграє в будь-якому разі.',
      'Нижче — перевірені адреси з каталогу. Повний список із фільтром за типом (парк, бібліотека, кавʼярня) — у категорії «Тихі місця»; там же можна увімкнути фільтр «Відчинено зараз», щоб не їхати даремно.',
    ],
    category: 'quiet_places',
    placeSlugs: ['biblioteca-hasdeu', 'biblioteca-nationala-chisinau', 'scuarul-mateevici', 'padurea-parc-schinoasa'],
    keywords: ['тихі місця Кишинів', 'де попрацювати в тиші', 'бібліотеки Кишинева', 'тихі парки', 'читальна зала'],
    image: '/images/articles/biblioteca-nationala-chisinau.jpg',
    imageCredit: {
      author: 'Bagriton',
      license: 'CC BY-SA 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:National_library_in_Chisinau.JPG',
    },
    imageCaption: 'Національна бібліотека Республіки Молдова',
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        imageCaption: 'Национальная библиотека Республики Молдова',
        title: 'Где побыть в тишине в Кишинёве: библиотеки, скверы и тихие парки',
        seoTitle: 'Тихие места Кишинёва',
        excerpt:
          'Нужно поработать в тишине, почитать или просто побыть одному — места, где в Кишинёве действительно тихо, с адресами и графиком.',
        body: [
          'Тишина в городе — редкий ресурс. Если нужно сосредоточиться над текстом, почитать книгу или просто побыть без шума, в Кишинёве есть два надёжных типа мест: публичные библиотеки и небольшие скверы в стороне от магистралей.',
          'Библиотеки — самый предсказуемый вариант. В муниципальной сети «B. P. Hasdeu» доступ по бесплатному читательскому билету, в филиалах есть Wi-Fi и места для индивидуальной работы; Национальная библиотека работает по схожему принципу. Это тишина с розеткой, столом и отоплением — в отличие от кофейни, где за соседним столиком может начаться совещание.',
          'Если хочется тишины на воздухе, ищите не большие парки у проспектов, а скверы в глубине кварталов и лесопарки: там меньше людей и нет транспортного гула. Зимой и в непогоду логика обратная — библиотека выигрывает в любом случае.',
          'Ниже — проверенные адреса из каталога. Полный список с фильтром по типу (парк, библиотека, кофейня) — в категории «Тихие места»; там же можно включить фильтр «Открыто сейчас», чтобы не ехать зря.',
        ],
      },
      ro: {
        imageCaption: 'Biblioteca Națională a Republicii Moldova',
        title: 'Unde găsești liniște în Chișinău: biblioteci, scuaruri și parcuri liniștite',
        seoTitle: 'Locuri liniștite în Chișinău',
        excerpt:
          'Ai nevoie să lucrezi în liniște, să citești sau pur și simplu să stai singur — locurile cu adevărat liniștite din Chișinău, cu adrese și program.',
        body: [
          'Liniștea în oraș e o resursă rară. Dacă trebuie să te concentrezi pe un text, să citești o carte sau doar să stai fără zgomot, în Chișinău există două tipuri sigure de locuri: bibliotecile publice și scuarurile mici, departe de arterele mari.',
          'Bibliotecile sunt varianta cea mai previzibilă. În rețeaua municipală „B. P. Hasdeu” accesul se face pe baza unui card gratuit, filialele au Wi-Fi și spații pentru studiu individual; Biblioteca Națională funcționează pe un principiu similar. E liniște cu priză, masă și căldură — spre deosebire de o cafenea, unde la masa de alături poate începe o ședință.',
          'Dacă vrei liniște în aer liber, caută nu parcurile mari de lângă bulevarde, ci scuarurile din interiorul cartierelor și pădurile-parc: sunt mai puțini oameni și lipsește zgomotul traficului. Iarna și pe vreme rea logica se inversează — biblioteca câștigă oricum.',
          'Mai jos — adrese verificate din catalog. Lista completă, cu filtru după tip (parc, bibliotecă, cafenea) — în categoria „Locuri liniștite”; tot acolo poți activa filtrul „Deschis acum”, ca să nu mergi degeaba.',
        ],
      },
    },
  },
  {
    id: 'article-21',
    slug: 'free-wifi-chisinau',
    title: 'Де в Кишиневі безкоштовний Wi-Fi: кавʼярні, бібліотеки, коворкінги',
    seoTitle: 'Безкоштовний Wi-Fi у Кишиневі',
    excerpt:
      'Потрібен інтернет поза домом — заклади Кишинева, де Wi-Fi підтверджено, а не припущено.',
    body: [
      'Безкоштовний Wi-Fi у Кишиневі є в більшості кавʼярень, але «є роутер» і «можна спокійно попрацювати годину» — різні речі. У каталозі позначку Wi-Fi мають лише ті місця, де це підтверджено джерелом, а не здогадкою: зараз таких 36.',
      'Для короткої задачі — відповісти на листи, зідзвонитися — підійде будь-яка спешелті-кавʼярня в центрі. Для довшої роботи краще дивитися на коворкінги: там інтернет — частина послуги, а не бонус, є розетки біля кожного місця й окремі кімнати для дзвінків.',
      'Найнедооціненіший варіант — бібліотеки. У мережі «B. P. Hasdeu» Wi-Fi безкоштовний, пароль дає черговий бібліотекар, а доступ — за безкоштовним читацьким квитком. Платити за каву, щоб мати інтернет, не доводиться взагалі.',
      'Нижче — кілька перевірених адрес. Щоб побачити всі, відкрийте будь-яку категорію і ввімкніть фільтр «Wi-Fi» — він показує лише місця з підтвердженим інтернетом.',
    ],
    category: 'remote_work',
    placeSlugs: ['tucano-coffee-brasil', 'coffee-molka-chisinau', 'rozmarin-urban-cafe', 'tekwill-studentilor'],
    keywords: ['безкоштовний Wi-Fi Кишинів', 'кафе з Wi-Fi', 'де працювати з ноутбуком', 'інтернет Кишинів', 'коворкінг Кишинів'],
    image: '/images/articles/ilustratie-wifi.jpg',
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        title: 'Где в Кишинёве бесплатный Wi-Fi: кофейни, библиотеки, коворкинги',
        seoTitle: 'Бесплатный Wi-Fi в Кишинёве',
        excerpt:
          'Нужен интернет вне дома — заведения Кишинёва, где Wi-Fi подтверждён, а не предположен.',
        body: [
          'Бесплатный Wi-Fi в Кишинёве есть в большинстве кофеен, но «есть роутер» и «можно спокойно поработать час» — разные вещи. В каталоге отметку Wi-Fi имеют только те места, где это подтверждено источником, а не догадкой: сейчас таких 36.',
          'Для короткой задачи — ответить на письма, созвониться — подойдёт любая спешелти-кофейня в центре. Для долгой работы лучше смотреть на коворкинги: там интернет — часть услуги, а не бонус, есть розетки у каждого места и отдельные комнаты для звонков.',
          'Самый недооценённый вариант — библиотеки. В сети «B. P. Hasdeu» Wi-Fi бесплатный, пароль даёт дежурный библиотекарь, а доступ — по бесплатному читательскому билету. Платить за кофе, чтобы иметь интернет, не приходится вовсе.',
          'Ниже — несколько проверенных адресов. Чтобы увидеть все, откройте любую категорию и включите фильтр «Wi-Fi» — он показывает только места с подтверждённым интернетом.',
        ],
      },
      ro: {
        title: 'Unde găsești Wi-Fi gratuit în Chișinău: cafenele, biblioteci, coworking',
        seoTitle: 'Wi-Fi gratuit în Chișinău',
        excerpt:
          'Ai nevoie de internet în afara casei — localurile din Chișinău unde Wi-Fi-ul este confirmat, nu presupus.',
        body: [
          'Wi-Fi gratuit în Chișinău există în majoritatea cafenelelor, dar „există un router” și „poți lucra liniștit o oră” sunt lucruri diferite. În catalog, eticheta Wi-Fi o au doar locurile unde acest lucru e confirmat de o sursă, nu ghicit: acum sunt 36.',
          'Pentru o sarcină scurtă — să răspunzi la e-mailuri, să ai un apel — merge orice cafenea specialty din centru. Pentru lucru de durată, uită-te mai degrabă la spațiile de coworking: acolo internetul face parte din serviciu, nu e un bonus, există prize la fiecare loc și camere separate pentru apeluri.',
          'Varianta cea mai subestimată sunt bibliotecile. În rețeaua „B. P. Hasdeu” Wi-Fi-ul e gratuit, parola o dă bibliotecarul de serviciu, iar accesul se face pe baza unui card gratuit. Nu trebuie să plătești o cafea doar ca să ai internet.',
          'Mai jos — câteva adrese verificate. Ca să le vezi pe toate, deschide orice categorie și activează filtrul „Wi-Fi” — arată doar locurile cu internet confirmat.',
        ],
      },
    },
  },
  {
    id: 'article-22',
    slug: 'terrace-chisinau',
    title: 'Кавʼярні та ресторани Кишинева з терасою',
    seoTitle: 'Кафе з терасою в Кишиневі',
    excerpt:
      'Тепла погода — привід сісти надворі. Заклади, у яких тераса підтверджена, з адресами й орієнтовними цінами.',
    body: [
      'Тераса в Кишиневі працює довше, ніж здається: багато закладів тримають вуличні столики з квітня до середини жовтня, а частина — з обігрівачами й узимку. У каталозі позначка «тераса» стоїть лише там, де це підтверджено, тож у списку немає закладів «із двома стільцями біля входу».',
      'Вибираючи терасу, звертайте увагу на вулицю: на бульварі Штефан чел Маре і великих проспектах шумно й пильно, а в бічних вулицях центру та у спальних районах біля парків сидіти значно приємніше.',
      'Друге, що варто врахувати, — тінь і час доби. Південні тераси до вечора розжарюються, тож улітку туди краще приходити після 18:00; ранкова кава комфортніша на східному боці.',
      'Нижче — перевірені варіанти. Повний перелік — через фільтр «Тераса» в категоріях «Кафе» та «Їжа».',
    ],
    category: 'cafes',
    placeSlugs: ['la-placinte-chisinau', 'biorganic-raw-cafe', 'the-moss-caffe-strisca', 'andys-pizza-moscova'],
    keywords: ['кафе з терасою Кишинів', 'ресторан з терасою', 'літня тераса Кишинів', 'де посидіти надворі'],
    image: '/images/articles/bonjour-cafe-seara.jpg',
    imageCredit: {
      author: 'RFMONLINE.DE',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Bonjour_Cafe_in_Stephen_the_Great_Central_Park_at_night.jpg',
    },
    imageCaption: 'Bonjour Cafe в парку Штефана чел Маре ввечері, 2021',
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        imageCaption: 'Bonjour Cafe в парке Штефана чел Маре вечером, 2021',
        title: 'Кофейни и рестораны Кишинёва с террасой',
        seoTitle: 'Кафе с террасой в Кишинёве',
        excerpt:
          'Тёплая погода — повод сесть на улице. Заведения, у которых терраса подтверждена, с адресами и ориентировочными ценами.',
        body: [
          'Терраса в Кишинёве работает дольше, чем кажется: многие заведения держат уличные столики с апреля до середины октября, а часть — с обогревателями и зимой. В каталоге отметка «терраса» стоит только там, где это подтверждено, так что в списке нет заведений «с двумя стульями у входа».',
          'Выбирая террасу, обращайте внимание на улицу: на бульваре Штефан чел Маре и больших проспектах шумно и пыльно, а в боковых улицах центра и в спальных районах у парков сидеть значительно приятнее.',
          'Второе, что стоит учесть, — тень и время суток. Южные террасы к вечеру раскаляются, поэтому летом туда лучше приходить после 18:00; утренний кофе комфортнее на восточной стороне.',
          'Ниже — проверенные варианты. Полный перечень — через фильтр «Терраса» в категориях «Кафе» и «Еда».',
        ],
      },
      ro: {
        imageCaption: 'Bonjour Cafe din parcul Ștefan cel Mare, seara, 2021',
        title: 'Cafenele și restaurante cu terasă în Chișinău',
        seoTitle: 'Cafenele cu terasă în Chișinău',
        excerpt:
          'Vremea caldă e un motiv să stai afară. Localuri cu terasa confirmată, cu adrese și prețuri orientative.',
        body: [
          'Terasa la Chișinău funcționează mai mult decât pare: multe localuri țin mesele afară din aprilie până la mijlocul lui octombrie, iar unele — cu încălzitoare, chiar și iarna. În catalog, eticheta „terasă” apare doar acolo unde e confirmată, așa că lista nu conține localuri „cu două scaune la intrare”.',
          'Când alegi o terasă, uită-te la stradă: pe bulevardul Ștefan cel Mare și pe arterele mari e zgomot și praf, în timp ce pe străzile laterale din centru și în cartierele de lângă parcuri e mult mai plăcut.',
          'Al doilea lucru de luat în calcul este umbra și ora. Terasele cu expunere sudică se încing spre seară, așa că vara e mai bine să ajungi după ora 18:00; cafeaua de dimineață e mai comodă pe partea estică.',
          'Mai jos — variante verificate. Lista completă — prin filtrul „Terasă” din categoriile „Cafenele” și „Mâncare”.',
        ],
      },
    },
  },
  {
    id: 'article-23',
    slug: 'free-chisinau',
    title: 'Що подивитися в Кишиневі безкоштовно',
    seoTitle: 'Безкоштовний Кишинів',
    excerpt:
      'Парки, сквери, пішохідні вулиці та відкриті памʼятки, куди можна піти без квитка — 39 місць у каталозі.',
    body: [
      'Кишинів добре підходить для безкоштовних прогулянок: майже весь центр — це парки, сквери та відкриті публічні простори, куди не треба купувати квиток. У каталозі позначку «безкоштовний вхід» мають 39 місць, і це перевірена ознака, а не припущення.',
      'Базовий маршрут вихідного дня — Центральний парк «Штефан чел Маре», далі пішохідна вулиця Євгена Доги з кавʼярнями, потім Соборний парк і Тріумфальна арка. Усе це в межах пішої доступності й не коштує нічого.',
      'Якщо хочеться більше природи, ідіть до Валя Морілор з озером і набережною або до Долини Троянд — обидва парки великі, із затіненими алеями й місцями для пікніка. Зверніть увагу: Дендрарій, попри схожий формат, має платний вхід (5–10 лей), тож у фільтр безкоштовних місць він не потрапляє.',
      'Нижче — кілька таких місць. Повний список — фільтр «Безкоштовно» в категоріях «Прогулянки» та «Чим зайнятися».',
    ],
    category: 'walks',
    placeSlugs: ['parcul-valea-morilor-chisinau', 'strada-eugen-doga-chisinau', 'gradina-catedralei', 'valea-trandafirilor-chisinau'],
    keywords: ['безкоштовно Кишинів', 'що подивитися в Кишиневі', 'парки Кишинева', 'прогулянка центром', 'куди піти безкоштовно'],
    image: '/images/articles/valea-morilor-lac.jpg',
    imageCredit: {
      author: 'Gikü',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Valea_Morilor_-_may_2016_-_04.jpg',
    },
    imageCaption: 'Озеро в парку Valea Morilor',
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        imageCaption: 'Озеро в парке Valea Morilor',
        title: 'Что посмотреть в Кишинёве бесплатно',
        seoTitle: 'Бесплатный Кишинёв',
        excerpt:
          'Парки, скверы, пешеходные улицы и открытые достопримечательности, куда можно пойти без билета — 39 мест в каталоге.',
        body: [
          'Кишинёв хорошо подходит для бесплатных прогулок: почти весь центр — это парки, скверы и открытые публичные пространства, куда не нужно покупать билет. В каталоге отметку «бесплатный вход» имеют 39 мест, и это проверенный признак, а не предположение.',
          'Базовый маршрут выходного дня — Центральный парк «Штефан чел Маре», дальше пешеходная улица Евгения Доги с кофейнями, потом Соборный парк и Триумфальная арка. Всё это в пешей доступности и не стоит ничего.',
          'Если хочется больше природы, идите к Валя Морилор с озером и набережной или к Долине Роз — оба парка большие, с тенистыми аллеями и местами для пикника. Обратите внимание: Дендрарий, несмотря на похожий формат, имеет платный вход (5–10 леев), поэтому в фильтр бесплатных мест он не попадает.',
          'Ниже — несколько таких мест. Полный список — фильтр «Бесплатно» в категориях «Прогулки» и «Чем заняться».',
        ],
      },
      ro: {
        imageCaption: 'Lacul din parcul Valea Morilor',
        title: 'Ce poți vedea gratuit în Chișinău',
        seoTitle: 'Chișinău gratuit',
        excerpt:
          'Parcuri, scuaruri, străzi pietonale și obiective deschise, unde intri fără bilet — 39 de locuri în catalog.',
        body: [
          'Chișinăul se pretează bine plimbărilor gratuite: aproape tot centrul înseamnă parcuri, scuaruri și spații publice deschise, pentru care nu cumperi bilet. În catalog, eticheta „intrare gratuită” o au 39 de locuri, iar aceasta este o informație verificată, nu o presupunere.',
          'Traseul de bază pentru weekend: Parcul Central „Ștefan cel Mare”, apoi strada pietonală Eugen Doga cu cafenelele ei, apoi Grădina Catedralei și Arcul de Triumf. Totul se poate parcurge pe jos și nu costă nimic.',
          'Dacă vrei mai multă natură, mergi la Valea Morilor, cu lacul și faleza, sau la Valea Trandafirilor — ambele parcuri sunt mari, cu alei umbrite și locuri de picnic. Atenție: Grădina Dendrariu, deși seamănă ca format, are intrare cu plată (5–10 lei), deci nu apare în filtrul locurilor gratuite.',
          'Mai jos — câteva astfel de locuri. Lista completă — filtrul „Gratuit” din categoriile „Plimbări” și „Ce poți face”.',
        ],
      },
    },
  },
  {
    id: 'article-24',
    slug: 'with-kids-chisinau',
    title: 'Куди піти з дитиною в Кишиневі',
    seoTitle: 'З дитиною в Кишиневі',
    excerpt:
      'Заклади з дитячою кімнатою й дитячим меню, зоопарк і торгові центри з розвагами — місця, де з дітьми справді раді.',
    body: [
      'Похід у кафе з дитиною залежить не від ввічливості персоналу, а від того, чи є дитині де подітися. Тому в каталозі окремо позначені два різні факти: «дитяча кімната» — виділена ігрова зона, і «дитяче меню» — окремий розділ у меню, а не просто половина дорослої порції.',
      'Мережеві ресторани тут мають перевагу: у частини закладів La Plăcinte, Andy\'s Pizza та Oliva ігрові зони заявлені на власних сайтах, подекуди — ще й аніматори на дні народження. Важливо дивитися саме на конкретну локацію: у тій самій мережі один ресторан має ігрову кімнату, а інший — ні.',
      'На цілий день із дитиною найпростіший план — зоопарк на бульварі Дачія: велика територія, де можна провести кілька годин, і поруч Ботанічний сад. У холодну погоду виручають торгові центри — Atrium і Port Mall у каталозі позначені як придатні для відвідин із дітьми: там є розважальні зони й фудкорти.',
      'Нижче — перевірені варіанти з адресами. Плануючи вихідний, загляньте ще в афішу: дитячі вистави й майстер-класи в Кишиневі бувають щотижня.',
    ],
    category: 'food',
    placeSlugs: ['la-placinte-chisinau', 'oliva-moscova', 'gradina-zoologica-chisinau', 'atrium-albisoara-chisinau'],
    keywords: ['з дитиною Кишинів', 'кафе з дитячою кімнатою', 'дитяче меню Кишинів', 'куди піти з дітьми', 'зоопарк Кишинів'],
    image: '/images/articles/gradina-zoologica-indicator.jpg',
    imageCredit: {
      author: 'Criss90kf',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Zoo_IMG_1305.jpg',
    },
    imageCaption: 'Вказівник у Кишинівському зоопарку',
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        imageCaption: 'Указатель в Кишинёвском зоопарке',
        title: 'Куда пойти с ребёнком в Кишинёве',
        seoTitle: 'С ребёнком в Кишинёве',
        excerpt:
          'Заведения с детской комнатой и детским меню, зоопарк и торговые центры с развлечениями — места, где детям действительно рады.',
        body: [
          'Поход в кафе с ребёнком зависит не от вежливости персонала, а от того, есть ли ребёнку куда деться. Поэтому в каталоге отдельно отмечены два разных факта: «детская комната» — выделенная игровая зона, и «детское меню» — отдельный раздел в меню, а не просто половина взрослой порции.',
          'Сетевые рестораны здесь имеют преимущество: у части заведений La Plăcinte, Andy\'s Pizza и Oliva игровые зоны заявлены на собственных сайтах, кое-где — ещё и аниматоры на дни рождения. Важно смотреть именно на конкретную локацию: в одной и той же сети один ресторан имеет игровую комнату, а другой — нет.',
          'На целый день с ребёнком самый простой план — зоопарк на бульваре Дачия: большая территория, где можно провести несколько часов, и рядом Ботанический сад. В холодную погоду выручают торговые центры — Atrium и Port Mall в каталоге отмечены как подходящие для посещения с детьми: там есть развлекательные зоны и фудкорты.',
          'Ниже — проверенные варианты с адресами. Планируя выходной, загляните ещё в афишу: детские спектакли и мастер-классы в Кишинёве бывают еженедельно.',
        ],
      },
      ro: {
        imageCaption: 'Indicator în Grădina Zoologică din Chișinău',
        title: 'Unde mergi cu copilul în Chișinău',
        seoTitle: 'Cu copilul în Chișinău',
        excerpt:
          'Localuri cu loc de joacă și meniu pentru copii, grădina zoologică și centre comerciale cu distracții — locuri unde copiii chiar sunt bineveniți.',
        body: [
          'O ieșire la cafenea cu un copil nu depinde de amabilitatea personalului, ci de faptul că cel mic are unde să stea. De aceea, în catalog sunt marcate separat două lucruri diferite: „cameră pentru copii” — o zonă de joacă dedicată, și „meniu pentru copii” — o secțiune separată în meniu, nu doar o jumătate de porție de adult.',
          'Restaurantele de rețea au aici un avantaj: o parte dintre localurile La Plăcinte, Andy\'s Pizza și Oliva anunță zone de joacă pe propriile site-uri, iar unele — și animatori pentru aniversări. Contează însă locația concretă: în aceeași rețea, un restaurant are loc de joacă, altul nu.',
          'Pentru o zi întreagă cu copilul, cel mai simplu plan e grădina zoologică de pe bulevardul Dacia: un teritoriu mare, unde poți petrece câteva ore, iar alături se află Grădina Botanică. Pe vreme rece salvează centrele comerciale — Atrium și Port Mall sunt marcate în catalog ca potrivite pentru vizite cu copiii: au zone de divertisment și food court.',
          'Mai jos — variante verificate, cu adrese. Când planifici weekendul, verifică și afișul: spectacole pentru copii și ateliere au loc la Chișinău în fiecare săptămână.',
        ],
      },
    },
  },
  {
    id: 'article-25',
    slug: 'breakfast-chisinau',
    title: 'Де поснідати в Кишиневі',
    seoTitle: 'Сніданки в Кишиневі',
    excerpt:
      'Заклади, у яких сніданок — окремий розділ меню, а не просто кава з круасаном. З адресами й орієнтовними цінами.',
    body: [
      'Снідати поза домом у Кишиневі дешевше, ніж здається: повний сніданок у кавʼярні коштує приблизно стільки ж, скільки обід у бістро. У каталозі позначку «сніданки» мають лише заклади, де це заявлено на власному сайті — зазвичай з окремим розділом меню й часовими рамками.',
      'Тип сніданку варто обрати заздалегідь. Кавʼярні дають класичний формат: яєчня, сирники, тости, кава. Ресторани на кшталт La Plăcinte та Oliva пропонують ситніші страви й відчиняються рано. Є й проміжний варіант — пекарні, де сніданок складається з випічки, зате кава зазвичай дешевша.',
      'Другий критерій — час. Більшість місць подає сніданки до 11:00–12:00, у вихідні трохи довше. Якщо прокидаєтеся пізно, шукайте заклади, де сніданок подають цілий день, або просто дивіться на звичайне меню.',
      'Нижче — кілька перевірених адрес; у картках є графік роботи та орієнтовні ціни з сайтів закладів.',
    ],
    category: 'cafes',
    placeSlugs: ['coffee-molka-chisinau', 'miro-cafe-petru-movila', 'oliva-moscova', 'star-kebab-grigore-vieru'],
    keywords: ['сніданок Кишинів', 'де поснідати', 'кафе зі сніданками', 'ранкова кава Кишинів', 'бранч'],
    image: '/images/articles/ilustratie-mic-dejun.jpg',
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        title: 'Где позавтракать в Кишинёве',
        seoTitle: 'Завтраки в Кишинёве',
        excerpt:
          'Заведения, в которых завтрак — отдельный раздел меню, а не просто кофе с круассаном. С адресами и ориентировочными ценами.',
        body: [
          'Завтракать вне дома в Кишинёве дешевле, чем кажется: полный завтрак в кофейне стоит примерно столько же, сколько обед в бистро. В каталоге отметку «завтраки» имеют только заведения, где это заявлено на собственном сайте — обычно с отдельным разделом меню и временными рамками.',
          'Тип завтрака стоит выбрать заранее. Кофейни дают классический формат: яичница, сырники, тосты, кофе. Рестораны вроде La Plăcinte и Oliva предлагают более сытные блюда и открываются рано. Есть и промежуточный вариант — пекарни, где завтрак состоит из выпечки, зато кофе обычно дешевле.',
          'Второй критерий — время. Большинство мест подаёт завтраки до 11:00–12:00, в выходные чуть дольше. Если просыпаетесь поздно, ищите заведения, где завтрак подают весь день, или просто смотрите на обычное меню.',
          'Ниже — несколько проверенных адресов; в карточках есть график работы и ориентировочные цены с сайтов заведений.',
        ],
      },
      ro: {
        title: 'Unde iei micul dejun în Chișinău',
        seoTitle: 'Mic dejun în Chișinău',
        excerpt:
          'Localuri în care micul dejun e o secțiune separată de meniu, nu doar o cafea cu un croissant. Cu adrese și prețuri orientative.',
        body: [
          'Micul dejun în oraș costă la Chișinău mai puțin decât pare: un mic dejun complet la cafenea costă cam cât un prânz la bistro. În catalog, eticheta „mic dejun” o au doar localurile care anunță acest lucru pe propriul site — de obicei cu o secțiune separată de meniu și un interval orar.',
          'Tipul micului dejun merită ales din timp. Cafenelele oferă formatul clasic: omletă, clătite cu brânză, toast, cafea. Restaurante precum La Plăcinte și Oliva propun preparate mai consistente și se deschid devreme. Există și o variantă intermediară — patiseriile, unde micul dejun înseamnă produse de panificație, în schimb cafeaua e de obicei mai ieftină.',
          'Al doilea criteriu e ora. Majoritatea locurilor servesc micul dejun până la 11:00–12:00, în weekend puțin mai mult. Dacă te trezești târziu, caută localurile care servesc mic dejun toată ziua sau uită-te pur și simplu la meniul obișnuit.',
          'Mai jos — câteva adrese verificate; în carduri găsești programul și prețurile orientative de pe site-urile localurilor.',
        ],
      },
    },
  },
  {
    id: 'article-26',
    slug: 'food-delivery-chisinau',
    title: 'Доставка їжі в Кишиневі: заклади з власною доставкою',
    seoTitle: 'Доставка їжі в Кишиневі',
    excerpt:
      'Піца, суші, бургери й домашня кухня з доставкою — умови й вартість із сайтів самих закладів.',
    body: [
      'Доставка в Кишиневі працює двома способами: через агрегатори та напряму з сайту закладу. Другий варіант зазвичай вигідніший — немає націнки сервісу, а багато ресторанів дають безкоштовну доставку від певної суми.',
      'Типові умови виглядають так: доставка в межах міста коштує 40–60 лей, безкоштовна — від 400–550 лей. Деякі мережі працюють цілодобово, інші приймають замовлення до 22:45–23:00, тож пізно ввечері вибір звужується. У каталозі позначку «доставка» мають 18 закладів — лише ті, хто заявляє власну службу на своєму сайті.',
      'Якщо замовляєте на компанію, зверніть увагу на банкетні та сімейні набори: вони майже завжди вигідніші за ту саму кількість окремих позицій.',
      'Нижче — перевірені заклади з доставкою; у картках є посилання на сайт, де вказані актуальні умови та зона доставки.',
    ],
    category: 'food',
    placeSlugs: ['andys-pizza-moscova', 'esushi-dacia', 'torro-burgers-puskin', 'citypizza-mircea-cel-batran'],
    keywords: ['доставка їжі Кишинів', 'доставка піци Кишинів', 'доставка суші', 'замовити їжу додому', 'доставка цілодобово'],
    image: '/images/articles/ilustratie-livrare.jpg',
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        title: 'Доставка еды в Кишинёве: заведения с собственной доставкой',
        seoTitle: 'Доставка еды в Кишинёве',
        excerpt:
          'Пицца, суши, бургеры и домашняя кухня с доставкой — условия и стоимость с сайтов самих заведений.',
        body: [
          'Доставка в Кишинёве работает двумя способами: через агрегаторы и напрямую с сайта заведения. Второй вариант обычно выгоднее — нет наценки сервиса, а многие рестораны дают бесплатную доставку от определённой суммы.',
          'Типичные условия выглядят так: доставка в пределах города стоит 40–60 леев, бесплатная — от 400–550 леев. Некоторые сети работают круглосуточно, другие принимают заказы до 22:45–23:00, так что поздно вечером выбор сужается. В каталоге отметку «доставка» имеют 18 заведений — только те, кто заявляет собственную службу на своём сайте.',
          'Если заказываете на компанию, обратите внимание на банкетные и семейные наборы: они почти всегда выгоднее того же количества отдельных позиций.',
          'Ниже — проверенные заведения с доставкой; в карточках есть ссылка на сайт, где указаны актуальные условия и зона доставки.',
        ],
      },
      ro: {
        title: 'Livrare de mâncare în Chișinău: localuri cu livrare proprie',
        seoTitle: 'Livrare de mâncare în Chișinău',
        excerpt:
          'Pizza, sushi, burgeri și bucătărie de casă cu livrare — condiții și costuri de pe site-urile localurilor.',
        body: [
          'Livrarea la Chișinău funcționează în două feluri: prin agregatori și direct de pe site-ul localului. A doua variantă e de regulă mai avantajoasă — nu are adaosul serviciului, iar multe restaurante oferă livrare gratuită peste o anumită sumă.',
          'Condițiile tipice arată așa: livrarea în oraș costă 40–60 de lei, iar de la 400–550 de lei devine gratuită. Unele rețele lucrează non-stop, altele primesc comenzi până la 22:45–23:00, așa că seara târziu opțiunile se reduc. În catalog, eticheta „livrare” o au 18 localuri — doar cele care anunță serviciu propriu pe site-ul lor.',
          'Dacă dai comandă pentru un grup, uită-te la platourile de banchet și la seturile de familie: aproape întotdeauna sunt mai avantajoase decât aceleași produse luate separat.',
          'Mai jos — localuri verificate cu livrare; în carduri găsești linkul către site, unde sunt condițiile actuale și zona de livrare.',
        ],
      },
    },
  },
  {
    id: 'article-27',
    slug: 'cheap-eats-chisinau',
    title: 'Де недорого поїсти в Кишиневі',
    seoTitle: 'Недорого поїсти в Кишиневі',
    excerpt:
      'Плацинди, ковриги, піца й домашня кухня в бюджетному сегменті — з орієнтовними цінами з меню закладів.',
    body: [
      'Кишинів — одне з небагатьох європейських міст, де повноцінно пообідати можна за 100–150 лей. Найдешевший сегмент — традиційна молдовська кухня та вулична випічка: плацинда або ковриг коштують у межах 20–50 лей, і цього часто вистачає замість перекусу.',
      'Наступний рівень — сімейні бістро й піцерії з домашньою кухнею: суп, друга страва й компот укладаються приблизно в ту саму сотню. У каталозі ціновий рівень «$» мають 28 закладів, і для багатьох із них є орієнтовні ціни, узяті просто з меню на сайті.',
      'Окремо варто знати про бізнес-ланчі: у низці ресторанів вони коштують 130–150 лей і включають кілька страв, тобто вигідніші за замовлення тих самих позицій окремо. Працюють зазвичай у будні з 11:00 до 16:00.',
      'Нижче — кілька перевірених бюджетних місць. Повний список — фільтр ціни «$» у категорії «Їжа».',
    ],
    category: 'food',
    placeSlugs: ['covrigo-zelinski', 'la-mamuca-stefan-cel-mare', 'citypizza-mircea-cel-batran', 'cafe-mon-ami'],
    keywords: ['недорого поїсти Кишинів', 'дешеве кафе Кишинів', 'бізнес-ланч Кишинів', 'плацинди', 'бюджетний обід'],
    image: '/images/articles/chisinau-dumplings.jpg',
    imageCredit: {
      author: 'MOs810',
      license: 'CC BY 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Cheese_dumplings_Chisinau_(3).jpg',
    },
    imageCaption: 'Галушки із солодким сиром у La Plăcinte, Кишинів',
    publishedAt: '2026-11-10',
    i18n: {
      ru: {
        imageCaption: 'Галушки со сладким творогом в La Plăcinte, Кишинёв',
        title: 'Где недорого поесть в Кишинёве',
        seoTitle: 'Недорого поесть в Кишинёве',
        excerpt:
          'Плацинды, ковриги, пицца и домашняя кухня в бюджетном сегменте — с ориентировочными ценами из меню заведений.',
        body: [
          'Кишинёв — один из немногих европейских городов, где полноценно пообедать можно за 100–150 леев. Самый дешёвый сегмент — традиционная молдавская кухня и уличная выпечка: плацинда или ковриг стоят в пределах 20–50 леев, и этого часто хватает вместо перекуса.',
          'Следующий уровень — семейные бистро и пиццерии с домашней кухней: суп, второе и компот укладываются примерно в ту же сотню. В каталоге ценовой уровень «$» имеют 28 заведений, и для многих из них есть ориентировочные цены, взятые прямо из меню на сайте.',
          'Отдельно стоит знать о бизнес-ланчах: в ряде ресторанов они стоят 130–150 леев и включают несколько блюд, то есть выгоднее заказа тех же позиций отдельно. Работают обычно в будни с 11:00 до 16:00.',
          'Ниже — несколько проверенных бюджетных мест. Полный список — фильтр цены «$» в категории «Еда».',
        ],
      },
      ro: {
        imageCaption: 'Colțunași cu brânză dulce la La Plăcinte, Chișinău',
        title: 'Unde mănânci ieftin în Chișinău',
        seoTitle: 'Mâncare ieftină în Chișinău',
        excerpt:
          'Plăcinte, covrigi, pizza și bucătărie de casă în segmentul accesibil — cu prețuri orientative din meniurile localurilor.',
        body: [
          'Chișinăul e unul dintre puținele orașe europene unde poți lua un prânz complet cu 100–150 de lei. Segmentul cel mai ieftin îl reprezintă bucătăria tradițională moldovenească și patiseria stradală: o plăcintă sau un covrig costă între 20 și 50 de lei, iar de multe ori asta ține loc de gustare.',
          'Nivelul următor sunt bistrourile de familie și pizzeriile cu bucătărie de casă: o supă, un fel principal și o compoziție se încadrează cam în aceeași sută. În catalog, nivelul de preț „$” îl au 28 de localuri, iar pentru multe dintre ele există prețuri orientative, luate direct din meniul de pe site.',
          'Merită știut și despre business lunch: în mai multe restaurante costă 130–150 de lei și include câteva feluri, deci e mai avantajos decât aceleași preparate comandate separat. De obicei funcționează în zilele lucrătoare, între 11:00 și 16:00.',
          'Mai jos — câteva locuri accesibile și verificate. Lista completă — filtrul de preț „$” din categoria „Mâncare”.',
        ],
      },
    },
  },
  {
    id: 'article-28',
    slug: 'indoor-chisinau-winter',
    title: 'Куди піти в Кишиневі, коли холодно: музеї, театри й концертні зали',
    seoTitle: 'Куди піти в Кишиневі взимку',
    excerpt:
      'Листопад і грудень у Кишиневі — сезон, коли план «просто погуляти» не працює. Як вибрати музей, театр чи концертний зал під свій вечір.',
    body: [
      'З середини листопада до кінця зими головне питання в Кишиневі — не «куди піти», а «куди піти так, щоб не змокнути й не змерзнути». Добра новина в тому, що майже вся культурна інфраструктура міста сконцентрована в центрі, у межах пішої відстані від бульвару Штефан чел Маре: музей, театр і концертний зал можуть виявитися в трьох кварталах один від одного.',
      'Музеї — найгнучкіший варіант: вони не вимагають планувати вечір заздалегідь і підходять і для години між справами, і для повноцінного походу з дітьми. Державні музеї в Кишиневі недорогі, але в них зазвичай один вихідний на тижні й каса закривається раніше за самі зали — тож графік варто звірити перед виходом, а не на місці. Якщо йдете з дітьми, дивіться не на розмір колекції, а на те, чи є в музеї щось «велике й помітне»: один вражаючий експонат утримує увагу краще, ніж десять залів живопису.',
      'Театр і концертний зал працюють інакше: тут потрібно подивитися афішу й купити квиток заздалегідь, зате вечір уже спланований за вас. Варто знати дві практичні речі. Перша: вистави в Кишиневі починаються рано — найчастіше о 18:00 або 18:30, а не о 19:00, як можна звикнути в інших містах. Друга: у Національному театрі опери та балету діє вікове обмеження — дітей до 7 років на вечірні вистави не пускають, тому для сімейного походу шукайте окремі денні покази. Репертуар у театрах тримається місяцями, тож ту саму постановку майже завжди можна зловити ще раз.',
      'Окремий зимовий сюжет — грудень. Це єдиний місяць, коли афіша в Кишиневі справді щільна: колядкові концерти, різдвяні програми, балетна класика й ярмарки йдуть майже щодня, і квитки на найпопулярніші події розходяться за кілька тижнів. Якщо хочете на щось конкретне в грудні — дивіться афішу вже в листопаді.',
      'Нижче — кілька місць із каталогу, з яких можна почати. Повний список музеїв, театрів, кінотеатрів і творчих просторів із адресами та графіком — у категорії «Чим зайнятися»; актуальні дати конкретних вистав і концертів — у розділі «Події».',
    ],
    category: 'activities',
    placeSlugs: [
      'muzeul-national-arta',
      'muzeul-national-de-istorie-chisinau',
      'muzeul-etnografie-istorie-naturala',
      'teatrul-national-mihai-eminescu',
      'sala-cu-orga',
    ],
    keywords: [
      'куди піти в Кишиневі взимку',
      'музеї Кишинева',
      'театри Кишинева',
      'куди піти в погану погоду',
      'Кишинів у грудні',
    ],
    image: '/images/articles/muzeul-etnografie-chisinau.jpg',
    imageCredit: {
      author: 'Diego Delso',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Museo_nacional_de_etnograf%C3%ADa_e_historia_natural,_Chisin%C3%A1u,_Moldavia,_2023-11-03,_DD_57.jpg',
    },
    imageCaption: 'Національний музей етнографії та природничої історії',
    publishedAt: '2026-11-20',
    i18n: {
      ru: {
        imageCaption: 'Национальный музей этнографии и естественной истории',
        title: 'Куда пойти в Кишинёве, когда холодно: музеи, театры и концертные залы',
        seoTitle: 'Куда пойти в Кишинёве зимой',
        excerpt:
          'Ноябрь и декабрь в Кишинёве — сезон, когда план «просто погулять» не работает. Как выбрать музей, театр или концертный зал под свой вечер.',
        body: [
          'С середины ноября и до конца зимы главный вопрос в Кишинёве — не «куда пойти», а «куда пойти так, чтобы не промокнуть и не замёрзнуть». Хорошая новость в том, что почти вся культурная инфраструктура города сосредоточена в центре, в пешей доступности от бульвара Штефан чел Маре: музей, театр и концертный зал могут оказаться в трёх кварталах друг от друга.',
          'Музеи — самый гибкий вариант: они не требуют планировать вечер заранее и подходят и для часа между делами, и для полноценного похода с детьми. Государственные музеи в Кишинёве недорогие, но у них обычно один выходной в неделю, а касса закрывается раньше самих залов — так что график стоит сверить перед выходом, а не на месте. Если идёте с детьми, смотрите не на размер коллекции, а на то, есть ли в музее что-то «большое и заметное»: один впечатляющий экспонат держит внимание лучше, чем десять залов живописи.',
          'Театр и концертный зал работают иначе: здесь нужно посмотреть афишу и купить билет заранее, зато вечер уже спланирован за вас. Стоит знать две практические вещи. Первая: спектакли в Кишинёве начинаются рано — чаще всего в 18:00 или 18:30, а не в 19:00, как можно привыкнуть в других городах. Вторая: в Национальном театре оперы и балета действует возрастное ограничение — детей до 7 лет на вечерние спектакли не пускают, поэтому для семейного похода ищите отдельные дневные показы. Репертуар в театрах держится месяцами, так что ту же постановку почти всегда можно поймать ещё раз.',
          'Отдельный зимний сюжет — декабрь. Это единственный месяц, когда афиша в Кишинёве действительно плотная: колядочные концерты, рождественские программы, балетная классика и ярмарки идут почти каждый день, а билеты на самые популярные события расходятся за несколько недель. Если хотите на что-то конкретное в декабре — смотрите афишу уже в ноябре.',
          'Ниже — несколько мест из каталога, с которых можно начать. Полный список музеев, театров, кинотеатров и творческих пространств с адресами и графиком — в категории «Чем заняться»; актуальные даты конкретных спектаклей и концертов — в разделе «События».',
        ],
      },
      ro: {
        imageCaption: 'Muzeul Național de Etnografie și Istorie Naturală',
        title: 'Unde mergi în Chișinău când e frig: muzee, teatre și săli de concert',
        seoTitle: 'Unde mergi în Chișinău iarna',
        excerpt:
          'Noiembrie și decembrie în Chișinău sunt sezonul în care planul „ieșim pur și simplu la plimbare” nu mai funcționează. Cum alegi un muzeu, un teatru sau o sală de concert.',
        body: [
          'De la mijlocul lui noiembrie și până la sfârșitul iernii, întrebarea principală în Chișinău nu e „unde mergem”, ci „unde mergem ca să nu ne udăm și să nu înghețăm”. Vestea bună e că aproape toată infrastructura culturală a orașului e concentrată în centru, la câțiva pași de bulevardul Ștefan cel Mare: muzeul, teatrul și sala de concert pot fi la trei străzi una de alta.',
          'Muzeele sunt varianta cea mai flexibilă: nu cer să-ți planifici seara din timp și se potrivesc deopotrivă pentru o oră între două treburi și pentru o ieșire în toată regula cu copiii. Muzeele de stat din Chișinău sunt ieftine, dar au de obicei o zi liberă pe săptămână, iar casa se închide mai devreme decât sălile — așa că merită să verifici programul înainte de a pleca, nu la fața locului. Dacă mergi cu copiii, uită-te nu la mărimea colecției, ci dacă muzeul are ceva „mare și vizibil”: un singur exponat impresionant ține atenția mai bine decât zece săli de pictură.',
          'Teatrul și sala de concert funcționează altfel: aici trebuie să te uiți la afiș și să cumperi biletul din timp, în schimb seara e deja planificată pentru tine. Două lucruri practice merită știute. Primul: spectacolele în Chișinău încep devreme — cel mai des la 18:00 sau 18:30, nu la 19:00, cum te-ai putea obișnui în alte orașe. Al doilea: la Teatrul Național de Operă și Balet există o limită de vârstă — copiii sub 7 ani nu sunt lăsați la spectacolele de seară, așa că pentru o ieșire de familie caută reprezentațiile de zi. Repertoriul teatrelor se menține luni întregi, deci același spectacol poate fi prins aproape sigur și altă dată.',
          'Un capitol de iarnă aparte este decembrie. E singura lună în care afișul Chișinăului e într-adevăr dens: concerte de colinde, programe de Crăciun, balet clasic și târguri se țin aproape zilnic, iar biletele la cele mai căutate evenimente se epuizează cu săptămâni înainte. Dacă vrei la ceva anume în decembrie — uită-te la afiș încă din noiembrie.',
          'Mai jos — câteva locuri din catalog de la care poți începe. Lista completă de muzee, teatre, cinematografe și spații creative, cu adrese și program — în categoria „Ce poți face”; datele actuale ale spectacolelor și concertelor — în secțiunea „Evenimente”.',
        ],
      },
    },
  },
  {
    id: 'article-29',
    slug: 'winter-walks-chisinau',
    title: 'Прогулянки Кишиневом узимку: куди піти, коли холодно і рано темніє',
    seoTitle: 'Зимові прогулянки Кишиневом',
    excerpt:
      'У грудні темніє близько пів на пʼяту, а гуляти все одно хочеться. Як вибрати маршрут: освітлений центр, парк у долині чи лісопарк на околиці.',
    body: [
      'Зима в Кишиневі не скасовує прогулянки — вона їх скорочує. Головне обмеження тут не холод, а світло: у середині грудня темніє вже близько пів на пʼяту, і це значить, що прогулянка буває або денною, або центральною й освітленою. Майже всі інші рішення випливають із цього одного.',
      'Якщо вільна лише година після роботи, найкращий вибір — центр. Пішохідні вулиці, центральні парки й сквери освітлені, там завжди є люди, а головне — за кілька кроків завжди знайдеться кавʼярня, музей чи театр. Це важливіше, ніж здається: узимку прогулянку рятує можливість зайти погрітися, не завершуючи її. Центр Кишинева до того ж компактний — кілька парків і скверів легко складаються в один маршрут, не виходячи за межі пішої відстані.',
      'Для довгої прогулянки світлим днем краще підходять великі парки, але тут діє окреме зимове правило. Після снігу чи відлиги асфальтовані алеї та набережні в парках, що лежать у долинах, значно комфортніші за ґрунтові стежки на схилах. Парки й оглядові точки на пагорбах дають найкращі види на місто, але сходи та спуски там слизькі — це той випадок, коли взуття визначає маршрут більше, ніж бажання.',
      'Лісопарки — найтихіший варіант, і особливо гарні вони в ясний морозний день, коли в центрі людно, а тут майже нікого. Але вони на околицях і без освітлення, тож такий маршрут планують на першу половину дня й розраховують повернутися до сутінків. А в по-справжньому погану погоду — дощ, вітер, сльота — прогулянка просто програє: тоді логічніше дивитися зимовий гід по музеях і театрах.',
      'Нижче — кілька місць із каталогу, з яких можна почати, від центральних парків до лісопарку. Повний список маршрутів, парків і скверів із адресами — у категорії «Прогулянки».',
    ],
    category: 'walks',
    placeSlugs: [
      'gradina-publica-stefan-cel-mare',
      'strada-eugen-doga-chisinau',
      'gradina-catedralei',
      'parcul-valea-morilor-chisinau',
      'padurea-parc-riscani',
    ],
    keywords: [
      'зимові прогулянки Кишинів',
      'куди погуляти в Кишиневі взимку',
      'парки Кишинева взимку',
      'прогулянка центром Кишинева',
      'Кишинів у грудні',
    ],
    image: '/images/articles/lac-inghetat-riscani.jpg',
    imageCredit: {
      author: 'Iurieph',
      license: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:Frozen_Lake_Nr1_of_Dumitru_Rascanu_park_04.jpg',
    },
    imageCaption: 'Замерзле озеро в парку Ришкань, січень 2024',
    publishedAt: '2026-11-24',
    i18n: {
      ru: {
        imageCaption: 'Замёрзшее озеро в парке Рышкань, январь 2024',
        title: 'Прогулки по Кишинёву зимой: куда пойти, когда холодно и рано темнеет',
        seoTitle: 'Зимние прогулки по Кишинёву',
        excerpt:
          'В декабре темнеет около половины пятого, а гулять всё равно хочется. Как выбрать маршрут: освещённый центр, парк в долине или лесопарк на окраине.',
        body: [
          'Зима в Кишинёве не отменяет прогулки — она их сокращает. Главное ограничение здесь не холод, а свет: в середине декабря темнеет уже около половины пятого, и это значит, что прогулка бывает либо дневной, либо центральной и освещённой. Почти все остальные решения вытекают из этого одного.',
          'Если свободен только час после работы, лучший выбор — центр. Пешеходные улицы, центральные парки и скверы освещены, там всегда есть люди, а главное — в нескольких шагах всегда найдётся кофейня, музей или театр. Это важнее, чем кажется: зимой прогулку спасает возможность зайти погреться, не заканчивая её. Центр Кишинёва к тому же компактный — несколько парков и скверов легко складываются в один маршрут, не выходя за пределы пешей доступности.',
          'Для долгой прогулки светлым днём лучше подходят большие парки, но здесь действует отдельное зимнее правило. После снега или оттепели асфальтированные аллеи и набережные в парках, лежащих в долинах, значительно комфортнее грунтовых тропинок на склонах. Парки и смотровые точки на холмах дают лучшие виды на город, но лестницы и спуски там скользкие — это тот случай, когда обувь определяет маршрут больше, чем желание.',
          'Лесопарки — самый тихий вариант, и особенно хороши они в ясный морозный день, когда в центре людно, а здесь почти никого. Но они на окраинах и без освещения, так что такой маршрут планируют на первую половину дня и рассчитывают вернуться до сумерек. А в по-настоящему плохую погоду — дождь, ветер, слякоть — прогулка просто проигрывает: тогда логичнее смотреть зимний гид по музеям и театрам.',
          'Ниже — несколько мест из каталога, с которых можно начать, от центральных парков до лесопарка. Полный список маршрутов, парков и скверов с адресами — в категории «Прогулки».',
        ],
      },
      ro: {
        imageCaption: 'Lacul înghețat din parcul Râșcani, ianuarie 2024',
        title: 'Plimbări prin Chișinău iarna: unde mergi când e frig și se întunecă devreme',
        seoTitle: 'Plimbări de iarnă prin Chișinău',
        excerpt:
          'În decembrie se întunecă pe la patru și jumătate, dar tot ai chef de o plimbare. Cum alegi traseul: centrul iluminat, un parc din vale sau o pădure-parc de la margine.',
        body: [
          'Iarna nu anulează plimbările în Chișinău — le scurtează. Constrângerea principală nu e frigul, ci lumina: la mijlocul lui decembrie se întunecă deja pe la patru și jumătate, iar asta înseamnă că o plimbare e fie de zi, fie prin centru și pe iluminat. Aproape toate celelalte decizii decurg din aceasta.',
          'Dacă ai liber doar o oră după muncă, cea mai bună alegere e centrul. Străzile pietonale, parcurile și scuarurile centrale sunt iluminate, acolo e mereu lume și, cel mai important, la câțiva pași găsești oricând o cafenea, un muzeu sau un teatru. Asta contează mai mult decât pare: iarna, plimbarea e salvată de posibilitatea de a intra la căldură fără să o închei. Centrul Chișinăului e, în plus, compact — câteva parcuri și scuaruri se leagă ușor într-un singur traseu, fără să ieși din raza de mers pe jos.',
          'Pentru o plimbare lungă, pe lumină, sunt mai potrivite parcurile mari, dar aici intervine o regulă de iarnă separată. După ninsoare sau dezgheț, aleile asfaltate și falezele din parcurile aflate în vale sunt mult mai comode decât potecile de pământ de pe pante. Parcurile și punctele de belvedere de pe dealuri oferă cele mai bune priveliști asupra orașului, însă scările și coborârile devin alunecoase — e cazul în care încălțămintea decide traseul mai mult decât dorința.',
          'Pădurile-parc sunt varianta cea mai liniștită și arată deosebit de bine într-o zi senină și geroasă, când în centru e aglomerat, iar aici nu e aproape nimeni. Dar se află la marginea orașului și nu au iluminat, așa că un asemenea traseu se planifică pentru prima parte a zilei, cu gândul să te întorci înainte de crepuscul. Iar pe vreme chiar urâtă — ploaie, vânt, lapoviță — plimbarea pierde pur și simplu: atunci are mai mult sens ghidul de iarnă prin muzee și teatre.',
          'Mai jos — câteva locuri din catalog de la care poți începe, de la parcurile centrale până la o pădure-parc. Lista completă de trasee, parcuri și scuaruri, cu adrese — în categoria „Plimbări”.',
        ],
      },
    },
  },
  {
    id: 'article-30',
    slug: 'moldox-2026-chisinau',
    title: 'MOLDOX 2026 у Кишиневі: фестиваль документального кіно 25–29 листопада',
    seoTitle: 'MOLDOX 2026 у Кишиневі',
    excerpt:
      'П’ять днів документального кіно в Cineplex Loteanu: близько 50 фільмів, ретроспектива Аньєс Варда і дискусії. Розклад, фестивальний пас, ціни.',
    body: [
      'З 25 до 29 листопада 2026 року в кінотеатрі Cineplex Loteanu (бул. Штефан чел Маре, 103) проходить XI Міжнародний фестиваль документального кіно MOLDOX. Тема цьогорічного випуску — «Coexist?»: про те, як різні люди й спільноти вживаються в спільному просторі.',
      'У програмі близько 50 фільмів — міжнародних і молдовських, зокрема стрічки з відбірок Sundance і Сан-Себастьяна. Окремий блок — ретроспектива Аньєс Варда, класикині документального кіно. Крім показів, фестиваль проводить дискусії після сеансів і освітню платформу MOLDOX Lab для молодих авторів.',
      'Квитки: фестивальний пас на весь фестиваль коштує 700 лей і продається на unde.io, окремі покази — приблизно 80–150 лей, кожен фільм має свою сторінку. Церемонії відкриття й закриття — за запрошеннями, а публічні дискусії та шкільні покази безкоштовні.',
      'Кінотеатр розташований у центрі, за кілька хвилин пішки від бульвару Штефан чел Маре, тож між сеансами легко вийти на каву. Повна афіша інших подій міста — у розділі «Події».',
    ],
    category: 'activities',
    placeSlugs: ['odeon-eminescu', 'poetry-coffeeshop-julius-meinl', 'la-mamuca-stefan-cel-mare'],
    keywords: ['MOLDOX 2026', 'документальне кіно Кишинів', 'фестиваль кіно', 'Cineplex Loteanu'],
    image: '/images/articles/ilustratie-cinema.jpg',
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: 'MOLDOX 2026 в Кишинёве: фестиваль документального кино 25–29 ноября',
        seoTitle: 'MOLDOX 2026 в Кишинёве',
        excerpt:
          'Пять дней документального кино в Cineplex Loteanu: около 50 фильмов, ретроспектива Аньес Варда и дискуссии. Расписание, фестивальный пас, цены.',
        body: [
          'С 25 по 29 ноября 2026 года в кинотеатре Cineplex Loteanu (бул. Штефан чел Маре, 103) проходит XI Международный фестиваль документального кино MOLDOX. Тема нынешнего выпуска — «Coexist?»: о том, как разные люди и сообщества уживаются в общем пространстве.',
          'В программе около 50 фильмов — международных и молдавских, в том числе ленты из отборов Sundance и Сан-Себастьяна. Отдельный блок — ретроспектива Аньес Варда, классика документального кино. Кроме показов, фестиваль проводит дискуссии после сеансов и образовательную платформу MOLDOX Lab для молодых авторов.',
          'Билеты: фестивальный пас на весь фестиваль стоит 700 леев и продаётся на unde.io, отдельные показы — примерно 80–150 леев, у каждого фильма своя страница. Церемонии открытия и закрытия — по приглашениям, а публичные дискуссии и школьные показы бесплатны.',
          'Кинотеатр находится в центре, в нескольких минутах пешком от бульвара Штефан чел Маре, так что между сеансами легко выйти на кофе. Полная афиша других событий города — в разделе «События».',
        ],
      },
      ro: {
        title: 'MOLDOX 2026 la Chișinău: festivalul de film documentar, 25–29 noiembrie',
        seoTitle: 'MOLDOX 2026 la Chișinău',
        excerpt:
          'Cinci zile de film documentar la Cineplex Loteanu: circa 50 de filme, o retrospectivă Agnès Varda și dezbateri. Program, abonament, prețuri.',
        body: [
          'Între 25 și 29 noiembrie 2026, la Cineplex Loteanu (bd. Ștefan cel Mare 103) are loc ediția a XI-a a Festivalului Internațional de Film Documentar MOLDOX. Tema acestei ediții este „Coexist?” — despre felul în care oameni și comunități diferite conviețuiesc în același spațiu.',
          'Programul cuprinde circa 50 de filme, internaționale și moldovenești, inclusiv titluri din selecțiile Sundance și San Sebastián. Un segment separat este retrospectiva Agnès Varda, o clasică a filmului documentar. Pe lângă proiecții, festivalul organizează dezbateri după filme și platforma educațională MOLDOX Lab pentru autori tineri.',
          'Bilete: abonamentul pentru tot festivalul costă 700 de lei și se vinde pe unde.io, iar proiecțiile individuale — aproximativ 80–150 de lei, fiecare film având pagina sa. Ceremoniile de deschidere și închidere sunt cu invitație, iar dezbaterile publice și proiecțiile școlare sunt gratuite.',
          'Cinematograful e în centru, la câteva minute de mers pe jos de bulevardul Ștefan cel Mare, așa că între proiecții poți ieși la o cafea. Afișul complet al orașului — în secțiunea „Evenimente”.',
        ],
      },
    },
  },
  {
    id: 'article-31',
    slug: 'moneda-expozitie-chisinau-2026',
    title: 'Виставка «MONEDA» в Національному музеї історії: понад 300 монет',
    seoTitle: 'Виставка «MONEDA» в Кишиневі',
    excerpt:
      'Золото часів Александра Македонського, срібло античного Тіраса й реконструкція монетного двору — з 26 листопада до кінця лютого.',
    body: [
      'З 26 листопада 2026 року до 28 лютого 2027-го в Національному музеї історії Молдови (вул. 31 Серпня 1989, 121A) працює виставка «MONEDA. Метаморфози грошей у просторі й часі». Вернісаж — 26 листопада о 15:00.',
      'В експозиції понад 300 монет, які охоплюють більше двох тисяч років: античність, часи Золотої Орди, Земля Молдовська й сучасна епоха. Найцінніші експонати — золоті монети часів Александра Македонського та срібні монети античного Тіраса: їх уперше за десятиліття показують публіці. У залі також є реконструкція монетного двору й інтерактивна вікторина, тож дітям там не нудно.',
      'Виставку підготували разом із колекціонером Ігорем Нісенбоймом і Національним музеєм етнографії та природної історії. Квиток — 50 лей, пенсіонерам і студентам 20, дітям 10. Музей працює з 10:00 до 17:00, понеділок — вихідний.',
      'Поруч, у тому ж музеї, триває довга експозиція артефактів культури Кукутень–Трипілля, тож за один візит можна подивитися обидві. Музей стоїть у центрі, за квартал від пішохідної вулиці Євгена Доги.',
    ],
    category: 'activities',
    placeSlugs: ['muzeul-national-de-istorie-chisinau', 'coffee-molka-chisinau', 'strada-eugen-doga-chisinau'],
    eventSlug: 'moneda-muzeul-istorie-2026',
    keywords: ['виставка MONEDA', 'музей історії Кишинів', 'монети', 'виставки Кишинева', 'куди піти з дітьми'],
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: 'Выставка «MONEDA» в Национальном музее истории: больше 300 монет',
        seoTitle: 'Выставка «MONEDA» в Кишинёве',
        excerpt:
          'Золото времён Александра Македонского, серебро античного Тираса и реконструкция монетного двора — с 26 ноября до конца февраля.',
        body: [
          'С 26 ноября 2026 года до 28 февраля 2027-го в Национальном музее истории Молдовы (ул. 31 августа 1989, 121А) работает выставка «MONEDA. Метаморфозы денег в пространстве и времени». Вернисаж — 26 ноября в 15:00.',
          'В экспозиции больше 300 монет, охватывающих свыше двух тысяч лет: античность, времена Золотой Орды, Земля Молдавская и современная эпоха. Самые ценные экспонаты — золотые монеты времён Александра Македонского и серебряные монеты античного Тираса: их впервые за десятилетия показывают публике. В зале есть и реконструкция монетного двора с интерактивной викториной, так что детям там не скучно.',
          'Выставку подготовили вместе с коллекционером Игорем Нисенбоймом и Национальным музеем этнографии и природной истории. Билет — 50 леев, пенсионерам и студентам 20, детям 10. Музей работает с 10:00 до 17:00, понедельник — выходной.',
          'Рядом, в том же музее, идёт длительная экспозиция артефактов культуры Кукутень–Триполье, так что за один визит можно посмотреть обе. Музей стоит в центре, в квартале от пешеходной улицы Евгения Доги.',
        ],
      },
      ro: {
        title: 'Expoziția „MONEDA” la Muzeul Național de Istorie: peste 300 de monede',
        seoTitle: 'Expoziția „MONEDA” la Chișinău',
        excerpt:
          'Aur din vremea lui Alexandru cel Mare, argint din cetatea Tyras și o reconstituire de monetărie — din 26 noiembrie până la sfârșitul lui februarie.',
        body: [
          'Din 26 noiembrie 2026 până pe 28 februarie 2027, la Muzeul Național de Istorie a Moldovei (str. 31 August 1989, 121A) este deschisă expoziția „MONEDA. Metamorfoza banilor în spațiu și timp”. Vernisajul — 26 noiembrie, ora 15:00.',
          'Expoziția cuprinde peste 300 de monede care acoperă mai bine de două milenii: Antichitatea, perioada Hoardei de Aur, Țara Moldovei și epoca modernă. Cele mai valoroase exponate sunt monedele de aur din vremea lui Alexandru cel Mare și monedele de argint ale cetății antice Tyras, expuse public pentru prima dată după decenii. În sală se află și o reconstituire a unei monetării, cu un test interactiv — deci copiii nu se plictisesc.',
          'Expoziția a fost realizată împreună cu colecționarul Igor Nisenboim și Muzeul Național de Etnografie și Istorie Naturală. Biletul costă 50 de lei, 20 pentru pensionari și studenți, 10 pentru copii. Muzeul e deschis între 10:00 și 17:00, luni fiind zi liberă.',
          'În același muzeu continuă și expoziția de lungă durată cu artefacte Cucuteni–Trypillia, așa că le poți vedea pe amândouă într-o singură vizită. Muzeul se află în centru, la un cvartal de strada pietonală Eugen Doga.',
        ],
      },
    },
  },
  {
    id: 'article-32',
    slug: 'chefs-forum-moldova-2026',
    title: 'Chef’s Forum Moldova 2026: гастрономічний форум 28 листопада',
    seoTitle: 'Chef’s Forum Moldova 2026',
    excerpt:
      'Цілий день доповідей і дискусій для шеф-кухарів і власників закладів у Chișinău Arena. Програма, формати участі, ціни.',
    body: [
      '28 листопада 2026 року в Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) відбудеться друга едиція Chef’s Forum Moldova — професійного гастрономічного форуму. Програма триває цілий день, з 09:00 до 18:00.',
      'Формат — доповіді й дискусії про високу кухню як бізнес: для шеф-кухарів, власників ресторанів і всіх, хто працює в HoReCa. Це не фестиваль їжі для широкої публіки, а галузева подія, де обговорюють собівартість, меню, роботу команди й те, куди рухається ресторанний ринок Молдови.',
      'Квитки коштують від 1000 до 3600 лей залежно від пакета: є стандартні, VIP і групові на трьох — останні вигідніші, якщо йдете командою закладу.',
      'Якщо ви з ресторанного боку, після форуму логічно подивитися, як виглядає кишинівський ринок зсередини: у нашому каталозі 137 перевірених закладів із цінами й особливостями, узятими з їхніх власних сайтів.',
    ],
    category: 'activities',
    placeSlugs: ['fuior-gourmet-chisinau', 'oliva-moscova', 'tiflis-studentilor'],
    keywords: ['Chefs Forum Moldova', 'гастрономічний форум Кишинів', 'HoReCa Молдова', 'подія для рестораторів'],
    image: '/images/articles/chisinau-arena-exterior.jpg',
    imageCredit: {
      author: 'Melange',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Arena_Chi%C8%99in%C4%83u_3.jpg',
    },
    imageCaption: 'Chișinău Arena, де проходить подія',
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        imageCaption: 'Chișinău Arena, где проходит событие',
        title: 'Chef’s Forum Moldova 2026: гастрономический форум 28 ноября',
        seoTitle: 'Chef’s Forum Moldova 2026',
        excerpt:
          'Целый день докладов и дискуссий для шеф-поваров и владельцев заведений в Chișinău Arena. Программа, форматы участия, цены.',
        body: [
          '28 ноября 2026 года в Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) пройдёт вторая эдиция Chef’s Forum Moldova — профессионального гастрономического форума. Программа идёт целый день, с 09:00 до 18:00.',
          'Формат — доклады и дискуссии о высокой кухне как бизнесе: для шеф-поваров, владельцев ресторанов и всех, кто работает в HoReCa. Это не фестиваль еды для широкой публики, а отраслевое событие, где обсуждают себестоимость, меню, работу команды и то, куда движется ресторанный рынок Молдовы.',
          'Билеты стоят от 1000 до 3600 леев в зависимости от пакета: есть стандартные, VIP и групповые на троих — последние выгоднее, если идёте командой заведения.',
          'Если вы с ресторанной стороны, после форума логично посмотреть, как выглядит кишинёвский рынок изнутри: в нашем каталоге 137 проверенных заведений с ценами и особенностями, взятыми с их собственных сайтов.',
        ],
      },
      ro: {
        imageCaption: 'Chișinău Arena, unde are loc evenimentul',
        title: 'Chef’s Forum Moldova 2026: forum gastronomic pe 28 noiembrie',
        seoTitle: 'Chef’s Forum Moldova 2026',
        excerpt:
          'O zi întreagă de prezentări și discuții pentru bucătari-șefi și patroni de localuri, la Chișinău Arena. Program, pachete, prețuri.',
        body: [
          'Pe 28 noiembrie 2026, la Chișinău Arena (Calea Orheiului 130, Stăuceni) are loc a doua ediție a Chef’s Forum Moldova — forum gastronomic profesionist. Programul se desfășoară pe parcursul întregii zile, de la 09:00 la 18:00.',
          'Formatul înseamnă prezentări și discuții despre bucătăria fină ca afacere: pentru bucătari-șefi, patroni de restaurante și toți cei care lucrează în HoReCa. Nu este un festival de mâncare pentru publicul larg, ci un eveniment de industrie, unde se discută costuri, meniuri, munca în echipă și direcția pieței restaurantelor din Moldova.',
          'Biletele costă între 1000 și 3600 de lei, în funcție de pachet: există variante standard, VIP și de grup, pentru trei persoane — ultimele sunt mai avantajoase dacă mergeți cu echipa localului.',
          'Dacă lucrezi în domeniu, după forum merită să vezi cum arată piața chișinăuiană din interior: catalogul nostru are 137 de localuri verificate, cu prețuri și facilități luate de pe site-urile lor.',
        ],
      },
    },
  },
  {
    id: 'article-33',
    slug: 'k-pop-forever-chisinau-2026',
    title: 'K-POP FOREVER у Кишиневі 3 грудня: шоу корейських хітів',
    seoTitle: 'K-POP FOREVER у Кишиневі',
    excerpt:
      'BTS, BLACKPINK, TWICE та інші хіти к-попу в Chișinău Arena. Дата, час, ціни на квитки.',
    body: [
      '3 грудня 2026 року о 19:30 у Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) відбудеться шоу K-POP FOREVER — програма, зібрана з головних хітів корейської поп-сцени.',
      'У сет-листі — BTS, BLACKPINK, TWICE, MELOMANCE, а також HUNTR/X і SAJA BOYS. Проєкт уже відіграв Дублін, Корк і Белфаст, тож до Кишинева приїжджає з обкатаною програмою. Формат — концерт-шоу з хореографією, а не виступ самих корейських гуртів: це варто розуміти, купуючи квиток.',
      'Квитки коштують від 900 до 1800 лей залежно від сектора. Chișinău Arena розташована за містом, у Стеучень, тож варто закласти час на дорогу — громадським транспортом це близько 30–40 хвилин від центру.',
      'У грудні в Chișinău Arena ще кілька великих подій: Ion Paladi з колядками 12 грудня і китайський цирк «Zensation» 22 грудня. Усі дати — в розділі «Події».',
    ],
    category: 'activities',
    placeSlugs: ['malldova-shopping-center', 'oliva-moscova', 'andys-pizza-moscova'],
    keywords: ['K-POP Кишинів', 'K-POP FOREVER', 'концерт Chișinău Arena', 'корейська музика'],
    image: '/images/articles/ilustratie-k-pop.jpg',
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: 'K-POP FOREVER в Кишинёве 3 декабря: шоу корейских хитов',
        seoTitle: 'K-POP FOREVER в Кишинёве',
        excerpt:
          'BTS, BLACKPINK, TWICE и другие хиты к-попа в Chișinău Arena. Дата, время, цены на билеты.',
        body: [
          '3 декабря 2026 года в 19:30 в Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) пройдёт шоу K-POP FOREVER — программа, собранная из главных хитов корейской поп-сцены.',
          'В сет-листе — BTS, BLACKPINK, TWICE, MELOMANCE, а также HUNTR/X и SAJA BOYS. Проект уже отыграл Дублин, Корк и Белфаст, так что в Кишинёв приезжает с обкатанной программой. Формат — концерт-шоу с хореографией, а не выступление самих корейских групп: это стоит понимать, покупая билет.',
          'Билеты стоят от 900 до 1800 леев в зависимости от сектора. Chișinău Arena находится за городом, в Стэучень, так что стоит заложить время на дорогу — общественным транспортом это около 30–40 минут от центра.',
          'В декабре в Chișinău Arena ещё несколько крупных событий: Ion Paladi с колядками 12 декабря и китайский цирк «Zensation» 22 декабря. Все даты — в разделе «События».',
        ],
      },
      ro: {
        title: 'K-POP FOREVER la Chișinău pe 3 decembrie: show cu hituri coreene',
        seoTitle: 'K-POP FOREVER la Chișinău',
        excerpt:
          'BTS, BLACKPINK, TWICE și alte hituri K-pop la Chișinău Arena. Data, ora, prețurile biletelor.',
        body: [
          'Pe 3 decembrie 2026, de la ora 19:30, la Chișinău Arena (Calea Orheiului 130, Stăuceni) are loc show-ul K-POP FOREVER — un program construit din cele mai cunoscute hituri ale scenei pop coreene.',
          'În set-list intră BTS, BLACKPINK, TWICE, MELOMANCE, dar și HUNTR/X și SAJA BOYS. Proiectul a trecut deja prin Dublin, Cork și Belfast, deci ajunge la Chișinău cu un program rodat. Formatul este un show cu coregrafie, nu un concert al trupelor coreene în sine — merită știut înainte de a cumpăra biletul.',
          'Biletele costă între 900 și 1800 de lei, în funcție de sector. Chișinău Arena se află în afara orașului, la Stăuceni, așa că lasă-ți timp pentru drum — cu transportul public înseamnă circa 30–40 de minute din centru.',
          'În decembrie, la Chișinău Arena mai sunt câteva evenimente mari: Ion Paladi cu colinde pe 12 decembrie și circul chinezesc „Zensation” pe 22 decembrie. Toate datele — în secțiunea „Evenimente”.',
        ],
      },
    },
  },
  {
    id: 'article-34',
    slug: 'rigoletto-opera-chisinau-2026',
    title: 'Опера «Ріголетто» в Кишиневі 4 грудня',
    seoTitle: 'Опера «Ріголетто» в Кишиневі',
    excerpt:
      'Верді на сцені Національної опери: дата, час, ціни на квитки й що варто знати перед візитом.',
    body: [
      '4 грудня 2026 року о 18:30 Національний театр опери та балету ім. Марії Бієшу (бул. Штефан чел Маре, 152) дає «Ріголетто» Джузеппе Верді — оперу на три дії з постійного репертуару театру.',
      '«Ріголетто» — одна з найвідоміших опер Верді: історія придворного блазня, його доньки й герцога, у якій звучить і знаменита «La donna è mobile». Для першого походу в оперу це вдалий вибір: сюжет зрозумілий без підготовки, а дія триває три акти з антрактами.',
      'Квитки на вистави TNOB коштують від 200 до 500 лей залежно від місця в залі — це помітно дешевше за більшість концертів у місті. Афіша й квитки — на tnob.md. Важливо: дітей до 7 років на вистави театру не допускають.',
      'Театр стоїть просто на бульварі Штефан чел Маре, тож повечеряти до вистави можна за кілька хвилин пішки. У грудні тут же — «Лебедине озеро» 19 грудня і денний «Лускунчик» для дітей 20 грудня.',
    ],
    category: 'activities',
    placeSlugs: ['teatrul-opera-balet', 'la-mamuca-stefan-cel-mare', 'poetry-coffeeshop-julius-meinl'],
    keywords: ['Ріголетто Кишинів', 'опера Кишинів', 'TNOB афіша', 'Верді', 'квитки в оперу'],
    image: '/images/articles/opera-chisinau-fatada.jpg',
    imageCredit: {
      author: 'Rob from United Kingdom',
      license: 'CC BY 2.0',
      url: 'https://commons.wikimedia.org/wiki/File:Opera_and_Ballet_Palace,_Chisinau,_Moldova_(7992620895).jpg',
    },
    imageCaption: 'Національний театр опери та балету ім. Марії Бієшу',
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        imageCaption: 'Национальный театр оперы и балета им. Марии Биешу',
        title: 'Опера «Риголетто» в Кишинёве 4 декабря',
        seoTitle: 'Опера «Риголетто» в Кишинёве',
        excerpt:
          'Верди на сцене Национальной оперы: дата, время, цены на билеты и что стоит знать перед визитом.',
        body: [
          '4 декабря 2026 года в 18:30 Национальный театр оперы и балета им. Марии Биешу (бул. Штефан чел Маре, 152) даёт «Риголетто» Джузеппе Верди — оперу в трёх действиях из постоянного репертуара театра.',
          '«Риголетто» — одна из самых известных опер Верди: история придворного шута, его дочери и герцога, в которой звучит и знаменитая «La donna è mobile». Для первого похода в оперу это удачный выбор: сюжет понятен без подготовки, а действие идёт в трёх актах с антрактами.',
          'Билеты на спектакли TNOB стоят от 200 до 500 леев в зависимости от места в зале — это заметно дешевле большинства концертов в городе. Афиша и билеты — на tnob.md. Важно: детей до 7 лет на спектакли театра не допускают.',
          'Театр стоит прямо на бульваре Штефан чел Маре, так что поужинать до спектакля можно в нескольких минутах пешком. В декабре здесь же — «Лебединое озеро» 19 декабря и дневной «Щелкунчик» для детей 20 декабря.',
        ],
      },
      ro: {
        imageCaption: 'Teatrul Național de Operă și Balet „Maria Bieșu”',
        title: 'Opera „Rigoletto” la Chișinău pe 4 decembrie',
        seoTitle: 'Opera „Rigoletto” la Chișinău',
        excerpt:
          'Verdi pe scena Operei Naționale: data, ora, prețurile biletelor și ce merită știut înainte de spectacol.',
        body: [
          'Pe 4 decembrie 2026, de la ora 18:30, Teatrul Național de Operă și Balet „Maria Bieșu” (bd. Ștefan cel Mare 152) prezintă „Rigoletto” de Giuseppe Verdi — operă în trei acte din repertoriul permanent al teatrului.',
          '„Rigoletto” este una dintre cele mai cunoscute opere ale lui Verdi: povestea bufonului de curte, a fiicei sale și a ducelui, în care răsună și celebra „La donna è mobile”. Pentru prima ieșire la operă e o alegere bună: subiectul se înțelege fără pregătire, iar spectacolul are trei acte, cu pauze.',
          'Biletele la spectacolele TNOB costă între 200 și 500 de lei, în funcție de loc — vizibil mai ieftin decât majoritatea concertelor din oraș. Afișul și biletele — pe tnob.md. Important: accesul copiilor sub 7 ani la spectacolele teatrului nu este permis.',
          'Teatrul se află chiar pe bulevardul Ștefan cel Mare, așa că poți cina înainte de spectacol la câteva minute de mers pe jos. Tot în decembrie, aici au loc „Lacul lebedelor” pe 19 decembrie și matineul „Spărgătorul de nuci” pentru copii pe 20 decembrie.',
        ],
      },
    },
  },
  {
    id: 'article-35',
    slug: 'targul-de-caritate-chisinau-2026',
    title: 'Міжнародний благодійний ярмарок у Кишиневі 5 грудня',
    seoTitle: 'Благодійний ярмарок у Кишиневі',
    excerpt:
      'Понад 20 посольств із кухнею й ремеслами своїх країн у Moldexpo. Вхід від 50 лей, виручка йде на благодійність.',
    body: [
      '5 грудня 2026 року з 10:00 до 17:00 у виставковому центрі Moldexpo (вул. Гіочеілор, 1) проходить щорічний Міжнародний благодійний ярмарок, який організовує International Women’s Club of Moldova.',
      'У павільйоні понад 20 посольств, дипломатичних представництв і міжнародних організацій ставлять свої столи: національна кухня, солодощі, ремесла й сувеніри з десятків країн. Формат простий — ходите між стендами, куштуєте й купуєте, а вся виручка йде на благодійні проєкти в Молдові.',
      'Вхідний квиток коштує від 50 лей. Це одна з небагатьох подій року, де за одну годину можна спробувати їжу з різних континентів, тож приходьте голодними й беріть готівку — не на кожному стенді є термінал.',
      'Ярмарок зручний для походу з дітьми: багато солодощів, музики й простору. Детальніше про організатора — на iwcm.md, а решта грудневої афіші — у розділі «Події».',
    ],
    category: 'activities',
    placeSlugs: ['malldova-shopping-center', 'la-placinte-chisinau', 'gradina-publica-stefan-cel-mare'],
    keywords: ['благодійний ярмарок Кишинів', 'Moldexpo', 'різдвяний ярмарок', 'куди піти з дітьми', 'IWCM'],
    image: '/images/articles/ilustratie-targ-caritabil.jpg',
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: 'Международный благотворительный базар в Кишинёве 5 декабря',
        seoTitle: 'Благотворительный базар в Кишинёве',
        excerpt:
          'Более 20 посольств с кухней и ремёслами своих стран в Moldexpo. Вход от 50 леев, выручка идёт на благотворительность.',
        body: [
          '5 декабря 2026 года с 10:00 до 17:00 в выставочном центре Moldexpo (ул. Гиочеилор, 1) проходит ежегодный Международный благотворительный базар, который организует International Women’s Club of Moldova.',
          'В павильоне более 20 посольств, дипломатических представительств и международных организаций ставят свои столы: национальная кухня, сладости, ремёсла и сувениры из десятков стран. Формат простой — ходите между стендами, пробуете и покупаете, а вся выручка идёт на благотворительные проекты в Молдове.',
          'Входной билет стоит от 50 леев. Это одно из немногих событий года, где за час можно попробовать еду с разных континентов, так что приходите голодными и берите наличные — не на каждом стенде есть терминал.',
          'Базар удобен для похода с детьми: много сладостей, музыки и пространства. Подробнее об организаторе — на iwcm.md, а остальная декабрьская афиша — в разделе «События».',
        ],
      },
      ro: {
        title: 'Târgul Internațional de Caritate la Chișinău, 5 decembrie',
        seoTitle: 'Târgul de Caritate la Chișinău',
        excerpt:
          'Peste 20 de ambasade cu bucătăria și meșteșugurile țărilor lor, la Moldexpo. Intrarea de la 50 de lei, încasările merg în caritate.',
        body: [
          'Pe 5 decembrie 2026, între 10:00 și 17:00, la Centrul Expozițional Moldexpo (str. Ghioceilor 1) are loc Târgul Internațional de Caritate, organizat anual de International Women’s Club of Moldova.',
          'În pavilion, peste 20 de ambasade, misiuni diplomatice și organizații internaționale își amenajează standurile: bucătărie națională, dulciuri, meșteșuguri și suveniruri din zeci de țări. Formatul e simplu — te plimbi printre standuri, guști și cumperi, iar toate încasările merg către proiecte caritabile din Moldova.',
          'Biletul de intrare costă de la 50 de lei. E unul dintre puținele evenimente ale anului unde, într-o oră, poți gusta mâncare de pe continente diferite — așa că vino flămând și ia numerar, pentru că nu fiecare stand are terminal.',
          'Târgul e potrivit pentru o ieșire cu copiii: multe dulciuri, muzică și spațiu. Detalii despre organizator — pe iwcm.md, iar restul afișului de decembrie — în secțiunea „Evenimente”.',
        ],
      },
    },
  },
  {
    id: 'article-36',
    slug: 'chisinau-boxing-night-2026',
    title: 'Chișinău Boxing Night IV: бій за титул WBF 5 грудня',
    seoTitle: 'Chișinău Boxing Night IV',
    excerpt:
      'Понад 15 поєдинків, головний бій — 12 раундів за титул чемпіона світу WBF. Мала арена, ціни на квитки.',
    body: [
      '5 грудня 2026 року в Малій арені Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) відбудеться четверта едиція міжнародного боксерського гала-вечора Chișinău Boxing Night.',
      'Головний бій — 12 раундів за титул чемпіона світу WBF між Яном Заком (Ізраїль) і Саханом Айбаєм (Туреччина). Організатори називають це першим main event такого рівня в історії молдовського боксу. Усього в карді понад 15 поєдинків із боксу, MMA та кікбоксингу зі спортсменами із семи країн, а також бій за титул професіонального чемпіона Молдови.',
      'Квитки коштують 400–600 лей. Точний час початку організатори ще уточнюють — слідкуйте за оновленням на сторінці події.',
      'Арена розташована за містом, у Стеучень; на вечірні події туди зручніше їхати заздалегідь. Інші грудневі події в тому ж залі — K-POP FOREVER 3 грудня і Ion Paladi 12 грудня.',
    ],
    category: 'activities',
    placeSlugs: ['chisinau-bouldering-project', 'global-fitness-mircea', 'energy-fitness-dacia'],
    keywords: ['бокс Кишинів', 'Chisinau Boxing Night', 'WBF титул', 'спортивні події Кишинева'],
    image: '/images/articles/ilustratie-box.jpg',
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: 'Chișinău Boxing Night IV: бой за титул WBF 5 декабря',
        seoTitle: 'Chișinău Boxing Night IV',
        excerpt:
          'Больше 15 поединков, главный бой — 12 раундов за титул чемпиона мира WBF. Малая арена, цены на билеты.',
        body: [
          '5 декабря 2026 года в Малой арене Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) пройдёт четвёртая эдиция международного боксёрского гала-вечера Chișinău Boxing Night.',
          'Главный бой — 12 раундов за титул чемпиона мира WBF между Яном Заком (Израиль) и Саханом Айбаем (Турция). Организаторы называют это первым main event такого уровня в истории молдавского бокса. Всего в карде больше 15 поединков по боксу, MMA и кикбоксингу со спортсменами из семи стран, а также бой за титул профессионального чемпиона Молдовы.',
          'Билеты стоят 400–600 леев. Точное время начала организаторы ещё уточняют — следите за обновлением на странице события.',
          'Арена находится за городом, в Стэучень; на вечерние события туда удобнее выезжать заранее. Другие декабрьские события в том же зале — K-POP FOREVER 3 декабря и Ion Paladi 12 декабря.',
        ],
      },
      ro: {
        title: 'Chișinău Boxing Night IV: luptă pentru centura WBF, 5 decembrie',
        seoTitle: 'Chișinău Boxing Night IV',
        excerpt:
          'Peste 15 lupte, iar în main event — 12 runde pentru titlul mondial WBF. Arena Mică, prețurile biletelor.',
        body: [
          'Pe 5 decembrie 2026, în Arena Mică de la Chișinău Arena (Calea Orheiului 130, Stăuceni) are loc a patra ediție a galei internaționale de box Chișinău Boxing Night.',
          'În main event — 12 runde pentru titlul mondial WBF, între Yan Zak (Israel) și Sahan Aybay (Turcia). Organizatorii îl prezintă drept primul main event de acest calibru din istoria boxului moldovenesc. În total, cardul cuprinde peste 15 lupte de box, MMA și kickboxing, cu sportivi din șapte țări, plus o partidă pentru titlul de campion profesionist al Moldovei.',
          'Biletele costă 400–600 de lei. Ora exactă de start este încă în curs de confirmare — urmărește actualizările pe pagina evenimentului.',
          'Arena se află în afara orașului, la Stăuceni; pentru evenimentele de seară e mai comod să pleci din timp. Alte evenimente de decembrie în aceeași locație — K-POP FOREVER pe 3 decembrie și Ion Paladi pe 12 decembrie.',
        ],
      },
    },
  },
  {
    id: 'article-37',
    slug: 'ansamblul-joc-concert-chisinau-2026',
    title: 'Ансамбль «JOC» у Кишиневі 5 і 6 грудня',
    seoTitle: 'Концерт ансамблю «JOC»',
    excerpt:
      'Два вечори народного танцю на сцені Опери. Дати, час, ціни на квитки.',
    body: [
      '5 і 6 грудня 2026 року о 18:00 Національний академічний ансамбль народного танцю «JOC» дає два хореографічні концерти на сцені Національного театру опери та балету (бул. Штефан чел Маре, 152).',
      '«JOC» — найвідоміший танцювальний колектив Молдови: він представляє країну на світових сценах понад пів століття, а його програми будуються на традиційній молдовській хореографії — від повільних обрядових танців до швидких фінальних сюїт із десятками танцюристів на сцені.',
      'Квитки коштують 250–700 лей залежно від місця й продаються на iTicket. Програма обох вечорів однакова, тож обирайте зручнішу дату.',
      'Це гарний варіант для вечора з гостями міста або з батьками: вистава без слів, зрозуміла будь-якою мовою. Театр стоїть у центрі, тож повечеряти поруч можна за кілька хвилин пішки.',
    ],
    category: 'activities',
    placeSlugs: ['teatrul-opera-balet', 'la-mamuca-stefan-cel-mare', 'fuior-gourmet-chisinau'],
    keywords: ['ансамбль JOC', 'народний танець Молдови', 'концерт Кишинів', 'опера афіша'],
    image: '/images/articles/opera-chisinau-fantani.jpg',
    imageCredit: {
      author: 'Serhio',
      license: 'Public domain',
      url: 'https://commons.wikimedia.org/wiki/File:OperaAndBaletPalaceChisinau.JPG',
    },
    imageCaption: 'Національний театр опери та балету ім. Марії Бієшу',
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        imageCaption: 'Национальный театр оперы и балета им. Марии Биешу',
        title: 'Ансамбль «JOC» в Кишинёве 5 и 6 декабря',
        seoTitle: 'Концерт ансамбля «JOC»',
        excerpt:
          'Два вечера народного танца на сцене Оперы. Даты, время, цены на билеты.',
        body: [
          '5 и 6 декабря 2026 года в 18:00 Национальный академический ансамбль народного танца «JOC» даёт два хореографических концерта на сцене Национального театра оперы и балета (бул. Штефан чел Маре, 152).',
          '«JOC» — самый известный танцевальный коллектив Молдовы: он представляет страну на мировых сценах более полувека, а его программы строятся на традиционной молдавской хореографии — от медленных обрядовых танцев до быстрых финальных сюит с десятками танцоров на сцене.',
          'Билеты стоят 250–700 леев в зависимости от места и продаются на iTicket. Программа обоих вечеров одинаковая, так что выбирайте удобную дату.',
          'Это хороший вариант для вечера с гостями города или с родителями: спектакль без слов, понятный на любом языке. Театр стоит в центре, так что поужинать рядом можно в нескольких минутах пешком.',
        ],
      },
      ro: {
        imageCaption: 'Teatrul Național de Operă și Balet „Maria Bieșu”',
        title: 'Ansamblul „JOC” la Chișinău, 5 și 6 decembrie',
        seoTitle: 'Concertul ansamblului „JOC”',
        excerpt:
          'Două seri de dans popular pe scena Operei. Date, ore, prețurile biletelor.',
        body: [
          'Pe 5 și 6 decembrie 2026, de la ora 18:00, Ansamblul Național Academic de Dansuri Populare „JOC” susține două concerte coregrafice pe scena Teatrului Național de Operă și Balet (bd. Ștefan cel Mare 152).',
          '„JOC” este cel mai cunoscut colectiv de dans din Moldova: reprezintă țara pe scenele lumii de peste o jumătate de secol, iar programele sale se construiesc pe coregrafia tradițională moldovenească — de la dansuri rituale lente până la suite finale rapide, cu zeci de dansatori pe scenă.',
          'Biletele costă între 250 și 700 de lei, în funcție de loc, și se vând pe iTicket. Programul este același în ambele seri, așa că poți alege data care îți convine.',
          'E o variantă bună pentru o seară cu oaspeți veniți în oraș sau cu părinții: un spectacol fără cuvinte, pe înțelesul oricui. Teatrul e în centru, iar restaurantele din apropiere sunt la câteva minute de mers pe jos.',
        ],
      },
    },
  },
  {
    id: 'article-38',
    slug: 'ultimul-avertisment-teatrul-cehov-2026',
    title: '«Ultimul avertisment» у театрі Чехова 10 грудня',
    seoTitle: '«Ultimul avertisment» у Кишиневі',
    excerpt:
      'Трагікомедія проєкту #Cooltura — один вечір на сцені Російського драматичного театру. Дата, час, ціни.',
    body: [
      '10 грудня 2026 року о 19:00 на сцені Російського драматичного театру ім. А. П. Чехова (вул. Влайку Пиркелаб, 75) покажуть трагікомедію «Ultimul avertisment» — виставу проєкту #Cooltura.',
      'Це разовий показ, а не репертуарна вистава: один вечір, одна дата. Такі гастрольні й проєктні покази зазвичай збирають повний зал швидше за звичайну афішу, тож із квитками краще не зволікати.',
      'Квитки коштують від 400 лей і продаються на livetickets.md. Повна афіша театру — на cehov.md.',
      'Театр розташований у центрі, за два квартали від бульвару Штефан чел Маре. Інші театральні події грудня — опера «Ріголетто» 4 грудня, «Лебедине озеро» 19 грудня та «Лускунчик» 20 грудня.',
    ],
    category: 'activities',
    placeSlugs: ['teatrul-cehov', 'bellucci-cafe-kogalniceanu', 'coffee-molka-chisinau'],
    keywords: ['театр Чехова Кишинів', 'Ultimul avertisment', 'вистава Кишинів', 'Cooltura'],
    image: '/images/articles/ilustratie-teatru.jpg',
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: '«Ultimul avertisment» в театре Чехова 10 декабря',
        seoTitle: '«Ultimul avertisment» в Кишинёве',
        excerpt:
          'Трагикомедия проекта #Cooltura — один вечер на сцене Русского драматического театра. Дата, время, цены.',
        body: [
          '10 декабря 2026 года в 19:00 на сцене Русского драматического театра им. А. П. Чехова (ул. Влайку Пыркэлаб, 75) покажут трагикомедию «Ultimul avertisment» — спектакль проекта #Cooltura.',
          'Это разовый показ, а не репертуарный спектакль: один вечер, одна дата. Такие гастрольные и проектные показы обычно собирают полный зал быстрее обычной афиши, так что с билетами лучше не тянуть.',
          'Билеты стоят от 400 леев и продаются на livetickets.md. Полная афиша театра — на cehov.md.',
          'Театр расположен в центре, в двух кварталах от бульвара Штефан чел Маре. Другие театральные события декабря — опера «Риголетто» 4 декабря, «Лебединое озеро» 19 декабря и «Щелкунчик» 20 декабря.',
        ],
      },
      ro: {
        title: '„Ultimul avertisment” la Teatrul Cehov, 10 decembrie',
        seoTitle: '„Ultimul avertisment” la Chișinău',
        excerpt:
          'Tragicomedie din proiectul #Cooltura — o singură seară pe scena Teatrului Dramatic Rus. Data, ora, prețuri.',
        body: [
          'Pe 10 decembrie 2026, de la ora 19:00, pe scena Teatrului Dramatic Rus de Stat „A. P. Cehov” (str. Vlaicu Pârcălab 75) este prezentată tragicomedia „Ultimul avertisment”, o reprezentație a proiectului #Cooltura.',
          'Este o reprezentație unică, nu un spectacol din repertoriu: o seară, o singură dată. Astfel de spectacole-eveniment umplu sala mai repede decât afișul obișnuit, așa că biletele merită luate din timp.',
          'Biletele costă de la 400 de lei și se vând pe livetickets.md. Afișul complet al teatrului — pe cehov.md.',
          'Teatrul se află în centru, la două cvartale de bulevardul Ștefan cel Mare. Alte evenimente teatrale din decembrie — opera „Rigoletto” pe 4 decembrie, „Lacul lebedelor” pe 19 decembrie și „Spărgătorul de nuci” pe 20 decembrie.',
        ],
      },
    },
  },
  {
    id: 'article-39',
    slug: 'paula-seling-chisinau-2026',
    title: 'Паула Селінг у Кишиневі 17 грудня: різдвяний концерт',
    seoTitle: 'Паула Селінг у Кишиневі',
    excerpt:
      'Колядки й зимові пісні в Палаці Націонал. Дата, час, ціни на квитки і що поруч.',
    body: [
      '17 грудня 2026 року о 19:00 румунська співачка Паула Селінг виступить у Палаці Націонал «Ніколае Сулак» (вул. Пушкіна, 21) із різдвяною програмою «Colindăm, colindăm prin viață».',
      'У програмі — традиційні колядки, зимові пісні та сучасні аранжування. Паула Селінг відома широкій аудиторії і як учасниця «Євробачення», і як виконавиця різдвяних альбомів, які в Румунії стали частиною святкової традиції. Організатор концерту — Dar.fm.',
      'Квитки коштують 250–1000 лей залежно від сектора й продаються на iTicket. Це один із найдоступніших великих концертів грудня в Кишиневі.',
      'Палац Націонал стоїть у центрі, за два квартали від бульвару Штефан чел Маре; повечеряти до концерту зручно на тій самій вулиці Пушкіна. Того ж тижня тут же — Святослав Вакарчук 15 грудня.',
    ],
    category: 'activities',
    placeSlugs: ['fuior-gourmet-chisinau', 'torro-burgers-puskin', 'bellucci-cafe-kogalniceanu'],
    eventSlug: 'paula-seling-colinde-2026',
    keywords: ['Паула Селінг Кишинів', 'колядки концерт', 'різдвяний концерт Кишинів', 'Палац Націонал квитки'],
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: 'Паула Селинг в Кишинёве 17 декабря: рождественский концерт',
        seoTitle: 'Паула Селинг в Кишинёве',
        excerpt:
          'Колядки и зимние песни в Национальном дворце. Дата, время, цены на билеты и что рядом.',
        body: [
          '17 декабря 2026 года в 19:00 румынская певица Паула Селинг выступит в Национальном дворце «Николае Сулак» (ул. Пушкина, 21) с рождественской программой «Colindăm, colindăm prin viață».',
          'В программе — традиционные колядки, зимние песни и современные аранжировки. Паула Селинг известна широкой аудитории и как участница «Евровидения», и как исполнительница рождественских альбомов, которые в Румынии стали частью праздничной традиции. Организатор концерта — Dar.fm.',
          'Билеты стоят 250–1000 леев в зависимости от сектора и продаются на iTicket. Это один из самых доступных крупных концертов декабря в Кишинёве.',
          'Национальный дворец стоит в центре, в двух кварталах от бульвара Штефан чел Маре; поужинать до концерта удобно на той же улице Пушкина. На той же неделе здесь — Святослав Вакарчук 15 декабря.',
        ],
      },
      ro: {
        title: 'Paula Seling la Chișinău pe 17 decembrie: concert de Crăciun',
        seoTitle: 'Paula Seling la Chișinău',
        excerpt:
          'Colinde și cântece de iarnă la Palatul Național. Data, ora, prețurile biletelor și ce e în apropiere.',
        body: [
          'Pe 17 decembrie 2026, de la ora 19:00, cântăreața Paula Seling urcă pe scena Palatului Național „Nicolae Sulac” (str. Pușkin 21) cu programul de Crăciun „Colindăm, colindăm prin viață”.',
          'În program — colinde tradiționale, cântece de iarnă și aranjamente moderne. Paula Seling e cunoscută publicului larg atât din Eurovision, cât și din albumele de Crăciun care au devenit, în România, parte din tradiția sărbătorilor. Organizator: Dar.fm.',
          'Biletele costă între 250 și 1000 de lei, în funcție de sector, și se vând pe iTicket. Este unul dintre cele mai accesibile concerte mari ale lunii decembrie la Chișinău.',
          'Palatul Național se află în centru, la două cvartale de bulevardul Ștefan cel Mare; poți cina înainte de concert chiar pe strada Pușkin. În aceeași săptămână, tot aici cântă Sviatoslav Vakarciuk, pe 15 decembrie.',
        ],
      },
    },
  },
  {
    id: 'article-40',
    slug: 'lacul-lebedelor-chisinau-2026',
    title: 'Балет «Лебедине озеро» в Кишиневі 19 грудня',
    seoTitle: '«Лебедине озеро» в Кишиневі',
    excerpt:
      'Чайковський на сцені Національної опери, суботній вечір. Дата, час, ціни на квитки.',
    body: [
      '19 грудня 2026 року о 18:30 Національний театр опери та балету ім. Марії Бієшу (бул. Штефан чел Маре, 152) дає «Лебедине озеро» Чайковського — балет на чотири дії з постійного репертуару театру.',
      '«Лебедине озеро» — найвідоміший балет у світі й найбезпечніший вибір для першого походу на балет: музику впізнають усі, а історія зрозуміла без лібрето. Показ суботній, вечірній, тож день можна спланувати навколо нього.',
      'Квитки коштують від 200 до 500 лей залежно від місця — за мірками європейських столиць це дуже доступно. Афіша й квитки — на tnob.md. Дітей до 7 років на вистави театру не допускають; якщо йдете з дитиною молодшою, подивіться денний «Лускунчик» 20 грудня.',
      'Театр стоїть на головному бульварі міста, тож повечеряти до вистави або випити кави після можна за кілька хвилин пішки.',
    ],
    category: 'activities',
    placeSlugs: ['teatrul-opera-balet', 'la-mamuca-stefan-cel-mare', 'poetry-coffeeshop-julius-meinl'],
    eventSlug: 'lacul-lebedelor-tnob-2026',
    keywords: ['Лебедине озеро Кишинів', 'балет Кишинів', 'Чайковський', 'TNOB квитки', 'опера афіша грудень'],
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: 'Балет «Лебединое озеро» в Кишинёве 19 декабря',
        seoTitle: '«Лебединое озеро» в Кишинёве',
        excerpt:
          'Чайковский на сцене Национальной оперы, субботний вечер. Дата, время, цены на билеты.',
        body: [
          '19 декабря 2026 года в 18:30 Национальный театр оперы и балета им. Марии Биешу (бул. Штефан чел Маре, 152) даёт «Лебединое озеро» Чайковского — балет в четырёх действиях из постоянного репертуара театра.',
          '«Лебединое озеро» — самый известный балет в мире и самый безопасный выбор для первого похода на балет: музыку узнают все, а история понятна без либретто. Показ субботний, вечерний, так что день можно спланировать вокруг него.',
          'Билеты стоят от 200 до 500 леев в зависимости от места — по меркам европейских столиц это очень доступно. Афиша и билеты — на tnob.md. Детей до 7 лет на спектакли театра не допускают; если идёте с ребёнком младше, посмотрите дневной «Щелкунчик» 20 декабря.',
          'Театр стоит на главном бульваре города, так что поужинать до спектакля или выпить кофе после можно в нескольких минутах пешком.',
        ],
      },
      ro: {
        title: 'Baletul „Lacul lebedelor” la Chișinău, 19 decembrie',
        seoTitle: '„Lacul lebedelor” la Chișinău',
        excerpt:
          'Ceaikovski pe scena Operei Naționale, sâmbătă seara. Data, ora, prețurile biletelor.',
        body: [
          'Pe 19 decembrie 2026, de la ora 18:30, Teatrul Național de Operă și Balet „Maria Bieșu” (bd. Ștefan cel Mare 152) prezintă „Lacul lebedelor” de Ceaikovski — balet în patru acte din repertoriul permanent al teatrului.',
          '„Lacul lebedelor” este cel mai cunoscut balet din lume și cea mai sigură alegere pentru prima ieșire la balet: muzica e recunoscută de toți, iar povestea se înțelege fără libret. Reprezentația e sâmbătă seara, așa că îți poți construi ziua în jurul ei.',
          'Biletele costă între 200 și 500 de lei, în funcție de loc — pentru o capitală europeană, foarte accesibil. Afișul și biletele — pe tnob.md. Accesul copiilor sub 7 ani nu este permis; dacă mergi cu un copil mai mic, vezi matineul „Spărgătorul de nuci” din 20 decembrie.',
          'Teatrul se află pe bulevardul principal al orașului, așa că poți cina înainte sau bea o cafea după spectacol la câteva minute de mers pe jos.',
        ],
      },
    },
  },
  {
    id: 'article-41',
    slug: 'spargatorul-de-nuci-chisinau-2026',
    title: '«Лускунчик» у Кишиневі 20 грудня: денний показ для дітей',
    seoTitle: '«Лускунчик» у Кишиневі',
    excerpt:
      'Різдвяний балет о 12:00 — зручний час для походу з дітьми. Ціни, вікові обмеження, квитки.',
    body: [
      '20 грудня 2026 року о 12:00 на сцені Національного театру опери та балету ім. Марії Бієшу (бул. Штефан чел Маре, 152) покажуть «Лускунчика» у постановці балетної академії Attitude.',
      '«Лускунчик» — головний різдвяний балет: саме з нього у багатьох родинах починається відчуття свята. Денний час показу тут важливіший за все інше: о 12:00 дитина ще не втомлена, а після вистави лишається цілий день.',
      'Квитки коштують 250–450 лей і продаються на iTicket. Важливе обмеження: дітей до 7 років на вистави TNOB не допускають — це правило театру, а не конкретної постановки, тож із молодшими варто обрати інший формат.',
      'Що робити після вистави з дітьми в центрі: поруч бульвар Штефан чел Маре з Центральним парком, а заклади з дитячою кімнатою й дитячим меню зібрані в нашій добірці «Куди піти з дитиною».',
    ],
    category: 'activities',
    placeSlugs: ['teatrul-opera-balet', 'gradina-publica-stefan-cel-mare', 'la-placinte-chisinau'],
    eventSlug: 'spargatorul-de-nuci-attitude-2026',
    keywords: ['Лускунчик Кишинів', 'балет для дітей', 'різдвяна вистава', 'куди піти з дитиною', 'TNOB'],
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: '«Щелкунчик» в Кишинёве 20 декабря: дневной показ для детей',
        seoTitle: '«Щелкунчик» в Кишинёве',
        excerpt:
          'Рождественский балет в 12:00 — удобное время для похода с детьми. Цены, возрастные ограничения, билеты.',
        body: [
          '20 декабря 2026 года в 12:00 на сцене Национального театра оперы и балета им. Марии Биешу (бул. Штефан чел Маре, 152) покажут «Щелкунчика» в постановке балетной академии Attitude.',
          '«Щелкунчик» — главный рождественский балет: именно с него во многих семьях начинается ощущение праздника. Дневное время показа здесь важнее всего остального: в 12:00 ребёнок ещё не устал, а после спектакля остаётся целый день.',
          'Билеты стоят 250–450 леев и продаются на iTicket. Важное ограничение: детей до 7 лет на спектакли TNOB не допускают — это правило театра, а не конкретной постановки, так что с младшими стоит выбрать другой формат.',
          'Что делать после спектакля с детьми в центре: рядом бульвар Штефан чел Маре с Центральным парком, а заведения с детской комнатой и детским меню собраны в нашей подборке «Куда пойти с ребёнком».',
        ],
      },
      ro: {
        title: '„Spărgătorul de nuci” la Chișinău, 20 decembrie: matineu pentru copii',
        seoTitle: '„Spărgătorul de nuci” la Chișinău',
        excerpt:
          'Baletul de Crăciun la ora 12:00 — oră potrivită pentru o ieșire cu copiii. Prețuri, restricții de vârstă, bilete.',
        body: [
          'Pe 20 decembrie 2026, de la ora 12:00, pe scena Teatrului Național de Operă și Balet „Maria Bieșu” (bd. Ștefan cel Mare 152) este prezentat „Spărgătorul de nuci”, în montarea academiei de balet Attitude.',
          '„Spărgătorul de nuci” este baletul de Crăciun prin excelență: pentru multe familii, de aici începe senzația de sărbătoare. Ora de zi contează cel mai mult: la 12:00 copilul nu e încă obosit, iar după spectacol rămâne toată ziua liberă.',
          'Biletele costă 250–450 de lei și se vând pe iTicket. O restricție importantă: accesul copiilor sub 7 ani la spectacolele TNOB nu este permis — e o regulă a teatrului, nu a montării, așa că pentru cei mai mici merită ales alt format.',
          'Ce faci după spectacol cu copiii în centru: alături e bulevardul Ștefan cel Mare cu Parcul Central, iar localurile cu loc de joacă și meniu pentru copii sunt adunate în selecția noastră „Unde mergi cu copilul”.',
        ],
      },
    },
  },
  {
    id: 'article-42',
    slug: 'legendary-rock-voices-chisinau-2027',
    title: 'LEGENDARY ROCK VOICES у Кишиневі 15 січня',
    seoTitle: 'Legendary Rock Voices у Кишиневі',
    excerpt:
      'Queen, AC/DC, Metallica й Nirvana в симфонічному виконанні. Перша велика подія після свят.',
    body: [
      '15 січня 2027 року о 19:00 у Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) відбудеться симфонічне рок-шоу LEGENDARY ROCK VOICES.',
      'Формат — головні рок-гімни у виконанні вокалістів разом із симфонічним оркестром: Queen, AC/DC, Guns N’ Roses, Metallica, Scorpions, Nirvana та інші. Такі програми працюють інакше за звичайний трибʼют: звичні рифи звучать у виконанні струнних і духових, а вокальну партію беруть на себе кілька солістів.',
      'Квитки коштують від 350 лей, продаються на сайті Chișinău Arena. Це перша велика подія в афіші арени після новорічних свят — коли в місті традиційно затишшя.',
      'Арена розташована за межами міста, у Стеучень; дорога з центру займає близько 30–40 хвилин. Решта афіші — у розділі «Події».',
    ],
    category: 'activities',
    placeSlugs: ['oliva-moscova', 'andys-pizza-moscova', 'malldova-shopping-center'],
    eventSlug: 'legendary-rock-voices-chisinau-2027',
    keywords: ['рок концерт Кишинів', 'Legendary Rock Voices', 'симфонічний рок', 'Chisinau Arena січень'],
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: 'LEGENDARY ROCK VOICES в Кишинёве 15 января',
        seoTitle: 'Legendary Rock Voices в Кишинёве',
        excerpt:
          'Queen, AC/DC, Metallica и Nirvana в симфоническом исполнении. Первое крупное событие после праздников.',
        body: [
          '15 января 2027 года в 19:00 в Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) пройдёт симфоническое рок-шоу LEGENDARY ROCK VOICES.',
          'Формат — главные рок-гимны в исполнении вокалистов вместе с симфоническим оркестром: Queen, AC/DC, Guns N’ Roses, Metallica, Scorpions, Nirvana и другие. Такие программы работают иначе, чем обычный трибьют: привычные риффы звучат в исполнении струнных и духовых, а вокальную партию берут на себя несколько солистов.',
          'Билеты стоят от 350 леев, продаются на сайте Chișinău Arena. Это первое крупное событие в афише арены после новогодних праздников — когда в городе традиционно затишье.',
          'Арена расположена за чертой города, в Стэучень; дорога из центра занимает около 30–40 минут. Остальная афиша — в разделе «События».',
        ],
      },
      ro: {
        title: 'LEGENDARY ROCK VOICES la Chișinău, 15 ianuarie',
        seoTitle: 'Legendary Rock Voices la Chișinău',
        excerpt:
          'Queen, AC/DC, Metallica și Nirvana în versiune simfonică. Primul eveniment mare după sărbători.',
        body: [
          'Pe 15 ianuarie 2027, de la ora 19:00, la Chișinău Arena (Calea Orheiului 130, Stăuceni) are loc show-ul simfonic LEGENDARY ROCK VOICES.',
          'Formatul înseamnă cele mai cunoscute imnuri rock, interpretate de soliști împreună cu o orchestră simfonică: Queen, AC/DC, Guns N’ Roses, Metallica, Scorpions, Nirvana și altele. Astfel de programe funcționează altfel decât un tribut obișnuit: riff-urile familiare sunt preluate de coarde și suflători, iar partitura vocală e împărțită între mai mulți soliști.',
          'Biletele costă de la 350 de lei și se vând pe site-ul Chișinău Arena. Este primul eveniment mare din afișul arenei după sărbătorile de iarnă — perioadă în care orașul e, de obicei, mai liniștit.',
          'Arena se află în afara orașului, la Stăuceni; drumul din centru durează circa 30–40 de minute. Restul afișului — în secțiunea „Evenimente”.',
        ],
      },
    },
  },
  {
    id: 'article-43',
    slug: 'cucuteni-trypillia-chisinau',
    title: 'Виставка Кукутень–Трипілля в Кишиневі: кераміка віком 7000 років',
    seoTitle: 'Виставка Кукутень–Трипілля',
    excerpt:
      'Розписна кераміка, фігурки й знаряддя V–III тисячоліть до н.е. в Національному музеї історії. Працює до вересня 2027-го.',
    body: [
      'У Національному музеї історії Молдови (вул. 31 Серпня 1989, 121A, зала 2) працює виставка «Пам’ятки культури Кукутень–Трипілля в Молдові». Вона відкрита надовго — до 1 вересня 2027 року, тож поспішати не треба, але й відкладати на останній тиждень не варто.',
      'Кукутень–Трипілля — одна з найбільших землеробських культур доісторичної Європи, яка існувала на території сучасних Молдови, України та Румунії в V–III тисячоліттях до нашої ери. В експозиції — розписна кераміка з характерним спіральним орнаментом, антропоморфні й зооморфні фігурки, знаряддя з кременю, каменю та кістки, мідні вироби й фрагменти жител із молдовських археологічних памʼяток.',
      'Виставку відкрили в межах Днів європейської спадщини 2026 на підтримку транснаціонального маршруту Кукутень–Трипілля та його номінації до списку ЮНЕСКО. Квиток — 50 лей, пенсіонерам і студентам 20, дітям 10. Музей працює з 10:00 до 17:00, понеділок — вихідний.',
      'У тому ж музеї з 26 листопада працює виставка монет «MONEDA», тож за один квиток-візит можна подивитися обидві експозиції.',
    ],
    category: 'activities',
    placeSlugs: ['muzeul-national-de-istorie-chisinau', 'coffee-molka-chisinau', 'strada-eugen-doga-chisinau'],
    eventSlug: 'cucuteni-trypillia-muzeul-istorie-2026',
    keywords: ['Кукутень Трипілля', 'виставка Кишинів', 'музей історії Молдови', 'археологія', 'куди піти в музей'],
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: 'Выставка Кукутень–Триполье в Кишинёве: керамика возрастом 7000 лет',
        seoTitle: 'Выставка Кукутень–Триполье',
        excerpt:
          'Расписная керамика, фигурки и орудия V–III тысячелетий до н.э. в Национальном музее истории. Работает до сентября 2027-го.',
        body: [
          'В Национальном музее истории Молдовы (ул. 31 августа 1989, 121А, зал 2) работает выставка «Памятники культуры Кукутень–Триполье в Молдове». Она открыта надолго — до 1 сентября 2027 года, так что спешить не нужно, но и откладывать на последнюю неделю не стоит.',
          'Кукутень–Триполье — одна из крупнейших земледельческих культур доисторической Европы, существовавшая на территории современных Молдовы, Украины и Румынии в V–III тысячелетиях до нашей эры. В экспозиции — расписная керамика с характерным спиральным орнаментом, антропоморфные и зооморфные фигурки, орудия из кремня, камня и кости, медные изделия и фрагменты жилищ с молдавских археологических памятников.',
          'Выставку открыли в рамках Дней европейского наследия 2026 в поддержку транснационального маршрута Кукутень–Триполье и его номинации в список ЮНЕСКО. Билет — 50 леев, пенсионерам и студентам 20, детям 10. Музей работает с 10:00 до 17:00, понедельник — выходной.',
          'В том же музее с 26 ноября работает выставка монет «MONEDA», так что за один визит можно посмотреть обе экспозиции.',
        ],
      },
      ro: {
        title: 'Expoziția Cucuteni–Trypillia la Chișinău: ceramică veche de 7000 de ani',
        seoTitle: 'Expoziția Cucuteni–Trypillia',
        excerpt:
          'Ceramică pictată, figurine și unelte din mileniile V–III î.Hr., la Muzeul Național de Istorie. Deschisă până în septembrie 2027.',
        body: [
          'La Muzeul Național de Istorie a Moldovei (str. 31 August 1989, 121A, sala 2) este deschisă expoziția „Vestigii ale culturii Cucuteni–Trypillia din Republica Moldova”. Rămâne deschisă mult timp — până pe 1 septembrie 2027 — deci nu e nevoie să te grăbești, dar nici să amâni până în ultima săptămână.',
          'Cucuteni–Trypillia este una dintre cele mai mari culturi agrare ale Europei preistorice, răspândită pe teritoriul actualei Moldove, Ucraine și Românii în mileniile V–III î.Hr. Expoziția cuprinde ceramică pictată cu caracteristicul decor spiralat, figurine antropomorfe și zoomorfe, unelte din silex, piatră și os, piese de cupru și fragmente de locuințe din siturile arheologice moldovenești.',
          'Expoziția a fost deschisă în cadrul Zilelor Europene ale Patrimoniului 2026, în sprijinul rutei transnaționale Cucuteni–Trypillia și al înscrierii ei în lista UNESCO. Biletul costă 50 de lei, 20 pentru pensionari și studenți, 10 pentru copii. Muzeul e deschis între 10:00 și 17:00, luni fiind zi liberă.',
          'În același muzeu, din 26 noiembrie, funcționează și expoziția de monede „MONEDA”, așa că le poți vedea pe amândouă într-o singură vizită.',
        ],
      },
    },
  },
  {
    id: 'article-44',
    slug: 'ateliere-robotica-copii-chisinau',
    title: 'Безкоштовні майстер-класи з робототехніки для дітей у Кишиневі',
    seoTitle: 'Робототехніка для дітей у Кишиневі',
    excerpt:
      'FabClub для дітей 10–14 років: збирають і програмують роботів mBot. Участь безкоштовна, за записом, до 20 грудня.',
    body: [
      'У FabLab в Orange Digital Center (вул. Іон Крянге, 1) до 20 грудня 2026 року працює програма FabClub — безкоштовні майстер-класи з робототехніки для дітей 10–14 років.',
      'На заняттях діти збирають, програмують і тестують роботів Makeblock mBot: розбираються, як працюють датчики, і вчаться вирішувати задачі в команді. Формат зручний для школярів: дві сесії по три години у вихідні, причому вихідні можна обрати самому в межах періоду програми.',
      'Попередній досвід не потрібен — починають із нуля. Участь безкоштовна, але кількість місць обмежена, тож потрібна реєстрація через онлайн-форму на digitalcenter.orange.md. Програму підтримує Фундація Orange Moldova, реалізує TEKEDU.',
      'Це рідкісний формат для Кишинева: технічний гурток без оплати й без довгих зобовʼязань — лише два вихідні. Інші варіанти дозвілля з дітьми — у добірці «Куди піти з дитиною».',
    ],
    category: 'activities',
    placeSlugs: ['tekwill-studentilor', 'biblioteca-ion-creanga', 'gradina-zoologica-chisinau'],
    eventSlug: 'ateliere-robotica-fablab-2026',
    keywords: ['робототехніка для дітей Кишинів', 'безкоштовні гуртки', 'FabLab Orange', 'майстер-класи для дітей'],
    publishedAt: '2026-11-25',
    i18n: {
      ru: {
        title: 'Бесплатные мастер-классы по робототехнике для детей в Кишинёве',
        seoTitle: 'Робототехника для детей в Кишинёве',
        excerpt:
          'FabClub для детей 10–14 лет: собирают и программируют роботов mBot. Участие бесплатное, по записи, до 20 декабря.',
        body: [
          'В FabLab в Orange Digital Center (ул. Ион Крянгэ, 1) до 20 декабря 2026 года работает программа FabClub — бесплатные мастер-классы по робототехнике для детей 10–14 лет.',
          'На занятиях дети собирают, программируют и тестируют роботов Makeblock mBot: разбираются, как работают датчики, и учатся решать задачи в команде. Формат удобен для школьников: две сессии по три часа в выходные, причём выходные можно выбрать самому в рамках периода программы.',
          'Предварительный опыт не нужен — начинают с нуля. Участие бесплатное, но количество мест ограничено, поэтому нужна регистрация через онлайн-форму на digitalcenter.orange.md. Программу поддерживает Фонд Orange Moldova, реализует TEKEDU.',
          'Это редкий формат для Кишинёва: технический кружок без оплаты и без долгих обязательств — всего два выходных. Другие варианты досуга с детьми — в подборке «Куда пойти с ребёнком».',
        ],
      },
      ro: {
        title: 'Ateliere gratuite de robotică pentru copii la Chișinău',
        seoTitle: 'Robotică pentru copii la Chișinău',
        excerpt:
          'FabClub pentru copii de 10–14 ani: construiesc și programează roboți mBot. Participare gratuită, cu înscriere, până pe 20 decembrie.',
        body: [
          'La FabLab din Orange Digital Center (str. Ion Creangă 1), până pe 20 decembrie 2026, se desfășoară programul FabClub — ateliere gratuite de robotică pentru copii de 10–14 ani.',
          'La ateliere, copiii construiesc, programează și testează roboți Makeblock mBot: înțeleg cum funcționează senzorii și învață să rezolve probleme în echipă. Formatul e comod pentru școlari: două sesiuni de câte trei ore în weekend, iar weekendul poate fi ales de participant în intervalul programului.',
          'Experiența anterioară nu este necesară — se începe de la zero. Participarea e gratuită, dar numărul de locuri e limitat, așa că e nevoie de înscriere printr-un formular online pe digitalcenter.orange.md. Programul este susținut de Fundația Orange Moldova și implementat de TEKEDU.',
          'E un format rar pentru Chișinău: un cerc tehnic fără plată și fără angajamente lungi — doar două weekenduri. Alte idei de petrecere a timpului cu copiii — în selecția „Unde mergi cu copilul”.',
        ],
      },
    },
  },
  {
    id: 'article-45',
    slug: 'targul-de-craciun-chisinau-2026',
    title: 'Різдвяний і новорічний ярмарок у Кишиневі 2026–2027: програма, ковзанка, що працює',
    seoTitle: 'Різдвяний і новорічний ярмарок у Кишиневі до 17 січня',
    excerpt:
      'Ярмарок на PMAN працює з 5 грудня до 17 січня: ковзанка, будиночок Святого Миколая, графік роботи й програма відкриття.',
    body: [
      'Різдвяний ярмарок у Кишиневі відкрився 5 грудня 2026 року на Площі Великих національних зборів (PMAN) і працює до 17 січня 2027 року. Графік — з 11:00 до 22:00 у робочі дні і з 10:00 до 22:00 у вихідні. Вхід на ярмарок вільний, окремо платиш лише за ковзанку, їжу й атракціони. Організатор — примарія Кишинева.',
      'Програма відкриття 5 грудня починається о 17:00 парадом Святих Миколаїв, який вирушає від Академії наук Молдови. О 17:15 запалюють вогні на головній ялинці міста, далі до 21:30 ідуть концерти — від оркестрів і хорів у програмі «Pastel de iarnă» до музичної частини «Chișinăul de iarnă» і діджей-сету ближче до ночі.',
      'Що працює на ярмарку весь місяць: будиночок Святого Миколая — з 11:00 до 17:00 там майстерні святкових листівок, а з 17:00 до 21:30 можна сфотографуватися з Мошулом; ковзанка — сесії приблизно по 40 хвилин, перша починається о 10:10, останні закінчуються о 22:00; намети ремісників із рукодільними прикрасами та подарунками; традиційна їжа й гарячі напої. Повний графік і новини — на офіційному сайті craciun.chisinau.md.',
      'Ярмарок стоїть у самому центрі, тож його легко поєднати з прогулянкою: поруч Публічний сад «Штефан чел Маре» і Соборний парк із кафедральним собором і дзвіницею, а до найближчих кафе й кондитерських — кілька хвилин пішки. Якщо хочеш спланувати весь місяць, подивись добірку «Куди піти в грудні».',
    ],
    category: 'activities',
    placeSlugs: ['gradina-publica-stefan-cel-mare', 'gradina-catedralei', 'la-placinte-chisinau'],
    eventSlug: 'targul-de-craciun-chisinau-2026',
    keywords: [
      'різдвяний ярмарок Кишинів',
      'Târgul de Crăciun Chișinău 2026',
      'ковзанка Кишинів PMAN',
      'ялинка Кишинів 2026',
      'новорічний Кишинів',
      'новорічний ярмарок Кишинів',
    ],
    publishedAt: '2026-12-01',
    i18n: {
      ru: {
        title: 'Рождественская и новогодняя ярмарка в Кишинёве 2026–2027: программа, каток, что работает',
        seoTitle: 'Рождественская и новогодняя ярмарка в Кишинёве до 17 января',
        keywords: ['рождественская ярмарка Кишинёв', 'новогодняя ярмарка Кишинёв', 'каток PMAN Кишинёв', 'ярмарка в Кишинёве сегодня'],
        excerpt:
          'Ярмарка на PMAN работает с 5 декабря до 17 января: каток, домик Святого Николая, график работы и программа открытия.',
        body: [
          'Рождественская ярмарка в Кишинёве открылась 5 декабря 2026 года на Площади Великого национального собрания (PMAN) и работает до 17 января 2027 года. График — с 11:00 до 22:00 в рабочие дни и с 10:00 до 22:00 в выходные. Вход на ярмарку свободный, платить нужно только за каток, еду и аттракционы. Организатор — примэрия Кишинёва.',
          'Программа открытия 5 декабря начинается в 17:00 парадом Санта-Клаусов, который стартует от Академии наук Молдовы. В 17:15 зажигают огни на главной ёлке города, дальше до 21:30 идут концерты — от оркестров и хоров в программе «Pastel de iarnă» до музыкальной части «Chișinăul de iarnă» и диджей-сета ближе к ночи.',
          'Что работает на ярмарке весь месяц: домик Святого Николая — с 11:00 до 17:00 там мастерские праздничных открыток, а с 17:00 до 21:30 можно сфотографироваться с Мошулом; каток — сеансы примерно по 40 минут, первый начинается в 10:10, последние заканчиваются в 22:00; шатры ремесленников с рукодельными украшениями и подарками; традиционная еда и горячие напитки. Полный график и новости — на официальном сайте craciun.chisinau.md.',
          'Ярмарка стоит в самом центре, так что её легко совместить с прогулкой: рядом Публичный сад «Штефан чел Маре» и Соборный парк с кафедральным собором и колокольней, а до ближайших кафе и кондитерских — несколько минут пешком. Если хочется спланировать весь месяц, посмотрите подборку «Куда пойти в декабре».',
        ],
      },
      ro: {
        title: 'Târgul de Crăciun din Chișinău 2026–2027: program, patinoar, ce funcționează',
        seoTitle: 'Târgul de Crăciun din Chișinău, deschis până pe 17 ianuarie',
        keywords: ['Târgul de Crăciun Chișinău 2026', 'târg de Anul Nou Chișinău', 'patinoar PMAN Chișinău', 'târg Chișinău program'],
        excerpt:
          'Târgul din PMAN funcționează de pe 5 decembrie până pe 17 ianuarie: patinoar, casa lui Moș Crăciun, orarul și programul inaugurării.',
        body: [
          'Târgul de Crăciun din Chișinău s-a deschis pe 5 decembrie 2026 în Piața Marii Adunări Naționale (PMAN) și funcționează până pe 17 ianuarie 2027. Orarul este 11:00–22:00 în zilele lucrătoare și 10:00–22:00 în weekend. Intrarea în târg este liberă — se plătește doar pentru patinoar, mâncare și atracții. Organizator este Primăria Chișinău.',
          'Programul inaugurării din 5 decembrie începe la ora 17:00 cu parada Moșilor Crăciun, care pornește de la Academia de Științe a Moldovei. La 17:15 se aprind luminile pomului principal al orașului, iar până la 21:30 urmează concertele — de la orchestre și coruri în programul „Pastel de iarnă” până la partea muzicală „Chișinăul de iarnă” și un set de DJ spre finalul serii.',
          'Ce funcționează în târg toată luna: casa lui Moș Crăciun — între 11:00 și 17:00 are ateliere de felicitări, iar între 17:00 și 21:30 te poți fotografia cu Moșul; patinoarul — sesiuni de circa 40 de minute, prima începe la 10:10, ultimele se încheie la 22:00; corturile meșterilor populari cu decorațiuni și cadouri lucrate manual; bucate tradiționale și băuturi calde. Orarul complet și noutățile — pe site-ul oficial craciun.chisinau.md.',
          'Târgul este chiar în centru, așa că se combină ușor cu o plimbare: alături se află Grădina Publică „Ștefan cel Mare” și Grădina Catedralei cu catedrala și clopotnița, iar până la cele mai apropiate cafenele și cofetării sunt câteva minute de mers. Dacă vrei să-ți planifici toată luna, vezi selecția „Unde să mergi în decembrie”.',
        ],
      },
    },
  },
  {
    id: 'article-46',
    slug: 'december-chisinau-2026',
    title: 'Куди піти в Кишиневі в грудні 2026: головні події місяця',
    seoTitle: 'Куди піти в грудні в Кишиневі',
    excerpt:
      'Різдвяний ярмарок, концерти на Chișinău Arena, колядки, балет і безкоштовний спорт — календар грудня з датами й цінами.',
    body: [
      'Грудень — найщільніший місяць в афіші Кишинева: святковий ярмарок на PMAN працює весь місяць, а великі зали дають по кілька концертів на тиждень. Якщо планувати один-два виходи, орієнтуйся на три опори місяця: ярмарок у центрі, Chișinău Arena й Палац Націонал із зимовими концертами.',
      'Безкоштовно й без квитків: Різдвяний ярмарок на Площі Великих національних зборів відкривається 5 грудня і працює до 17 січня — ковзанка, будиночок Святого Миколая, намети ремісників. Того ж тижня, 6 грудня, на Малій арені Chișinău Arena проходить чемпіонат Європи з боротьби тринте з вільним входом на трибуни — 19 команд з Європи. 13 грудня в місті біжать Різдвяний марафон.',
      'Концерти й вистави за квитками: K-POP FOREVER 3 грудня і NAVAI 8 грудня на Chișinău Arena; «Ріголетто» в Національній опері 4 грудня, «Лебедине озеро» — 19 грудня; Ion Paladi з колядками 12 грудня; Святослав Вакарчук 15 грудня; Spirit of Smokie в опері 16 грудня; Paula Seling 17 грудня і Lupii lui Calancea 18–19 грудня в Палаці Націонал; китайський цирк ZENsation 22 грудня і «Нервы» 25 грудня на Chișinău Arena. Ціни починаються від 100–200 лей на театральні вистави і від 350–900 лей на великі концерти.',
      'Якщо надворі мороз або дощ, у місті є варіанти під дахом: імерсивні виставки SENSORICA на вулиці Тирасполь працюють до 20 грудня, у Національному музеї історії відкриті «Кукутень–Трипілля» й виставка монет. Детальні добірки — «Куда пойти в плохую погоду» і «Зимові прогулянки Кишиневом», а повний календар із квитковими посиланнями — у розділі «Події».',
    ],
    category: 'activities',
    placeSlugs: ['gradina-publica-stefan-cel-mare', 'malldova-shopping-center', 'teatrul-opera-balet'],
    keywords: [
      'куди піти в грудні Кишинів',
      'афіша Кишинів грудень 2026',
      'новорічний Кишинів',
      'події Кишинів грудень',
      'що робити в Кишиневі взимку',
    ],
    image: '/images/articles/catedrala-iarna.jpg',
    imageCredit: {
      author: 'Keith Ruffles',
      license: 'CC BY 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:Chi%C5%9Fin%C4%83u_orthodox_cathedral_-_panoramio_(1).jpg',
    },
    imageCaption: 'Кафедральний собор узимку',
    publishedAt: '2026-12-01',
    i18n: {
      ru: {
        imageCaption: 'Кафедральный собор зимой',
        title: 'Куда пойти в Кишинёве в декабре 2026: главные события месяца',
        seoTitle: 'Куда пойти в декабре в Кишинёве',
        excerpt:
          'Рождественская ярмарка, концерты на Chișinău Arena, колядки, балет и бесплатный спорт — календарь декабря с датами и ценами.',
        body: [
          'Декабрь — самый плотный месяц в афише Кишинёва: праздничная ярмарка на PMAN работает весь месяц, а большие залы дают по несколько концертов в неделю. Если планируете один-два выхода, ориентируйтесь на три опоры месяца: ярмарку в центре, Chișinău Arena и Национальный дворец с зимними концертами.',
          'Бесплатно и без билетов: Рождественская ярмарка на Площади Великого национального собрания открывается 5 декабря и работает до 17 января — каток, домик Святого Николая, шатры ремесленников. На той же неделе, 6 декабря, на Малой арене Chișinău Arena проходит чемпионат Европы по борьбе трынта со свободным входом на трибуны — 19 команд из Европы. 13 декабря в городе бегут Рождественский марафон.',
          'Концерты и спектакли по билетам: K-POP FOREVER 3 декабря и NAVAI 8 декабря на Chișinău Arena; «Риголетто» в Национальной опере 4 декабря, «Лебединое озеро» — 19 декабря; Ion Paladi с колядками 12 декабря; Святослав Вакарчук 15 декабря; Spirit of Smokie в опере 16 декабря; Paula Seling 17 декабря и Lupii lui Calancea 18–19 декабря в Национальном дворце; китайский цирк ZENsation 22 декабря и «Нервы» 25 декабря на Chișinău Arena. Цены начинаются от 100–200 леев на театральные спектакли и от 350–900 леев на крупные концерты.',
          'Если на улице мороз или дождь, в городе есть варианты под крышей: иммерсивные выставки SENSORICA на улице Тирасполь работают до 20 декабря, в Национальном музее истории открыты «Кукутень–Триполье» и выставка монет. Подробные подборки — «Куда пойти в плохую погоду» и «Зимние прогулки по Кишинёву», а полный календарь со ссылками на билеты — в разделе «События».',
        ],
      },
      ro: {
        imageCaption: 'Catedrala Mitropolitană iarna',
        title: 'Unde să mergi la Chișinău în decembrie 2026: evenimentele lunii',
        seoTitle: 'Unde să mergi în decembrie la Chișinău',
        excerpt:
          'Târgul de Crăciun, concerte la Chișinău Arena, colinde, balet și sport cu intrare liberă — calendarul lunii decembrie cu date și prețuri.',
        body: [
          'Decembrie este luna cea mai încărcată din afișul Chișinăului: târgul de sărbători din PMAN funcționează toată luna, iar sălile mari dau câte câteva concerte pe săptămână. Dacă planifici una-două ieșiri, ține-te de cei trei piloni ai lunii: târgul din centru, Chișinău Arena și Palatul Național cu concertele de iarnă.',
          'Gratuit și fără bilete: Târgul de Crăciun din Piața Marii Adunări Naționale se deschide pe 5 decembrie și funcționează până pe 17 ianuarie — patinoar, casa lui Moș Crăciun, corturile meșterilor. În aceeași săptămână, pe 6 decembrie, în Arena Mică a Chișinău Arena are loc Campionatul European la trântă, cu intrare liberă în tribune — 19 echipe din Europa. Pe 13 decembrie orașul aleargă Maratonul de Crăciun.',
          'Concerte și spectacole cu bilet: K-POP FOREVER pe 3 decembrie și NAVAI pe 8 decembrie la Chișinău Arena; „Rigoletto” la Opera Națională pe 4 decembrie, „Lacul lebedelor” pe 19 decembrie; Ion Paladi cu colinde pe 12 decembrie; Sviatoslav Vakarciuk pe 15 decembrie; Spirit of Smokie la operă pe 16 decembrie; Paula Seling pe 17 decembrie și Lupii lui Calancea pe 18–19 decembrie la Palatul Național; circul chinezesc ZENsation pe 22 decembrie și „Nervy” pe 25 decembrie la Chișinău Arena. Prețurile pornesc de la 100–200 de lei pentru spectacolele de teatru și de la 350–900 de lei pentru concertele mari.',
          'Dacă afară e ger sau ploaie, orașul are variante la interior: expozițiile imersive SENSORICA din strada Tiraspol sunt deschise până pe 20 decembrie, iar la Muzeul Național de Istorie se pot vedea „Cucuteni–Tripolie” și expoziția de monede. Selecțiile detaliate — „Unde mergi pe vreme rea” și „Plimbări de iarnă prin Chișinău”, iar calendarul complet cu linkuri către bilete — în secțiunea „Evenimente”.',
        ],
      },
    },
  },
  {
    id: 'article-47',
    slug: 'navai-chisinau-2026',
    title: 'Концерт NAVAI у Кишиневі 8 грудня',
    seoTitle: 'NAVAI у Кишиневі',
    excerpt:
      'Сольний концерт на Chișinău Arena: дата, час початку, ціни на квитки й правила для дітей.',
    body: [
      'NAVAI виступає в Кишиневі 8 грудня 2026 року на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень). Квиткова платформа LiveTickets вказує початок о 20:00, тоді як на сайті самої арени стоїть 18:00 — найімовірніше, це час відкриття дверей, тож приїжджати варто завчасно.',
      'Концерт спершу мав відбутися 16 жовтня, але його перенесли з технічних причин. Організатори повідомили, що раніше куплені квитки залишаються дійсними на нову дату й обмінювати їх не потрібно — якщо ти брав квиток на жовтень, він працює 8 грудня.',
      'Квитки починаються від 400 лей; найдорожчі категорії — це VIP-пакети, тому верхня межа ціни на арені виглядає дуже високою. Правила для дітей на Chișinău Arena такі: до 6 років — безкоштовно на руках у дорослого, 7–12 років — за квитком і лише на трибуни в супроводі дорослого, 12–14 років — у всі зони за квитком, але теж із дорослим.',
      'Chișinău Arena стоїть за межами центру, у Стеучень: громадським транспортом це приблизно 30–40 хвилин, ходять тролейбус 32 і автобуси 2, 37, 47, 48, 52. Повечеряти краще в місті до виїзду. У грудні на цій же сцені — Ion Paladi з колядками 12 грудня, цирк ZENsation 22 грудня і «Нервы» 25 грудня.',
    ],
    category: 'activities',
    placeSlugs: ['andys-pizza-moscova', 'oliva-moscova', 'malldova-shopping-center'],
    keywords: ['NAVAI Кишинів', 'NAVAI концерт квитки', 'Chișinău Arena грудень', 'концерт Кишинів 8 грудня'],
    image: '/images/articles/chisinau-arena-concert.jpg',
    imageCredit: {
      author: 'Gikü',
      license: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Arena_Chi%C8%99in%C4%83u,_interior_-_dec_2025_-_02.jpg',
    },
    imageCaption: 'Зал Chișinău Arena під час концерту',
    publishedAt: '2026-12-01',
    i18n: {
      ru: {
        imageCaption: 'Зал Chișinău Arena во время концерта',
        title: 'Концерт NAVAI в Кишинёве 8 декабря',
        seoTitle: 'NAVAI в Кишинёве',
        excerpt:
          'Сольный концерт на Chișinău Arena: дата, время начала, цены на билеты и правила для детей.',
        body: [
          'NAVAI выступает в Кишинёве 8 декабря 2026 года на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень). Билетная платформа LiveTickets указывает начало в 20:00, тогда как на сайте самой арены стоит 18:00 — скорее всего, это время открытия дверей, так что приезжать стоит заранее.',
          'Концерт сначала должен был пройти 16 октября, но его перенесли по техническим причинам. Организаторы сообщили, что купленные ранее билеты остаются действительными на новую дату и обменивать их не нужно — если вы брали билет на октябрь, он работает 8 декабря.',
          'Билеты начинаются от 400 леев; самые дорогие категории — это VIP-пакеты, поэтому верхняя граница цены на арене выглядит очень высокой. Правила для детей на Chișinău Arena такие: до 6 лет — бесплатно на руках у взрослого, 7–12 лет — по билету и только на трибуны в сопровождении взрослого, 12–14 лет — во все зоны по билету, но тоже со взрослым.',
          'Chișinău Arena находится за пределами центра, в Стэучень: общественным транспортом это примерно 30–40 минут, ходят троллейбус 32 и автобусы 2, 37, 47, 48, 52. Поужинать лучше в городе до выезда. В декабре на этой же сцене — Ion Paladi с колядками 12 декабря, цирк ZENsation 22 декабря и «Нервы» 25 декабря.',
        ],
      },
      ro: {
        imageCaption: 'Sala Chișinău Arena în timpul unui concert',
        title: 'Concert NAVAI la Chișinău pe 8 decembrie',
        seoTitle: 'NAVAI la Chișinău',
        excerpt:
          'Concert solo la Chișinău Arena: data, ora începerii, prețurile biletelor și regulile pentru copii.',
        body: [
          'NAVAI cântă la Chișinău pe 8 decembrie 2026, la Chișinău Arena (Calea Orheiului 130, Stăuceni). Platforma de bilete LiveTickets indică ora 20:00 pentru începutul concertului, în timp ce pe site-ul arenei apare ora 18:00 — cel mai probabil ora deschiderii ușilor, așa că merită să ajungi mai devreme.',
          'Concertul trebuia să aibă loc inițial pe 16 octombrie, dar a fost amânat din motive tehnice. Organizatorii au anunțat că biletele cumpărate anterior rămân valabile pentru noua dată și nu trebuie schimbate — dacă ai luat bilet pentru octombrie, el funcționează pe 8 decembrie.',
          'Biletele pornesc de la 400 de lei; categoriile cele mai scumpe sunt pachete VIP, de aceea limita superioară anunțată de arenă pare foarte mare. Regulile pentru copii la Chișinău Arena: până la 6 ani — gratuit, în brațele unui adult; 7–12 ani — cu bilet și doar în tribune, însoțiți de un adult; 12–14 ani — în toate zonele cu bilet, dar tot însoțiți.',
          'Chișinău Arena se află în afara centrului, la Stăuceni: cu transportul public înseamnă circa 30–40 de minute, circulă troleibuzul 32 și autobuzele 2, 37, 47, 48, 52. Cina e mai simplă în oraș, înainte de plecare. În decembrie, pe aceeași scenă — Ion Paladi cu colinde pe 12 decembrie, circul ZENsation pe 22 decembrie și „Nervy” pe 25 decembrie.',
        ],
      },
    },
  },
  {
    id: 'article-48',
    slug: 'campionatul-european-tranta-chisinau-2026',
    title: 'Чемпіонат Європи з боротьби тринте в Кишиневі 6 грудня — вхід вільний',
    seoTitle: 'Чемпіонат Європи з тринте',
    excerpt:
      '19 команд з Європи на Малій арені Chișinău Arena. Що таке тринте, коли дивитися і чому це безкоштовно.',
    body: [
      '6 грудня 2026 року на Малій арені Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) проходить чемпіонат Європи з боротьби тринте серед дорослих. Вхід на трибуни вільний — це одна з небагатьох великих спортивних подій у місті, за яку не потрібно платити.',
      'Тринте — традиційна молдовська боротьба: суперники беруться за пояс і намагаються покласти один одного на землю, не відпускаючи захвату. Схема нагадує інші національні види боротьби регіону, а в Молдові тринте має статус традиційного спорту, тож чемпіонат Європи тут — подія не лише спортивна, а й етнографічна.',
      'На килим виходять 19 команд: Молдова, Румунія, Латвія, Литва, Монако, Греція, Туреччина, Італія, Північна Македонія, Сербія, Естонія, Болгарія, Австрія, Португалія, Велика Британія, Бельгія, Польща, Україна та Угорщина. Точний час початку сутичок на момент публікації організатори не оголосили — розклад варто перевірити на arenachisinau.md перед виїздом.',
      'Мала арена — окремий зал у комплексі Chișinău Arena, дорога туди з центру займає 30–40 хвилин громадським транспортом (тролейбус 32, автобуси 2, 37, 47, 48, 52). Того ж тижня в місті відкривається Різдвяний ярмарок на PMAN, тож день можна скласти з обох подій.',
    ],
    category: 'activities',
    placeSlugs: ['chisinau-bouldering-project', 'global-fitness-mircea', 'andys-pizza-moscova'],
    keywords: [
      'тринте Кишинів',
      'чемпіонат Європи боротьба Кишинів',
      'безкоштовний спорт Кишинів',
      'Chișinău Arena спорт',
    ],
    image: '/images/articles/chisinau-arena-sala.jpg',
    imageCredit: {
      author: 'Gikü',
      license: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Arena_Chi%C8%99in%C4%83u,_interior_-_dec_2025_-_01.jpg',
    },
    imageCaption: 'Chișinău Arena, де проходить подія',
    publishedAt: '2026-12-01',
    i18n: {
      ru: {
        imageCaption: 'Chișinău Arena, где проходит событие',
        title: 'Чемпионат Европы по борьбе трынта в Кишинёве 6 декабря — вход свободный',
        seoTitle: 'Чемпионат Европы по трынте',
        excerpt:
          '19 команд из Европы на Малой арене Chișinău Arena. Что такое трынта, когда смотреть и почему это бесплатно.',
        body: [
          '6 декабря 2026 года на Малой арене Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) проходит чемпионат Европы по борьбе трынта среди взрослых. Вход на трибуны свободный — это одно из немногих крупных спортивных событий в городе, за которое не нужно платить.',
          'Трынта — традиционная молдавская борьба: соперники берутся за пояс и пытаются положить друг друга на землю, не отпуская захвата. Схема напоминает другие национальные виды борьбы региона, а в Молдове трынта имеет статус традиционного спорта, так что чемпионат Европы здесь — событие не только спортивное, но и этнографическое.',
          'На ковёр выходят 19 команд: Молдова, Румыния, Латвия, Литва, Монако, Греция, Турция, Италия, Северная Македония, Сербия, Эстония, Болгария, Австрия, Португалия, Великобритания, Бельгия, Польша, Украина и Венгрия. Точное время начала схваток на момент публикации организаторы не объявили — расписание стоит проверить на arenachisinau.md перед выездом.',
          'Малая арена — отдельный зал в комплексе Chișinău Arena, дорога туда из центра занимает 30–40 минут общественным транспортом (троллейбус 32, автобусы 2, 37, 47, 48, 52). На той же неделе в городе открывается Рождественская ярмарка на PMAN, так что день можно собрать из обоих событий.',
        ],
      },
      ro: {
        imageCaption: 'Chișinău Arena, unde are loc evenimentul',
        title: 'Campionatul European la trântă la Chișinău pe 6 decembrie — intrare liberă',
        seoTitle: 'Campionatul European la trântă',
        excerpt:
          '19 echipe din Europa în Arena Mică a Chișinău Arena. Ce este trânta, când se vede și de ce intrarea e gratuită.',
        body: [
          'Pe 6 decembrie 2026, în Arena Mică a Chișinău Arena (Calea Orheiului 130, Stăuceni) are loc Campionatul European la trântă, categoria seniori. Intrarea în tribune este liberă — unul dintre puținele evenimente sportive mari din oraș pentru care nu trebuie să plătești.',
          'Trânta este lupta tradițională moldovenească: adversarii se prind de cingătoare și încearcă să se doboare la pământ fără a slăbi priza. Schema seamănă cu alte lupte naționale din regiune, iar în Moldova trânta are statut de sport tradițional, așa că un campionat european aici este un eveniment nu doar sportiv, ci și etnografic.',
          'Pe covor intră 19 echipe: Republica Moldova, România, Letonia, Lituania, Monaco, Grecia, Turcia, Italia, Macedonia de Nord, Serbia, Estonia, Bulgaria, Austria, Portugalia, Marea Britanie, Belgia, Polonia, Ucraina și Ungaria. Ora exactă de început a întâlnirilor nu a fost anunțată de organizatori la momentul publicării — merită verificat programul pe arenachisinau.md înainte de a porni.',
          'Arena Mică este o sală separată din complexul Chișinău Arena, iar drumul din centru durează 30–40 de minute cu transportul public (troleibuzul 32, autobuzele 2, 37, 47, 48, 52). În aceeași săptămână se deschide Târgul de Crăciun din PMAN, așa că ziua poate fi construită din ambele evenimente.',
        ],
      },
    },
  },
  {
    id: 'article-49',
    slug: 'spirit-of-smokie-chisinau-2026',
    title: 'Spirit of Smokie в Кишиневі 16 грудня: хіти Smokie в Національній опері',
    seoTitle: 'Spirit of Smokie в Кишиневі',
    excerpt:
      'Дін Бартон і проєкт Spirit of Smokie на сцені опери: дата, час, ціни й що це за склад.',
    body: [
      '16 грудня 2026 року о 19:00 на сцені Національного театру опери та балету ім. Марії Бієшу (бул. Штефан чел Маре, 152) виступає Spirit of Smokie. Квитки коштують від 500 до 900 лей і продаються на LiveTickets.',
      'Солістом проєкту є Дін Бартон — син Алана Бартона, одного з вокалістів Smokie. У програмі головні пісні гурту: «Living Next Door to Alice», «Needles and Pins», «Oh Carol» та інші. Важливо розуміти, що це не оригінальний склад Smokie, а проєкт, який зберігає звучання гурту — купуючи квиток, варто очікувати саме цього формату.',
      'Для концерту в опері зал працює на користь матеріалу: акустика розрахована на живий звук без надмірного підсилення, а крісла з нумерацією означають, що місце визначає ціну квитка. Якщо хочеш бачити солістів зблизька, бери партер; верхні яруси дешевші й цілком пристойно звучать.',
      'Театр стоїть просто на бульварі Штефан чел Маре, у центрі, тож повечеряти можна за кілька хвилин пішки, а після концерту легко дійти до Різдвяного ярмарку на PMAN, який у грудні працює до 22:00. Того ж тижня в місті — Святослав Вакарчук 15 грудня і Paula Seling з колядками 17 грудня.',
    ],
    category: 'activities',
    placeSlugs: ['teatrul-opera-balet', 'fuior-gourmet-chisinau', 'bouchee-stefan-cel-mare'],
    eventSlug: 'spirit-of-smokie-chisinau-2026',
    keywords: [
      'Spirit of Smokie Кишинів',
      'Smokie концерт Кишинів',
      'опера Кишинів концерт',
      'квитки Spirit of Smokie',
    ],
    publishedAt: '2026-12-01',
    i18n: {
      ru: {
        title: 'Spirit of Smokie в Кишинёве 16 декабря: хиты Smokie в Национальной опере',
        seoTitle: 'Spirit of Smokie в Кишинёве',
        excerpt:
          'Дин Бартон и проект Spirit of Smokie на сцене оперы: дата, время, цены и что это за состав.',
        body: [
          '16 декабря 2026 года в 19:00 на сцене Национального театра оперы и балета им. Марии Биешу (бул. Штефан чел Маре, 152) выступает Spirit of Smokie. Билеты стоят от 500 до 900 леев и продаются на LiveTickets.',
          'Солист проекта — Дин Бартон, сын Алана Бартона, одного из вокалистов Smokie. В программе главные песни группы: «Living Next Door to Alice», «Needles and Pins», «Oh Carol» и другие. Важно понимать, что это не оригинальный состав Smokie, а проект, сохраняющий звучание группы — покупая билет, стоит ожидать именно такого формата.',
          'Для такого концерта зал оперы работает в плюс: акустика рассчитана на живой звук без избыточного усиления, а нумерованные кресла означают, что место определяет цену билета. Если хочется видеть солистов вблизи, берите партер; верхние ярусы дешевле и звучат вполне достойно.',
          'Театр стоит прямо на бульваре Штефан чел Маре, в центре, так что поужинать можно в нескольких минутах пешком, а после концерта легко дойти до Рождественской ярмарки на PMAN, которая в декабре работает до 22:00. На той же неделе в городе — Святослав Вакарчук 15 декабря и Paula Seling с колядками 17 декабря.',
        ],
      },
      ro: {
        title: 'Spirit of Smokie la Chișinău pe 16 decembrie: hiturile Smokie la Opera Națională',
        seoTitle: 'Spirit of Smokie la Chișinău',
        excerpt:
          'Dean Barton și proiectul Spirit of Smokie pe scena operei: data, ora, prețurile și ce componență urcă pe scenă.',
        body: [
          'Pe 16 decembrie 2026, de la ora 19:00, pe scena Teatrului Național de Operă și Balet „Maria Bieșu” (bd. Ștefan cel Mare 152) cântă Spirit of Smokie. Biletele costă între 500 și 900 de lei și se vând pe LiveTickets.',
          'Solistul proiectului este Dean Barton — fiul lui Alan Barton, una dintre vocile trupei Smokie. În program intră piesele principale ale trupei: „Living Next Door to Alice”, „Needles and Pins”, „Oh Carol” și altele. De știut: nu este componența originală Smokie, ci un proiect care păstrează sonoritatea trupei — merită să cumperi biletul cu această așteptare.',
          'Pentru un astfel de concert, sala operei lucrează în favoarea muzicii: acustica e făcută pentru sunet live, fără amplificare excesivă, iar locurile numerotate înseamnă că poziția în sală determină prețul biletului. Dacă vrei să vezi soliștii de aproape, ia parter; balcoanele sunt mai ieftine și sună în continuare bine.',
          'Teatrul se află chiar pe bulevardul Ștefan cel Mare, în centru, așa că poți cina la câteva minute de mers, iar după concert ajungi ușor la Târgul de Crăciun din PMAN, deschis în decembrie până la 22:00. În aceeași săptămână, în oraș — Sviatoslav Vakarciuk pe 15 decembrie și Paula Seling cu colinde pe 17 decembrie.',
        ],
      },
    },
  },
  {
    id: 'article-50',
    slug: 'lupii-lui-calancea-concert-de-iarna-chisinau-2026',
    title: 'Lupii lui Calancea: зимовий концерт у Кишиневі 18 і 19 грудня',
    seoTitle: 'Lupii lui Calancea в Кишиневі',
    excerpt:
      'Два вечори в Палаці Націонал разом із Taraful Haitei: дати, час, ціни й правила для дітей.',
    body: [
      'Lupii lui Calancea дають зимовий концерт у Палаці Націонал «Ніколае Сулак» (вул. Пушкіна, 21) двічі — 18 і 19 грудня 2026 року, обидва вечори о 19:00. Квитки коштують 350–800 лей і продаються на iTicket.',
      'Гурт грає фолк у сучасному обробленні, і зимова програма побудована на колядках і традиціях сезону. На сцені разом із Lupii lui Calancea — Taraful Haitei та запрошені гості, тож це радше велика святкова програма, ніж звичайний клубний концерт.',
      'Практичне: діти до 6 років включно проходять безкоштовно на руках у дорослого з квитком, з 7 років потрібен окремий квиток. Два вечори поспіль означають, що на один із них квитки зазвичай лишаються довше — якщо на 18-те все розкупили, варто перевірити 19-те.',
      'Палац Націонал стоїть на вулиці Пушкіна в центрі, за кілька хвилин від бульвару Штефан чел Маре — після концерту можна дійти до Різдвяного ярмарку на PMAN. У грудні на цій же сцені виступають Paula Seling 17 грудня, а тижнем раніше — Plăieșii з колядками.',
    ],
    category: 'activities',
    placeSlugs: ['torro-burgers-puskin', 'wine-gogh-puskin', 'gradina-publica-stefan-cel-mare'],
    eventSlug: 'lupii-lui-calancea-concert-de-iarna-2026',
    keywords: [
      'Lupii lui Calancea Кишинів',
      'зимовий концерт Кишинів',
      'колядки Кишинів 2026',
      'Палац Націонал концерт',
    ],
    publishedAt: '2026-12-01',
    i18n: {
      ru: {
        title: 'Lupii lui Calancea: зимний концерт в Кишинёве 18 и 19 декабря',
        seoTitle: 'Lupii lui Calancea в Кишинёве',
        excerpt:
          'Два вечера в Национальном дворце вместе с Taraful Haitei: даты, время, цены и правила для детей.',
        body: [
          'Lupii lui Calancea дают зимний концерт в Национальном дворце «Николае Сулак» (ул. Пушкина, 21) дважды — 18 и 19 декабря 2026 года, оба вечера в 19:00. Билеты стоят 350–800 леев и продаются на iTicket.',
          'Группа играет фолк в современной обработке, и зимняя программа построена на колядках и традициях сезона. На сцене вместе с Lupii lui Calancea — Taraful Haitei и приглашённые гости, так что это скорее большая праздничная программа, чем обычный клубный концерт.',
          'Практическое: дети до 6 лет включительно проходят бесплатно на руках у взрослого с билетом, с 7 лет нужен отдельный билет. Два вечера подряд означают, что на один из них билеты обычно остаются дольше — если на 18-е всё раскупили, стоит проверить 19-е.',
          'Национальный дворец стоит на улице Пушкина в центре, в нескольких минутах от бульвара Штефан чел Маре — после концерта можно дойти до Рождественской ярмарки на PMAN. В декабре на этой же сцене выступают Paula Seling 17 декабря, а неделей раньше — Plăieșii с колядками.',
        ],
      },
      ro: {
        title: 'Lupii lui Calancea: concert de iarnă la Chișinău pe 18 și 19 decembrie',
        seoTitle: 'Lupii lui Calancea la Chișinău',
        excerpt:
          'Două seri la Palatul Național împreună cu Taraful Haitei: datele, ora, prețurile și regulile pentru copii.',
        body: [
          'Lupii lui Calancea susțin concertul de iarnă la Palatul Național „Nicolae Sulac” (str. Pușkin 21) de două ori — pe 18 și 19 decembrie 2026, ambele seri de la ora 19:00. Biletele costă 350–800 de lei și se vând pe iTicket.',
          'Trupa cântă folk în aranjamente contemporane, iar programul de iarnă este construit pe colinde și pe tradițiile sezonului. Pe scenă, alături de Lupii lui Calancea — Taraful Haitei și invitați speciali, așa că este mai degrabă un spectacol mare de sărbători decât un concert obișnuit de club.',
          'Partea practică: copiii până la 6 ani inclusiv intră gratuit, în brațele unui adult cu bilet, iar de la 7 ani este nevoie de bilet separat. Două seri consecutive înseamnă că la una dintre ele biletele se găsesc de obicei mai mult timp — dacă pe 18 s-a vândut tot, merită verificată seara de 19.',
          'Palatul Național se află pe strada Pușkin, în centru, la câteva minute de bulevardul Ștefan cel Mare — după concert poți ajunge pe jos la Târgul de Crăciun din PMAN. În decembrie, pe aceeași scenă cântă Paula Seling pe 17 decembrie, iar cu o săptămână mai devreme — Plăieșii cu colinde.',
        ],
      },
    },
  },
  {
    id: 'article-51',
    slug: 'sensorica-origins-japan-dreams-chisinau-2026',
    title: 'SENSORICA в Кишиневі: дві імерсивні виставки до 20 грудня',
    seoTitle: 'Виставка SENSORICA в Кишиневі',
    excerpt:
      '«Origins» і «Japan Dreams» в одному квитку: графік роботи, ціни й чому це вдалий варіант у погану погоду.',
    body: [
      'Простір Sensorica на вулиці Тирасполь, 5 показує дві імерсивні виставки, які входять в одне відвідування: «Origins» і «Japan Dreams». Обидві працюють до 20 грудня 2026 року, квитки — 140–660 лей залежно від категорії, продаються на iTicket.',
      '«Origins» — це інтерактивні інсталяції, що реагують на рух і дотик: зображення й звук змінюються залежно від того, що робить відвідувач. «Japan Dreams» побудована на японській естетиці — укійо-е, сакура, йокаї та традиційні ритуали на інтерактивних екранах. Формат підходить і дорослим, і дітям: тут не потрібно нічого читати, щоб щось відчути.',
      'Графік: з вівторка по пʼятницю з 13:00 до 20:00, у суботу й неділю з 11:00 до 20:00, понеділок — вихідний. Корисна деталь: квиток не привʼязаний до конкретного дня чи години — він дійсний у будь-який робочий день виставки, поки не просканований. Тож можна купити заздалегідь і піти тоді, коли зручно.',
      'Для грудня це один із найкращих варіантів «під дахом»: виставка закривається 20 грудня, тож тягнути до свят не варто. Інші ідеї на холодну погоду — у добірці «Куда пойти в плохую погоду», а ще в Національному музеї історії зараз відкриті «Кукутень–Трипілля» й виставка монет.',
    ],
    category: 'activities',
    placeSlugs: ['the-box-tighina', 'nest-specialty-coffee-tighina', 'covrigo-zelinski'],
    eventSlug: 'sensorica-origins-japan-dreams-2026',
    keywords: [
      'SENSORICA Кишинів',
      'імерсивна виставка Кишинів',
      'Japan Dreams Chișinău',
      'виставки Кишинів грудень',
    ],
    publishedAt: '2026-12-01',
    i18n: {
      ru: {
        title: 'SENSORICA в Кишинёве: две иммерсивные выставки до 20 декабря',
        seoTitle: 'Выставка SENSORICA в Кишинёве',
        excerpt:
          '«Origins» и «Japan Dreams» в одном билете: график работы, цены и почему это удачный вариант в плохую погоду.',
        body: [
          'Пространство Sensorica на улице Тирасполь, 5 показывает две иммерсивные выставки, которые входят в одно посещение: «Origins» и «Japan Dreams». Обе работают до 20 декабря 2026 года, билеты — 140–660 леев в зависимости от категории, продаются на iTicket.',
          '«Origins» — это интерактивные инсталляции, реагирующие на движение и прикосновение: изображение и звук меняются в зависимости от того, что делает посетитель. «Japan Dreams» построена на японской эстетике — укиё-э, сакура, ёкаи и традиционные ритуалы на интерактивных экранах. Формат подходит и взрослым, и детям: здесь не нужно ничего читать, чтобы что-то почувствовать.',
          'График: со вторника по пятницу с 13:00 до 20:00, в субботу и воскресенье с 11:00 до 20:00, понедельник — выходной. Полезная деталь: билет не привязан к конкретному дню или часу — он действителен в любой рабочий день выставки, пока не просканирован. Так что можно купить заранее и пойти тогда, когда удобно.',
          'Для декабря это один из лучших вариантов «под крышей»: выставка закрывается 20 декабря, так что тянуть до праздников не стоит. Другие идеи на холодную погоду — в подборке «Куда пойти в плохую погоду», а ещё в Национальном музее истории сейчас открыты «Кукутень–Триполье» и выставка монет.',
        ],
      },
      ro: {
        title: 'SENSORICA la Chișinău: două expoziții imersive până pe 20 decembrie',
        seoTitle: 'Expoziția SENSORICA la Chișinău',
        excerpt:
          '„Origins” și „Japan Dreams” cu un singur bilet: orarul, prețurile și de ce e o variantă bună pe vreme rea.',
        body: [
          'Spațiul Sensorica din strada Tiraspol 5 găzduiește două expoziții imersive incluse într-o singură vizită: „Origins” și „Japan Dreams”. Ambele sunt deschise până pe 20 decembrie 2026, iar biletele costă 140–660 de lei în funcție de categorie și se vând pe iTicket.',
          '„Origins” sunt instalații interactive care reacționează la mișcare și atingere: imaginea și sunetul se schimbă în funcție de ce face vizitatorul. „Japan Dreams” pornește de la estetica japoneză — ukiyo-e, sakura, yōkai și ritualuri tradiționale pe ecrane interactive. Formatul merge atât pentru adulți, cât și pentru copii: nu trebuie să citești nimic ca să simți ceva.',
          'Orarul: de marți până vineri între 13:00 și 20:00, sâmbătă și duminică între 11:00 și 20:00, luni — zi liberă. Un detaliu util: biletul nu este legat de o zi sau o oră anume — rămâne valabil în orice zi de expoziție, atât timp cât nu a fost scanat. Deci îl poți cumpăra din timp și merge când îți convine.',
          'Pentru decembrie este una dintre cele mai bune variante „la interior”: expoziția se închide pe 20 decembrie, așa că nu merită amânată până la sărbători. Alte idei pentru vremea rece — în selecția „Unde mergi pe vreme rea”, iar la Muzeul Național de Istorie sunt deschise acum „Cucuteni–Tripolie” și expoziția de monede.',
        ],
      },
    },
  },
  {
    id: 'article-52',
    slug: 'nervy-chisinau-2026',
    title: '«Нервы» в Кишиневі 25 грудня: концерт на Chișinău Arena',
    seoTitle: '«Нервы» в Кишиневі',
    excerpt:
      'Дата, час, шість категорій квитків і як дістатися до арени — усе про концерт 25 грудня.',
    body: [
      'Гурт «Нервы» виступає в Кишиневі 25 грудня 2026 року на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень). Двері відкриваються о 18:00, початок концерту — о 20:00. Квитки продаються на LiveTickets, ціни починаються від 400 лей.',
      'Кишинів — частина європейського туру гурту, який включає також Іспанію, Португалію, Ірландію, Велику Британію та Сербію. Тобто до Молдови колектив приїжджає з уже відпрацьованою програмою, а не з першим концертом туру.',
      'Квитки поділені на шість категорій — від загального входу й фан-зони до преміальних варіантів, які включають підписаний постер і зустріч із музикантами після концерту. Якщо хочеш бути близько до сцени, дивись саме на фан-зону: на великій арені різниця між секторами відчутна.',
      'Дорога: до Chișinău Arena ходять тролейбус 32 і автобуси 2, 37, 47, 48, 52, з центру це приблизно 30–40 хвилин. 25 грудня — католицьке Різдво й вихідний, тож транспорт може ходити за святковим графіком; зворотну дорогу краще продумати заздалегідь. У ці ж дні в центрі працює Різдвяний ярмарок на PMAN.',
    ],
    category: 'activities',
    image: '/images/articles/nervy-band-2020.jpg',
    imageCredit: {
      author: 'Страна FM',
      license: 'CC BY 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:%D0%9D%D0%B5%D1%80%D0%B2%D1%8B_(%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D0%B0)_2020.jpg',
    },
    gallery: [
      {
        src: '/images/articles/nervy-live-spb-2017.jpg',
        caption: '«Нервы» на сцені: концерт у Санкт-Петербурзі, 2017 рік',
        credit: {
          author: 'Ru Bash',
          license: 'CC BY-SA 3.0',
          url: 'https://commons.wikimedia.org/wiki/File:%D0%9A%D0%BE%D0%BD%D1%86%D0%B5%D1%80%D1%82_%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D1%8B_%C2%AB%D0%9D%D0%B5%D1%80%D0%B2%D1%8B%C2%BB_%D0%B2_%D0%A1%D0%B0%D0%BD%D0%BA%D1%82-%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3%D0%B5.png',
        },
      },
      {
        src: '/images/articles/nervy-milkovsky-2019.jpg',
        caption: 'Женя Мільковський — вокаліст і автор пісень гурту',
        credit: {
          author: 'Sonya Polua',
          license: 'CC BY-SA 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:%D0%96%D0%B5%D0%BD%D1%8F%D0%9C%D0%B8%D0%BB%D1%8C%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9.jpg',
        },
      },
    ],
    placeSlugs: ['torro-burgers-puskin', 'andys-pizza-moscova', 'oliva-moscova'],
    eventSlug: 'nervy-chisinau-2026',
    keywords: [
      'Нервы Кишинів',
      'NERVY концерт Кишинів',
      'Chișinău Arena 25 грудня',
      'квитки Нервы Кишинів',
    ],
    publishedAt: '2026-12-01',
    i18n: {
      ru: {
        title: '«Нервы» в Кишинёве 25 декабря: концерт на Chișinău Arena',
        seoTitle: '«Нервы» в Кишинёве',
        excerpt:
          'Дата, время, шесть категорий билетов и как добраться до арены — всё о концерте 25 декабря.',
        body: [
          'Группа «Нервы» выступает в Кишинёве 25 декабря 2026 года на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень). Двери открываются в 18:00, начало концерта — в 20:00. Билеты продаются на LiveTickets, цены начинаются от 400 леев.',
          'Кишинёв — часть европейского тура группы, который включает также Испанию, Португалию, Ирландию, Великобританию и Сербию. То есть в Молдову коллектив приезжает с уже обкатанной программой, а не с первым концертом тура.',
          'Билеты поделены на шесть категорий — от общего входа и фан-зоны до премиальных вариантов, которые включают подписанный постер и встречу с музыкантами после концерта. Если хочется быть близко к сцене, смотрите именно на фан-зону: на большой арене разница между секторами ощутима.',
          'Дорога: до Chișinău Arena ходят троллейбус 32 и автобусы 2, 37, 47, 48, 52, из центра это примерно 30–40 минут. 25 декабря — католическое Рождество и выходной, так что транспорт может ходить по праздничному графику; обратную дорогу лучше продумать заранее. В эти же дни в центре работает Рождественская ярмарка на PMAN.',
        ],
        gallery: [
          '«Нервы» на сцене: концерт в Санкт-Петербурге, 2017 год',
          'Женя Мильковский — вокалист и автор песен группы',
        ],
      },
      ro: {
        title: '„Nervy” la Chișinău pe 25 decembrie: concert la Chișinău Arena',
        seoTitle: '„Nervy” la Chișinău',
        excerpt:
          'Data, ora, cele șase categorii de bilete și cum ajungi la arenă — tot despre concertul din 25 decembrie.',
        body: [
          'Trupa „Nervy” cântă la Chișinău pe 25 decembrie 2026, la Chișinău Arena (Calea Orheiului 130, Stăuceni). Ușile se deschid la 18:00, iar concertul începe la 20:00. Biletele se vând pe LiveTickets, cu prețuri de la 400 de lei.',
          'Chișinăul face parte din turneul european al trupei, care include și Spania, Portugalia, Irlanda, Marea Britanie și Serbia. Altfel spus, trupa ajunge în Moldova cu un program deja rodat, nu cu primul concert al turneului.',
          'Biletele sunt împărțite în șase categorii — de la accesul general și fan-zone până la variante premium, care includ un poster semnat și o întâlnire cu muzicienii după concert. Dacă vrei să fii aproape de scenă, uită-te la fan-zone: într-o arenă mare, diferența dintre sectoare se simte.',
          'Drumul: până la Chișinău Arena circulă troleibuzul 32 și autobuzele 2, 37, 47, 48, 52, iar din centru durează circa 30–40 de minute. Pe 25 decembrie este Crăciunul pe stil nou și zi liberă, deci transportul poate circula după un program de sărbătoare; merită să-ți planifici din timp întoarcerea. În aceleași zile, în centru funcționează Târgul de Crăciun din PMAN.',
        ],
        gallery: [
          '„Nervy” pe scenă: concert la Sankt Petersburg, 2017',
          'Jenea Milkovski — solistul și compozitorul trupei',
        ],
      },
    },
  },
  {
    id: 'article-53',
    slug: 'day-trips-from-chisinau',
    title: 'Куди поїхати з Кишинева на один день: винарні, печерний монастир і фортеця',
    seoTitle: 'Куди поїхати з Кишинева на один день',
    excerpt:
      'Кріково, Мілештій Мічь, Castel Mimi, Орхеюл Векь і Сорока — ціни, графіки роботи й головна пастка з попереднім записом.',
    keywords: [
      'куди поїхати з кишинева',
      'екскурсії з кишинева на один день',
      'кріково екскурсія ціна',
      'орхеюл векь як доїхати',
      'винні тури молдова',
      'фортеця сорока',
      'castel mimi тури',
    ],
    body: [
      'Кишинів неспішно обходиться за два дні. Саме тому найцікавіше у Молдові починається за містом — від 15 до 160 кілометрів від центру. Нижче пʼять напрямків, куди реально зʼїздити і повернутися того ж дня, з цінами й графіками роботи з офіційних сайтів самих місць.',
      'Почнемо з пастки, через яку люди марно витрачають вихідний: у молдовські винарні не можна просто приїхати. Усі великі підвали приймають лише за попереднім записом, бо екскурсія йде підземними вулицями з групою й гідом у конкретно призначений час. Телефонувати варто щонайменше за день, а на вихідні — за кілька.',
      'Кріково — 15 кілометрів на північ, найвідоміші підземні галереї країни. Екскурсії тривають від 1 години 10 хвилин до 4 годин: базове «Підземне місто» без дегустації коштує 400 лей, програма з чотирма винами — 700 лей, з сімома — 950 лей, а VIP на чотири години з девʼятьма винами — 3 100 лей. Є два дешевші варіанти, про які зазвичай не знають: «Matinal» за 250 лей — та сама екскурсія без дегустації, але тільки з понеділка по пʼятницю рівно о 10:00, і соціальний пакет за 200 лей для груп від 15 осіб. Найдорожчі програми вимагають групи від чотирьох людей. Приймають у будні з 10:00 до 20:00, у суботу й неділю — до 18:00.',
      'Мілештій Мічь — 20 кілометрів на південь, сусід Кріково, відомий рекордом Гіннеса за розміром винної колекції. Їхній сайт закритий для автоматичного читання, тому цін і графіка я звідти не беру — і вигадувати не буду. Умови уточнюйте в них напряму; правило з попереднім записом діє так само.',
      'Castel Mimi — 35 кілометрів на південний схід, у селі Бульбоака: садиба з підвалами, які понад сто тридцять років тому будував Костянтин Мімі. Тури починаються від 400 лей за годину з десятьма хвилинами в історичних підвалах і доходять до 3 000 лей за тригодинного «The Governor» зі старою колекцією та закритими підвалами. Окремо є майстер-клас «зроби власне вино» за 850 лей з людини: купажуєш три сорти й сам малюєш етикетку. Дітям до 12 років вхід безкоштовний, 13–17 років — 100 лей. Усі візити тільки за записом, телефон +373 620 01893.',
      'Орхеюл Векь — 60 кілометрів на північ, і це єдиний напрямок зі списку, куди можна поїхати без запису й без машини. Печерний монастир у скелі над Реутом, вхід на територію — 20 лей, для студентів, школярів, пенсіонерів і людей з інвалідністю 10 лей, дошкільнятам безкоштовно. Гід на групу до десяти осіб коштує 200 лей румунською або 300 лей російською, англійською, французькою чи італійською, екскурсія триває близько півтори години. Парковка для легкової — 30 лей. Інформаційний пункт у Бутучень працює в будні з 8:00 до 18:00, у вихідні — до 20:00; сама резервація відкрита цілодобово, але до ядра з памʼятками радять заходити з 8:00 до 18:00, поки видно дорогу.',
      'Сорока — 160 кілометрів на північ, найдальша точка і єдина, заради якої варто виїхати рано. Фортеця XV століття над Дністром знову приймає відвідувачів після оновлення експозицій. Працює з середи по неділю з 9:00 до 18:00 з перервою на обід з 13:00 до 14:00, понеділок і вівторок — вихідні. Телефон музею +373 230 22264, екскурсію краще замовити заздалегідь за номером 069 745 369. Молдовські медіа писали про 30 лей для дорослого й 10 лей для дітей 7–17 років, але на офіційній сторінці музею цін немає, тому суму варто перепитати телефоном.',
      'Тепер найпрактичніше — як туди дістатися. До Орхеюл Векь ходить громадський транспорт із Кишинева, резервація вказує 55 лей з людини. До винарень громадським транспортом фактично не доїхати: вони стоять осторонь сіл, а екскурсію призначають на конкретну годину, і спізнення означає, що групу поведуть без вас. Тож варіантів три: їхати з організованою групою, брати машину або домовлятися з водієм. І окреме нагадування, яке в Молдові коштує дуже дорого: дегустація і кермо несумісні — якщо в програмі є вино, за кермом має бути той, хто не пʼє.',
      'Якщо виїхати цього разу не вийшло, молдовське вино можна гідно спробувати й у самому Кишиневі — у каталозі є заклади, де до винної карти ставляться серйозно.',
    ],
    category: 'walks',
    image: '/images/articles/orheiul-vechi-cave-church.jpg',
    imageCredit: {
      author: 'Gikü',
      license: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:MD.OR.Butuceni_-_Schitul_rupestru_-_may_2018.jpg',
    },
    gallery: [
      {
        src: '/images/articles/cricova-wagon-museum.jpg',
        caption: 'Підземний музей Cricova — одна з 120 кілометрів галерей',
        credit: {
          author: 'Mutialulu',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:Cricova-wagon-museum.jpg',
        },
      },
      {
        src: '/images/articles/milestii-mici-gallery.jpg',
        caption: 'Галерея Mileștii Mici: стелажі з пляшками обабіч проїзду',
        credit: {
          author: 'Diego Delso, delso.photo',
          license: 'CC BY-SA 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:Bodegas_de_Mile%C8%99tii_Mici,_Moldavia,_2023-11-02,_DD_75-77_HDR.jpg',
        },
      },
      {
        src: '/images/articles/castel-mimi-facade.jpg',
        caption: 'Castel Mimi в Бульбоаці після реставрації',
        credit: {
          author: 'Agenția de Inspectare și Restaurare a Monumentelor',
          license: 'CC BY-SA 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:AIRM_-_Fabrica_de_vin_a_familiei_Mimi_-_octombrie_2016_-_1295661763791907.jpg',
        },
      },
      {
        src: '/images/articles/orheiul-vechi.jpg',
        caption: 'Долина Реута в Орхеюл Векь, вид із протилежного схилу',
        credit: {
          author: 'Iurieph',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:Butuceni,_Orheiul_Vechi.jpg',
        },
      },
      {
        src: '/images/articles/soroca-fortress.jpg',
        caption: 'Сорокська фортеця — єдина кругла в Молдові',
        credit: {
          author: 'Diego Delso, delso.photo',
          license: 'CC BY-SA 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:Fuerte_de_Soroca,_Soroca,_Moldavia,_2023-11-01,_DD_01.jpg',
        },
      },
    ],
    mapAfterParagraph: 2,
    mapPoints: [
      {
        name: 'Cricova',
        latitude: 47.14854,
        longitude: 28.86036,
        note: '15 км на північ, підземне місто з вином',
      },
      {
        name: 'Mileștii Mici',
        latitude: 46.92089,
        longitude: 28.82062,
        note: '20 км на південь, рекорд Гіннеса за обсягом колекції',
      },
      {
        name: 'Castel Mimi',
        latitude: 46.89231,
        longitude: 29.29225,
        note: 'Бульбоака, ~40 км на схід, відреставрований маєток',
      },
      {
        name: 'Орхеюл Векь',
        latitude: 47.30571,
        longitude: 28.97487,
        note: '~55 км на північ, печерний скит над Реутом',
      },
      {
        name: 'Сорокська фортеця',
        latitude: 48.16133,
        longitude: 28.30525,
        note: '~160 км на північ, на березі Дністра',
      },
    ],
    placeSlugs: ['fuior-gourmet-chisinau', 'wine-gogh-puskin'],
    partner: 'localrent',
    publishedAt: '2026-12-13',
    i18n: {
      ru: {
        title: 'Куда поехать из Кишинёва на один день: винодельни, пещерный монастырь и крепость',
        seoTitle: 'Куда поехать из Кишинёва на один день',
        excerpt:
          'Криково, Милештий Мичь, Castel Mimi, Орхеюл Векь и Сорока — цены, графики работы и главная ловушка с предварительной записью.',
        keywords: [
          'куда поехать из кишинёва',
          'экскурсии из кишинёва на один день',
          'криково экскурсия цена',
          'орхеюл векь как добраться',
          'винные туры молдова',
          'крепость сорока',
          'castel mimi туры',
        ],
        mapPoints: [
          {
            name: 'Cricova',
            note: '15 км к северу, подземный город с вином',
          },
          {
            name: 'Mileștii Mici',
            note: '20 км к югу, рекорд Гиннеса по объёму коллекции',
          },
          {
            name: 'Castel Mimi',
            note: 'Бульбоака, ~40 км к востоку, отреставрированная усадьба',
          },
          {
            name: 'Орхеюл Веке',
            note: '~55 км к северу, пещерный скит над Реутом',
          },
          {
            name: 'Сорокская крепость',
            note: '~160 км к северу, на берегу Днестра',
          },
        ],
        gallery: [
          'Подземный музей Cricova — одна из 120 километров галерей',
          'Галерея Mileștii Mici: стеллажи с бутылками по обе стороны проезда',
          'Castel Mimi в Бульбоаке после реставрации',
          'Долина Реута в Орхеюл Веке, вид с противоположного склона',
          'Сорокская крепость — единственная круглая в Молдове',
        ],
        body: [
          'Кишинёв неспешно обходится за два дня. Именно поэтому самое интересное в Молдове начинается за городом — от 15 до 160 километров от центра. Ниже пять направлений, куда реально съездить и вернуться в тот же день, с ценами и графиками работы с официальных сайтов самих мест.',
          'Начнём с ловушки, из-за которой люди зря тратят выходной: в молдавские винодельни нельзя просто приехать. Все крупные подвалы принимают только по предварительной записи, потому что экскурсия идёт подземными улицами с группой и гидом в конкретно назначенное время. Звонить стоит минимум за день, а на выходные — за несколько.',
          'Криково — 15 километров на север, самые известные подземные галереи страны. Экскурсии длятся от 1 часа 10 минут до 4 часов: базовый «Подземный город» без дегустации стоит 400 леев, программа с четырьмя винами — 700 леев, с семью — 950 леев, а VIP на четыре часа с девятью винами — 3 100 леев. Есть два варианта подешевле, о которых обычно не знают: «Matinal» за 250 леев — та же экскурсия без дегустации, но только с понедельника по пятницу ровно в 10:00, и социальный пакет за 200 леев для групп от 15 человек. Самые дорогие программы требуют группы от четырёх человек. Принимают в будни с 10:00 до 20:00, в субботу и воскресенье — до 18:00.',
          'Милештий Мичь — 20 километров на юг, сосед Криково, известный рекордом Гиннесса по размеру винной коллекции. Их сайт закрыт для автоматического чтения, поэтому цен и графика я оттуда не беру — и выдумывать не стану. Условия уточняйте у них напрямую; правило с предварительной записью действует так же.',
          'Castel Mimi — 35 километров на юго-восток, в селе Бульбоака: усадьба с подвалами, которые больше ста тридцати лет назад строил Константин Мими. Туры начинаются от 400 леев за час с десятью минутами в исторических подвалах и доходят до 3 000 леев за трёхчасовой «The Governor» со старой коллекцией и закрытыми подвалами. Отдельно есть мастер-класс «сделай своё вино» за 850 леев с человека: купажируешь три сорта и сам рисуешь этикетку. Детям до 12 лет вход бесплатный, 13–17 лет — 100 леев. Все визиты только по записи, телефон +373 620 01893.',
          'Орхеюл Векь — 60 километров на север, и это единственное направление из списка, куда можно поехать без записи и без машины. Пещерный монастырь в скале над Реутом, вход на территорию — 20 леев, для студентов, школьников, пенсионеров и людей с инвалидностью 10 леев, дошкольникам бесплатно. Гид на группу до десяти человек стоит 200 леев на румынском или 300 леев на русском, английском, французском и итальянском, экскурсия длится около полутора часов. Парковка для легковой — 30 леев. Информационный пункт в Бутучень работает в будни с 8:00 до 18:00, в выходные — до 20:00; сама резервация открыта круглосуточно, но к ядру с памятниками советуют идти с 8:00 до 18:00, пока видно дорогу.',
          'Сорока — 160 километров на север, самая дальняя точка и единственная, ради которой стоит выехать рано. Крепость XV века над Днестром снова принимает посетителей после обновления экспозиций. Работает со среды по воскресенье с 9:00 до 18:00 с перерывом на обед с 13:00 до 14:00, понедельник и вторник — выходные. Телефон музея +373 230 22264, экскурсию лучше заказать заранее по номеру 069 745 369. Молдавские медиа писали о 30 леях для взрослого и 10 леях для детей 7–17 лет, но на официальной странице музея цен нет, поэтому сумму стоит переспросить по телефону.',
          'Теперь самое практичное — как туда добраться. До Орхеюл Векь ходит общественный транспорт из Кишинёва, резервация указывает 55 леев с человека. До виноделен общественным транспортом фактически не доехать: они стоят в стороне от сёл, а экскурсию назначают на конкретный час, и опоздание означает, что группу поведут без вас. Так что вариантов три: ехать с организованной группой, брать машину или договариваться с водителем. И отдельное напоминание, которое в Молдове стоит очень дорого: дегустация и руль несовместимы — если в программе есть вино, за рулём должен быть тот, кто не пьёт.',
          'Если выехать в этот раз не получилось, молдавское вино можно достойно попробовать и в самом Кишинёве — в каталоге есть заведения, где к винной карте относятся серьёзно.',
        ],
      },
      ro: {
        title: 'Unde pleci din Chișinău pentru o zi: crame, mănăstirea rupestră și cetatea',
        seoTitle: 'Unde pleci din Chișinău pentru o zi',
        excerpt:
          'Cricova, Mileștii Mici, Castel Mimi, Orheiul Vechi și Soroca — prețuri, program și capcana principală: programarea prealabilă.',
        keywords: [
          'unde pleci din chișinău pentru o zi',
          'excursii de o zi din chișinău',
          'cricova tur preț',
          'orheiul vechi cum ajungi',
          'tururi vinicole moldova',
          'cetatea soroca program',
          'castel mimi tururi',
        ],
        mapPoints: [
          {
            name: 'Cricova',
            note: '15 km spre nord, orașul subteran al vinului',
          },
          {
            name: 'Mileștii Mici',
            note: '20 km spre sud, record Guinness pentru volumul colecției',
          },
          {
            name: 'Castel Mimi',
            note: 'Bulboaca, ~40 km spre est, conacul restaurat',
          },
          {
            name: 'Orheiul Vechi',
            note: '~55 km spre nord, schitul rupestru deasupra Răutului',
          },
          {
            name: 'Cetatea Soroca',
            note: '~160 km spre nord, pe malul Nistrului',
          },
        ],
        gallery: [
          'Muzeul subteran Cricova — una dintre cele 120 de kilometri de galerii',
          'Galeria de la Mileștii Mici: rafturi cu sticle de o parte și de alta a drumului',
          'Castel Mimi din Bulboaca după restaurare',
          'Valea Răutului la Orheiul Vechi, văzută de pe versantul opus',
          'Cetatea Soroca — singura cetate circulară din Moldova',
        ],
        body: [
          'Chișinăul se vizitează pe îndelete în două zile. Tocmai de aceea cel mai interesant din Moldova începe în afara orașului — între 15 și 160 de kilometri de centru. Mai jos sunt cinci direcții în care chiar poți pleca și te poți întoarce în aceeași zi, cu prețuri și program preluate de pe site-urile oficiale ale locurilor.',
          'Să începem cu capcana din cauza căreia oamenii își pierd ziua liberă: la cramele din Moldova nu poți pur și simplu să ajungi. Toate beciurile mari primesc vizitatori doar cu programare prealabilă, pentru că excursia merge pe străzile subterane, cu grup și ghid, la o oră fixată. Sună cu cel puțin o zi înainte, iar pentru weekend — cu câteva.',
          'Cricova — 15 kilometri spre nord, cele mai cunoscute galerii subterane din țară. Excursiile durează între 1 oră și 10 minute și 4 ore: turul de bază „Orașul Subteran”, fără degustare, costă 400 de lei, programul cu patru vinuri — 700 de lei, cel cu șapte — 950 de lei, iar V.I.P.-ul de patru ore, cu nouă vinuri — 3 100 de lei. Există două variante mai ieftine, despre care de obicei nu se știe: „Matinal” la 250 de lei — același tur fără degustare, însă doar de luni până vineri, exclusiv la ora 10:00, și pachetul social la 200 de lei pentru grupuri de la 15 persoane. Programele cele mai scumpe cer grupuri de minimum patru oameni. Vizitele se fac în zilele lucrătoare între 10:00 și 20:00, sâmbăta și duminica — până la 18:00.',
          'Mileștii Mici — 20 de kilometri spre sud, vecinul Cricovei, cunoscut pentru recordul Guinness la mărimea colecției de vinuri. Site-ul lor este închis citirii automate, așa că nu preiau de acolo prețuri și program — și nici nu le inventez. Condițiile se află direct de la ei; regula programării prealabile este aceeași.',
          'Castel Mimi — 35 de kilometri spre sud-est, în satul Bulboaca: un conac cu beciuri ridicate acum peste o sută treizeci de ani de Constantin Mimi. Tururile pornesc de la 400 de lei pentru o oră și zece minute în beciurile istorice și ajung la 3 000 de lei pentru „The Governor”, trei ore cu colecția veche și beciurile închise. Separat există atelierul „fă-ți propriul vin”, 850 de lei de persoană: cupajezi trei soiuri și îți pictezi singur eticheta. Copiii până la 12 ani intră gratuit, cei de 13–17 ani — 100 de lei. Toate vizitele se fac doar cu programare, telefon +373 620 01893.',
          'Orheiul Vechi — 60 de kilometri spre nord și singura direcție din listă unde poți ajunge fără programare și fără mașină. Mănăstirea săpată în stâncă deasupra Răutului; intrarea pe teritoriu costă 20 de lei, iar pentru studenți, elevi, pensionari și persoane cu dizabilități — 10 lei, preșcolarii intră gratuit. Ghidul pentru un grup de până la zece persoane costă 200 de lei în română sau 300 de lei în rusă, engleză, franceză și italiană, iar excursia durează circa o oră și jumătate. Parcarea pentru autoturism — 30 de lei. Punctul de informare din Butuceni lucrează în zilele lucrătoare între 8:00 și 18:00, în weekend — până la 20:00; rezervația este deschisă non-stop, însă în nucleul cu monumente se recomandă să intri între 8:00 și 18:00, cât se vede drumul.',
          'Soroca — 160 de kilometri spre nord, punctul cel mai îndepărtat și singurul pentru care merită să pleci devreme. Cetatea din secolul al XV-lea de pe malul Nistrului primește din nou vizitatori după reînnoirea expozițiilor. Programul este de miercuri până duminică, între 9:00 și 18:00, cu pauză de masă între 13:00 și 14:00; luni și marți sunt zile de odihnă. Telefonul muzeului este +373 230 22264, iar ghidajul se comandă mai bine din timp la numărul 069 745 369. Presa din Moldova a scris despre 30 de lei pentru adulți și 10 lei pentru copiii de 7–17 ani, însă pe pagina oficială a muzeului prețurile nu apar, așa că suma merită confirmată telefonic.',
          'Acum partea cea mai practică — cum ajungi acolo. Până la Orheiul Vechi circulă transport public din Chișinău, iar rezervația indică 55 de lei de persoană. La crame, cu transportul public practic nu ajungi: se află la distanță de sate, iar excursia este fixată la o oră anume, și o întârziere înseamnă că grupul pleacă fără tine. Rămân trei variante: să mergi cu un grup organizat, să iei o mașină sau să te înțelegi cu un șofer. Și o atenționare care în Moldova costă foarte scump: degustarea și volanul nu merg împreună — dacă în program există vin, la volan trebuie să fie cineva care nu bea.',
          'Dacă de data asta nu ai reușit să pleci, vinul moldovenesc se poate încerca pe bune și în Chișinău — în catalog sunt localuri care tratează lista de vinuri cu seriozitate.',
        ],
      },
    },
  },
  {
    id: 'article-54',
    slug: 'pop-simfonic-12-chisinau-2026',
    title: 'Pop Simfonic 12 у Кишиневі 19 грудня: хіти з симфонічним оркестром на Arena',
    seoTitle: 'Pop Simfonic 12 у Кишиневі',
    excerpt:
      'Дванадцятий випуск Pop Simfonic на Chișinău Arena: хто співає, коли починається і скільки коштують квитки.',
    body: [
      '19 грудня 2026 року о 18:00 на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) відбудеться Pop Simfonic 12 — дванадцятий випуск концертної серії, у якій знайомі поп- і рок-пісні звучать у симфонічних аранжуваннях. Вхід у зал відкривають за годину до початку, о 17:00.',
      'Акомпанує Молодіжний оркестр Молдови під орудою Адріано Маріана, а вокальну частину беруть на себе Кетелін Жосан, Крістофор Алдя-Теодоровіч, гурт Akord, Адріан Урсу та Ніколета Нуке. Для тих, хто стежить за молдовською естрадою, це фактично збірна сцена: артисти, яких зазвичай слухаєш окремо, тут виходять з тим самим оркестром.',
      'Квитки коштують від 249 до 999 лей і продаються на iTicket. Нижня межа — це дальші сектори трибун, верхня — місця біля сцени; на великій арені різниця між ними відчутна саме у видимості, бо звук підсилений і рівний по всьому залу. Паркування біля Arena безкоштовне, що для концерту за містом важливіше, ніж здається.',
      'Arena стоїть за межами центру, тож вечеряти логічно до виїзду: Andy’s Pizza і Oliva на Московському проспекті працюють по дорозі, а в Malldova можна зайти заздалегідь. Наступного вечора, 20 грудня, на тій самій сцені — ретровечірка Nostalgia Retro Night Party, а 22 грудня — Китайський національний цирк.',
    ],
    category: 'activities',
    placeSlugs: ['andys-pizza-moscova', 'oliva-moscova', 'malldova-shopping-center'],
    eventSlug: 'pop-simfonic-12-chisinau-2026',
    keywords: [
      'Pop Simfonic 12 Кишинів',
      'Pop Simfonic квитки',
      'концерт Chișinău Arena грудень',
      'симфонічний концерт Кишинів',
    ],
    publishedAt: '2026-12-15',
    i18n: {
      ru: {
        title: 'Pop Simfonic 12 в Кишинёве 19 декабря: хиты с симфоническим оркестром на Arena',
        seoTitle: 'Pop Simfonic 12 в Кишинёве',
        excerpt:
          'Двенадцатый выпуск Pop Simfonic на Chișinău Arena: кто поёт, когда начинается и сколько стоят билеты.',
        body: [
          '19 декабря 2026 года в 18:00 на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) пройдёт Pop Simfonic 12 — двенадцатый выпуск концертной серии, в которой знакомые поп- и рок-песни звучат в симфонических аранжировках. Вход в зал открывают за час до начала, в 17:00.',
          'Аккомпанирует Молодёжный оркестр Молдовы под управлением Адриано Мариана, а вокальную часть берут на себя Кэтэлин Жосан, Кристофор Алдя-Теодорович, группа Akord, Адриан Урсу и Николета Нукэ. Для тех, кто следит за молдавской эстрадой, это фактически сборная сцена: артисты, которых обычно слушаешь по отдельности, здесь выходят с одним оркестром.',
          'Билеты стоят от 249 до 999 леев и продаются на iTicket. Нижняя граница — дальние секторы трибун, верхняя — места у сцены; на большой арене разница между ними ощущается именно в видимости, потому что звук усиленный и ровный по всему залу. Парковка у Arena бесплатная, что для концерта за городом важнее, чем кажется.',
          'Arena стоит за пределами центра, поэтому ужинать логично до выезда: Andy’s Pizza и Oliva на Московском проспекте работают по дороге, а в Malldova можно зайти заранее. На следующий вечер, 20 декабря, на той же сцене — ретровечеринка Nostalgia Retro Night Party, а 22 декабря — Китайский национальный цирк.',
        ],
      },
      ro: {
        title: 'Pop Simfonic 12 la Chișinău pe 19 decembrie: hituri cu orchestră simfonică la Arena',
        seoTitle: 'Pop Simfonic 12 la Chișinău',
        excerpt:
          'A douăsprezecea ediție Pop Simfonic la Chișinău Arena: cine cântă, când începe și cât costă biletele.',
        body: [
          'Pe 19 decembrie 2026, de la ora 18:00, la Chișinău Arena (Calea Orheiului 130, Stăuceni) are loc Pop Simfonic 12 — a douăsprezecea ediție a seriei în care piese pop și rock cunoscute sună în aranjamente simfonice. Accesul în sală se deschide cu o oră înainte, la 17:00.',
          'Acompaniază Orchestra Tinerilor din Moldova sub bagheta lui Andriano Marian, iar partea vocală este susținută de Cătălin Josan, Cristofor Aldea-Teodorovici, trupa Akord, Adrian Ursu și Nicoleta Nucă. Pentru cine urmărește muzica ușoară din Moldova, e practic o scenă comună: artiști pe care de obicei îi asculți separat urcă aici cu aceeași orchestră.',
          'Biletele costă între 249 și 999 de lei și se vând pe iTicket. Limita de jos înseamnă sectoarele îndepărtate din tribune, cea de sus — locurile de lângă scenă; într-o arenă mare, diferența se simte mai ales la vizibilitate, fiindcă sunetul e amplificat și uniform în toată sala. Parcarea la Arena este gratuită, ceea ce contează mai mult decât pare pentru un concert la marginea orașului.',
          'Arena se află în afara centrului, așa că e logic să cinezi înainte de plecare: Andy’s Pizza și Oliva de pe bulevardul Moscova sunt în drum, iar la Malldova poți intra din timp. În seara următoare, pe 20 decembrie, pe aceeași scenă — seara retro Nostalgia Retro Night Party, iar pe 22 decembrie — Circul Național Chinez.',
        ],
      },
    },
  },
  {
    id: 'article-55',
    slug: 'nostalgia-retro-night-party-chisinau-2026',
    title: 'Nostalgia Retro Night Party 2026: SNAP!, Dr. Alban та Ice MC у Кишиневі 20 грудня',
    seoTitle: 'Nostalgia Retro Night у Кишиневі',
    excerpt:
      'Пʼятеро виконавців 1990-х на одній сцені Chișinău Arena: склад, час початку й ціни на квитки.',
    body: [
      '20 грудня 2026 року о 17:00 на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) відбудеться Nostalgia Retro Night Party 2026 — вечірка, присвячена хітам диско, попу й денсу 1970–1990-х років.',
      'На сцену виходять пʼятеро виконавців: SNAP!, Dr. Alban, Ice MC, Nana та Lou Bega. Це той склад, на якому тримається більшість ретроміксів: «Rhythm Is a Dancer», «It’s My Life», «Think About the Way», «Lonely» і «Mambo No. 5» — пісні, які впізнають навіть ті, хто ніколи не цікавився євроденсом. Формат вечірній і танцювальний, а не концерт у кріслах, тож варто розраховувати на кілька годин на ногах.',
      'Квитки коштують від 400 до 2000 лей, продаж — на Afisha.md. Початок о 17:00 ранній для вечірки, зате зручний, якщо повертатися в центр громадським транспортом: Arena розташована у Стеучень, за межами міста.',
      'Напередодні, 19 грудня, на тій самій арені грає Pop Simfonic 12, а 22 грудня там же виступає Китайський національний цирк — за бажання вихідні можна скласти з трьох вечорів поспіль. Повечеряти по дорозі зручно на Московському проспекті: Andy’s Pizza або Oliva.',
    ],
    category: 'activities',
    placeSlugs: ['andys-pizza-moscova', 'oliva-moscova', 'torro-burgers-puskin'],
    eventSlug: 'nostalgia-retro-night-party-2026',
    keywords: [
      'Nostalgia Retro Night Кишинів',
      'Dr. Alban Кишинів',
      'SNAP Кишинів концерт',
      'ретро вечірка Кишинів квитки',
    ],
    publishedAt: '2026-12-15',
    i18n: {
      ru: {
        title: 'Nostalgia Retro Night Party 2026: SNAP!, Dr. Alban и Ice MC в Кишинёве 20 декабря',
        seoTitle: 'Nostalgia Retro Night в Кишинёве',
        excerpt:
          'Пятеро исполнителей 1990-х на одной сцене Chișinău Arena: состав, время начала и цены на билеты.',
        body: [
          '20 декабря 2026 года в 17:00 на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) пройдёт Nostalgia Retro Night Party 2026 — вечеринка, посвящённая хитам диско, попа и данса 1970–1990-х годов.',
          'На сцену выходят пятеро исполнителей: SNAP!, Dr. Alban, Ice MC, Nana и Lou Bega. Это тот состав, на котором держится большинство ретромиксов: «Rhythm Is a Dancer», «It’s My Life», «Think About the Way», «Lonely» и «Mambo No. 5» — песни, которые узнают даже те, кто никогда не интересовался евродансом. Формат вечерний и танцевальный, а не концерт в креслах, так что стоит рассчитывать на несколько часов на ногах.',
          'Билеты стоят от 400 до 2000 леев, продажа — на Afisha.md. Начало в 17:00 раннее для вечеринки, зато удобное, если возвращаться в центр общественным транспортом: Arena находится в Стэучень, за пределами города.',
          'Накануне, 19 декабря, на той же арене играет Pop Simfonic 12, а 22 декабря там же выступает Китайский национальный цирк — при желании выходные можно собрать из трёх вечеров подряд. Поужинать по дороге удобно на Московском проспекте: Andy’s Pizza или Oliva.',
        ],
      },
      ro: {
        title: 'Nostalgia Retro Night Party 2026: SNAP!, Dr. Alban și Ice MC la Chișinău pe 20 decembrie',
        seoTitle: 'Nostalgia Retro Night la Chișinău',
        excerpt:
          'Cinci artiști ai anilor ’90 pe aceeași scenă la Chișinău Arena: componența, ora de început și prețurile biletelor.',
        body: [
          'Pe 20 decembrie 2026, de la ora 17:00, la Chișinău Arena (Calea Orheiului 130, Stăuceni) are loc Nostalgia Retro Night Party 2026 — o seară dedicată hiturilor disco, pop și dance ale anilor 1970–1990.',
          'Pe scenă urcă cinci artiști: SNAP!, Dr. Alban, Ice MC, Nana și Lou Bega. Este exact componența pe care se sprijină majoritatea mixurilor retro: „Rhythm Is a Dancer”, „It’s My Life”, „Think About the Way”, „Lonely” și „Mambo No. 5” — piese recunoscute chiar și de cei care nu au ascultat niciodată eurodance. Formatul e de petrecere, nu de concert în fotolii, așa că merită să te aștepți la câteva ore în picioare.',
          'Biletele costă între 400 și 2000 de lei și se vând pe Afisha.md. Ora 17:00 e devreme pentru o petrecere, în schimb e comodă dacă te întorci în centru cu transportul public: Arena se află în Stăuceni, în afara orașului.',
          'Cu o seară înainte, pe 19 decembrie, pe aceeași arenă cântă Pop Simfonic 12, iar pe 22 decembrie tot acolo vine Circul Național Chinez — dacă vrei, weekendul se poate construi din trei seri la rând. Pentru cină pe drum, bulevardul Moscova e comod: Andy’s Pizza sau Oliva.',
        ],
      },
    },
  },
  {
    id: 'article-56',
    slug: 'alternosfera-drumuri-cu-cruci-chisinau-2026',
    title: 'Alternosfera презентує «Drumuri cu cruci» у Tekwill 26 грудня',
    seoTitle: 'Alternosfera у Кишиневі',
    excerpt:
      'Новий сингл гурту й концерт у Tekwill: дата, час, ціни, які ростуть ближче до дати, і як дістатися.',
    body: [
      '26 грудня 2026 року о 20:00 у Tekwill (вул. Студенцілор, 9/11) Alternosfera презентує новий сингл «Drumuri cu cruci». Двері відчиняють о 19:00, тож година до початку — на те, щоб зайняти місце біля сцени.',
      'Alternosfera — один із найвпізнаваніших альтернативних рок-гуртів Молдови: поетичні тексти про внутрішні й зовнішні конфлікти, щільне гітарне звучання і репутація гурту, який на концертах грає голосніше й жорсткіше, ніж на записі. Новий сингл продовжує цю ж лінію, а решта вечора — перевірений репертуар, тож це не той випадок, коли на презентації чуєш лише незнайомий матеріал.',
      'Квиток коштує 500 лей за ранньої купівлі, 600 лей — із 19 грудня і 700 лей — у день концерту. Тобто зволікати тут буквально дорожче: різниця між найранішим і найпізнішим квитком — 200 лей. Продаж іде на iTicket.',
      'Tekwill стоїть на вулиці Студенцілор поруч із Технічним університетом; це не центр, але дістатися легко, а на самій вулиці є Coffee Drive і Tiflis, щоб зігрітися до концерту. Того ж тижня в місті — Різдвяний концерт 25 грудня і концерт Nervy на Chișinău Arena того ж вечора, 25 грудня.',
    ],
    category: 'activities',
    placeSlugs: ['tekwill-studentilor', 'coffee-drive-studentilor', 'tiflis-studentilor'],
    eventSlug: 'alternosfera-drumuri-cu-cruci-2026',
    keywords: [
      'Alternosfera концерт Кишинів',
      'Alternosfera Drumuri cu cruci',
      'концерт Tekwill Кишинів',
      'Alternosfera квитки',
    ],
    publishedAt: '2026-12-15',
    i18n: {
      ru: {
        title: 'Alternosfera представляет «Drumuri cu cruci» в Tekwill 26 декабря',
        seoTitle: 'Alternosfera в Кишинёве',
        excerpt:
          'Новый сингл группы и концерт в Tekwill: дата, время, цены, растущие ближе к дате, и как добраться.',
        body: [
          '26 декабря 2026 года в 20:00 в Tekwill (ул. Студенцилор, 9/11) Alternosfera представляет новый сингл «Drumuri cu cruci». Двери открывают в 19:00, так что час до начала — на то, чтобы занять место у сцены.',
          'Alternosfera — одна из самых узнаваемых альтернативных рок-групп Молдовы: поэтичные тексты о внутренних и внешних конфликтах, плотное гитарное звучание и репутация группы, которая на концертах играет громче и жёстче, чем на записи. Новый сингл продолжает ту же линию, а остальная часть вечера — проверенный репертуар, так что это не тот случай, когда на презентации слышишь только незнакомый материал.',
          'Билет стоит 500 леев при ранней покупке, 600 леев — с 19 декабря и 700 леев — в день концерта. То есть тянуть здесь буквально дороже: разница между самым ранним и самым поздним билетом — 200 леев. Продажа идёт на iTicket.',
          'Tekwill стоит на улице Студенцилор рядом с Техническим университетом; это не центр, но добраться легко, а на самой улице есть Coffee Drive и Tiflis, чтобы согреться до концерта. На той же неделе в городе — Рождественский концерт 25 декабря и концерт Nervy на Chișinău Arena в тот же вечер, 25 декабря.',
        ],
      },
      ro: {
        title: 'Alternosfera lansează „Drumuri cu cruci” la Tekwill pe 26 decembrie',
        seoTitle: 'Alternosfera la Chișinău',
        excerpt:
          'Single nou și concert la Tekwill: data, ora, prețurile care cresc pe măsură ce se apropie data și cum ajungi acolo.',
        body: [
          'Pe 26 decembrie 2026, de la ora 20:00, la Tekwill (str. Studenților 9/11), Alternosfera lansează single-ul „Drumuri cu cruci”. Ușile se deschid la 19:00, așa că ora de dinainte e exact pentru a prinde un loc bun lângă scenă.',
          'Alternosfera este una dintre cele mai recognoscibile trupe de rock alternativ din Moldova: texte poetice despre conflicte interioare și exterioare, un sunet de chitară dens și reputația unei trupe care live cântă mai tare și mai aspru decât pe disc. Single-ul nou continuă aceeași linie, iar restul serii înseamnă repertoriul consacrat — deci nu e cazul în care la o lansare auzi doar material necunoscut.',
          'Biletul costă 500 de lei la cumpărare timpurie, 600 de lei din 19 decembrie și 700 de lei în ziua concertului. Amânarea costă, la propriu: între cel mai devreme și cel mai târziu bilet sunt 200 de lei diferență. Vânzarea se face pe iTicket.',
          'Tekwill se află pe strada Studenților, lângă Universitatea Tehnică; nu e centrul, dar ajungi ușor, iar pe aceeași stradă sunt Coffee Drive și Tiflis, unde te poți încălzi înainte de concert. În aceeași săptămână, în oraș — Christmas Concert pe 25 decembrie și concertul Nervy la Chișinău Arena în aceeași seară, 25 decembrie.',
        ],
      },
    },
  },
  {
    id: 'article-57',
    slug: 'alice-in-amazing-world-chisinau-2027',
    title: '«Alice in Amazing World» в опері 3 січня: театрально-циркове шоу для родини',
    seoTitle: 'Alice in Amazing World у Кишиневі',
    excerpt:
      'Куди піти з дітьми на новорічних канікулах: шоу за «Алісою» на сцені Національної опери, 3 січня о 17:00.',
    body: [
      '3 січня 2027 року о 17:00 на сцені Національного театру опери та балету ім. Марії Бієшу (бул. Штефан чел Маре, 152) показують «Alice in Amazing World» — театрально-циркове шоу за мотивами «Аліси в Країні чудес». Для новорічних канікул це вдала дата: перші числа січня в Кишиневі зазвичай порожні на афіші.',
      'Шоу поставив Думітру Танмошан; прем’єра відбулася в Женеві, після чого його показували в Молдові, Німеччині, Швейцарії та Австрії. Формат — не класична вистава, а суміш театру й цирку: улюблені казкові персонажі, несподівані перетворення, костюми, авторська хореографія та акробатичні номери. Саме через акробатику шоу тримає увагу дітей, яким складно висидіти звичайну драматичну постановку.',
      'Квитки коштують від 250 до 500 лей і продаються на iTicket. Шоу заявлене як сімейне, без вікового обмеження, але варто памʼятати загальне правило театру: на вечірні вистави TNOB дітей до 7 років зазвичай не пускають, тож на дитячі покази квитки краще брати завчасно.',
      'Театр стоїть у центрі, просто на бульварі Штефан чел Маре — після шоу можна дійти пішки до La Plăcinte на Дософтей, 100 з дитячою ігровою зоною, або прогулятися Громадським садом «Штефан чел Маре». До 17 січня на площі Великих національних зборів ще працює Різдвяний ярмарок.',
    ],
    category: 'activities',
    placeSlugs: ['teatrul-opera-balet', 'la-placinte-chisinau', 'gradina-publica-stefan-cel-mare'],
    eventSlug: 'alice-in-amazing-world-chisinau-2027',
    keywords: [
      'Alice in Amazing World Кишинів',
      'вистава для дітей Кишинів січень',
      'куди піти з дітьми Кишинів канікули',
      'опера Кишинів дитяче шоу',
    ],
    publishedAt: '2026-12-15',
    i18n: {
      ru: {
        title: '«Alice in Amazing World» в опере 3 января: театрально-цирковое шоу для семьи',
        seoTitle: 'Alice in Amazing World в Кишинёве',
        excerpt:
          'Куда пойти с детьми на новогодних каникулах: шоу по «Алисе» на сцене Национальной оперы, 3 января в 17:00.',
        body: [
          '3 января 2027 года в 17:00 на сцене Национального театра оперы и балета им. Марии Биешу (бул. Штефан чел Маре, 152) показывают «Alice in Amazing World» — театрально-цирковое шоу по мотивам «Алисы в Стране чудес». Для новогодних каникул это удачная дата: первые числа января в Кишинёве обычно пустые на афише.',
          'Шоу поставил Думитру Танмошан; премьера состоялась в Женеве, после чего его показывали в Молдове, Германии, Швейцарии и Австрии. Формат — не классический спектакль, а смесь театра и цирка: любимые сказочные персонажи, неожиданные превращения, костюмы, авторская хореография и акробатические номера. Именно из-за акробатики шоу удерживает внимание детей, которым сложно высидеть обычную драматическую постановку.',
          'Билеты стоят от 250 до 500 леев и продаются на iTicket. Шоу заявлено как семейное, без возрастного ограничения, но стоит помнить общее правило театра: на вечерние спектакли TNOB детей до 7 лет обычно не пускают, поэтому на детские показы билеты лучше брать заранее.',
          'Театр стоит в центре, прямо на бульваре Штефан чел Маре — после шоу можно дойти пешком до La Plăcinte на Дософтей, 100 с детской игровой зоной или прогуляться по Общественному саду «Штефан чел Маре». До 17 января на Площади Великого национального собрания ещё работает Рождественская ярмарка.',
        ],
      },
      ro: {
        title: '„Alice in Amazing World” la Operă pe 3 ianuarie: spectacol de teatru și circ pentru familie',
        seoTitle: 'Alice in Amazing World la Chișinău',
        excerpt:
          'Unde mergi cu copiii în vacanța de iarnă: spectacolul după „Alice”, pe scena Operei Naționale, 3 ianuarie, ora 17:00.',
        body: [
          'Pe 3 ianuarie 2027, de la ora 17:00, pe scena Teatrului Național de Operă și Balet „Maria Bieșu” (bd. Ștefan cel Mare 152) se joacă „Alice in Amazing World” — un spectacol de teatru și circ după „Alice în Țara Minunilor”. Pentru vacanța de iarnă e o dată bună: primele zile din ianuarie sunt de obicei goale pe afișul Chișinăului.',
          'Spectacolul este semnat de Dumitru Tanmoșan; premiera a avut loc la Geneva, apoi a fost prezentat în Moldova, Germania, Elveția și Austria. Formatul nu este de piesă clasică, ci un amestec de teatru și circ: personaje îndrăgite din povești, transformări neașteptate, costume, coregrafie originală și numere acrobatice. Tocmai acrobația ține atenția copiilor cărora le vine greu să stea la o montare dramatică obișnuită.',
          'Biletele costă între 250 și 500 de lei și se vând pe iTicket. Spectacolul e anunțat ca fiind pentru toată familia, fără limită de vârstă, dar merită reținută regula generală a teatrului: la spectacolele de seară ale TNOB copiii sub 7 ani de obicei nu au acces, așa că la reprezentațiile pentru copii biletele se iau din timp.',
          'Teatrul se află în centru, chiar pe bulevardul Ștefan cel Mare — după spectacol poți merge pe jos la La Plăcinte de pe Dosoftei 100, cu zonă de joacă pentru copii, sau te poți plimba prin Grădina Publică „Ștefan cel Mare”. Până pe 17 ianuarie, în Piața Marii Adunări Naționale încă funcționează Târgul de Crăciun.',
        ],
      },
    },
  },
  {
    id: 'article-58',
    slug: 'skryptonite-chisinau-2027',
    title: 'Skryptonite у Кишиневі 23 січня: концерт на Chișinău Arena',
    seoTitle: 'Skryptonite у Кишиневі',
    excerpt:
      'Дата, час, ціни й вікові обмеження концерту Skryptonite на Chișinău Arena в січні 2027 року.',
    body: [
      '23 січня 2027 року о 19:00 на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) відбудеться сольний концерт Skryptonite. Двері відчиняють за дві години до початку, о 17:00 — це багато, але для великої арени з перевіркою на вході нормально.',
      'Skryptonite — казахстанський репер і продюсер, один із найвпливовіших авторів російськомовного хіп-хопу останнього десятиліття; його впізнають і за власними альбомами, і за продюсерською роботою для інших виконавців. Для Кишинева це рідкісний формат: концерт такого масштабу в місті проходить переважно на Arena, бо інші майданчики просто менші.',
      'Квитки коштують від 800 лей; верхня межа сягає 36 000 лей за преміальні пакети. Є вікові обмеження, і вони суворіші, ніж на більшості концертів: дітей до 7 років на захід не допускають зовсім, а діти 8–14 років проходять лише з квитком на трибуни та в супроводі дорослого, у якого квиток на те саме місце. Якщо берете квиток у фан-зону, дитину з собою взяти не вийде.',
      'Arena розташована за межами центру, у Стеучень, тож варто закласти час на дорогу в обидва боки й подумати, як повертатися після 22:00. Того ж місяця на тій самій сцені — LEGENDARY ROCK VOICES 15 січня, а 29 січня в Національному палаці виступає грузинський балет «Сухішвілі».',
    ],
    category: 'activities',
    placeSlugs: ['torro-burgers-puskin', 'andys-pizza-moscova', 'oliva-moscova'],
    eventSlug: 'skryptonite-chisinau-2027',
    keywords: [
      'Skryptonite Кишинів',
      'Скриптонит Кишинів концерт',
      'Skryptonite квитки Arena',
      'концерт Chișinău Arena січень 2027',
    ],
    publishedAt: '2026-12-15',
    i18n: {
      ru: {
        title: 'Skryptonite в Кишинёве 23 января: концерт на Chișinău Arena',
        seoTitle: 'Skryptonite в Кишинёве',
        excerpt:
          'Дата, время, цены и возрастные ограничения концерта Skryptonite на Chișinău Arena в январе 2027 года.',
        body: [
          '23 января 2027 года в 19:00 на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) пройдёт сольный концерт Skryptonite. Двери открывают за два часа до начала, в 17:00 — это много, но для большой арены с проверкой на входе нормально.',
          'Skryptonite — казахстанский рэпер и продюсер, один из самых влиятельных авторов русскоязычного хип-хопа последнего десятилетия; его узнают и по собственным альбомам, и по продюсерской работе для других исполнителей. Для Кишинёва это редкий формат: концерт такого масштаба в городе проходит преимущественно на Arena, потому что другие площадки просто меньше.',
          'Билеты стоят от 800 леев; верхняя граница доходит до 36 000 леев за премиальные пакеты. Есть возрастные ограничения, и они строже, чем на большинстве концертов: детей до 7 лет на мероприятие не допускают вовсе, а дети 8–14 лет проходят только с билетом на трибуны и в сопровождении взрослого, у которого билет на то же место. Если берёте билет в фан-зону, взять ребёнка с собой не получится.',
          'Arena расположена за пределами центра, в Стэучень, поэтому стоит заложить время на дорогу в обе стороны и подумать, как возвращаться после 22:00. В том же месяце на той же сцене — LEGENDARY ROCK VOICES 15 января, а 29 января в Национальном дворце выступает грузинский балет «Сухишвили».',
        ],
      },
      ro: {
        title: 'Skryptonite la Chișinău pe 23 ianuarie: concert la Chișinău Arena',
        seoTitle: 'Skryptonite la Chișinău',
        excerpt:
          'Data, ora, prețurile și restricțiile de vârstă pentru concertul Skryptonite de la Chișinău Arena, ianuarie 2027.',
        body: [
          'Pe 23 ianuarie 2027, de la ora 19:00, la Chișinău Arena (Calea Orheiului 130, Stăuceni) are loc concertul solo Skryptonite. Ușile se deschid cu două ore înainte, la 17:00 — pare mult, dar pentru o arenă mare, cu control la intrare, este normal.',
          'Skryptonite este un rapper și producător din Kazahstan, unul dintre cei mai influenți autori ai hip-hopului de limbă rusă din ultimul deceniu; e cunoscut atât pentru albumele proprii, cât și pentru munca de producție pentru alți artiști. Pentru Chișinău e un format rar: concertele de această anvergură au loc aproape exclusiv la Arena, fiindcă celelalte săli sunt pur și simplu mai mici.',
          'Biletele pornesc de la 800 de lei, iar limita de sus ajunge la 36 000 de lei pentru pachetele premium. Există restricții de vârstă, mai stricte decât la majoritatea concertelor: copiii sub 7 ani nu au deloc acces, iar cei de 8–14 ani intră doar cu bilet la tribună și însoțiți de un adult care are bilet la același sector. Dacă iei bilet în fan-zonă, nu poți veni cu copilul.',
          'Arena se află în afara centrului, în Stăuceni, așa că merită să calculezi timpul de drum în ambele sensuri și să te gândești din timp cum te întorci după ora 22:00. În aceeași lună, pe aceeași scenă — LEGENDARY ROCK VOICES pe 15 ianuarie, iar pe 29 ianuarie, la Palatul Național, vine baletul georgian „Sukhishvili”.',
        ],
      },
    },
  },
  {
    id: 'article-59',
    slug: 'sukhishvili-chisinau-2027',
    title: 'Балет «Сухішвілі» у Кишиневі 29 січня: грузинський танець у Національному палаці',
    seoTitle: 'Балет «Сухішвілі» у Кишиневі',
    excerpt:
      'Легендарний Національний балет Грузії приїздить до Кишинева: дата, час, тривалість і ціни на квитки.',
    body: [
      '29 січня 2027 року о 19:30 у Національному палаці ім. Ніколае Сулака (вул. Пушкіна, 21) виступає Національний балет Грузії «Сухішвілі». Вистава триває близько 90 хвилин: дві дії по 45 хвилин з пʼятнадцятихвилинним антрактом.',
      'Колектив заснували 1945 року Іліко та Ніно Сухішвілі, і сьогодні ним керує вже третє покоління родини — тобто за ансамблем стоїть понад 80 років безперервної традиції. Програма побудована на контрасті: чоловічі танці з акробатикою й роботою з шаблями проти пластичних жіночих номерів, де танцівниці ніби ковзають сценою. Костюми — традиційні, з шовковою вишивкою, а акомпанує живий оркестр, у якому є рідкісні народні інструменти.',
      'Квитки коштують від 400 до 1500 лей і продаються на iTicket. Для вистави, де багато залежить від деталей — роботи ніг, синхронності лінії, — місця ближче до сцени справді дають більше, ніж на звичайному концерті, тож різниця в ціні тут виправдана.',
      'Національний палац стоїть на Пушкіна, у центрі: повечеряти перед виставою можна за кілька хвилин пішки — Torro Burgers і Wine Gogh на тій же вулиці, а Coffee Monkey підходить для кави до початку. Того ж місяця в місті — LEGENDARY ROCK VOICES 15 січня та Skryptonite 23 січня на Chișinău Arena.',
    ],
    category: 'activities',
    placeSlugs: ['torro-burgers-puskin', 'wine-gogh-puskin', 'coffee-monkey-pushkin'],
    eventSlug: 'sukhishvili-chisinau-2027',
    keywords: [
      'Сухішвілі Кишинів',
      'Sukhishvili Chisinau квитки',
      'грузинський балет Кишинів',
      'Національний палац Кишинів вистава',
    ],
    publishedAt: '2026-12-15',
    i18n: {
      ru: {
        title: 'Балет «Сухишвили» в Кишинёве 29 января: грузинский танец в Национальном дворце',
        seoTitle: 'Балет «Сухишвили» в Кишинёве',
        excerpt:
          'Легендарный Национальный балет Грузии приезжает в Кишинёв: дата, время, продолжительность и цены на билеты.',
        body: [
          '29 января 2027 года в 19:30 в Национальном дворце им. Николае Сулака (ул. Пушкина, 21) выступает Национальный балет Грузии «Сухишвили». Спектакль длится около 90 минут: два действия по 45 минут с пятнадцатиминутным антрактом.',
          'Коллектив основали в 1945 году Илико и Нино Сухишвили, и сегодня им руководит уже третье поколение семьи — то есть за ансамблем стоит более 80 лет непрерывной традиции. Программа построена на контрасте: мужские танцы с акробатикой и работой с саблями против пластичных женских номеров, где танцовщицы словно скользят по сцене. Костюмы — традиционные, с шёлковой вышивкой, а аккомпанирует живой оркестр, в котором есть редкие народные инструменты.',
          'Билеты стоят от 400 до 1500 леев и продаются на iTicket. Для спектакля, где многое зависит от деталей — работы ног, синхронности линии, — места ближе к сцене действительно дают больше, чем на обычном концерте, так что разница в цене здесь оправдана.',
          'Национальный дворец стоит на Пушкина, в центре: поужинать перед спектаклем можно в нескольких минутах пешком — Torro Burgers и Wine Gogh на той же улице, а Coffee Monkey подходит для кофе до начала. В том же месяце в городе — LEGENDARY ROCK VOICES 15 января и Skryptonite 23 января на Chișinău Arena.',
        ],
      },
      ro: {
        title: 'Baletul „Sukhishvili” la Chișinău pe 29 ianuarie: dans georgian la Palatul Național',
        seoTitle: 'Baletul „Sukhishvili” la Chișinău',
        excerpt:
          'Legendarul Balet Național al Georgiei vine la Chișinău: data, ora, durata și prețurile biletelor.',
        body: [
          'Pe 29 ianuarie 2027, de la ora 19:30, la Palatul Național „Nicolae Sulac” (str. Pușkin 21) evoluează Baletul Național al Georgiei „Sukhishvili”. Spectacolul durează circa 90 de minute: două părți a câte 45 de minute, cu o pauză de cincisprezece minute.',
          'Ansamblul a fost fondat în 1945 de Iliko și Nino Sukhishvili, iar astăzi este condus de a treia generație a familiei — în spatele lui stau, așadar, peste 80 de ani de tradiție neîntreruptă. Programul e construit pe contrast: dansuri bărbătești cu acrobație și scene cu săbii, față în față cu numere feminine pline de grație, în care dansatoarele par să alunece pe scenă. Costumele sunt tradiționale, cu broderie de mătase, iar acompaniamentul este live, cu o orchestră care folosește instrumente populare rare.',
          'Biletele costă între 400 și 1500 de lei și se vând pe iTicket. Pentru un spectacol în care contează detaliile — lucrul picioarelor, sincronizarea liniei — locurile mai aproape de scenă chiar aduc mai mult decât la un concert obișnuit, așa că diferența de preț se justifică.',
          'Palatul Național se află pe Pușkin, în centru: poți cina la câteva minute de mers — Torro Burgers și Wine Gogh sunt pe aceeași stradă, iar Coffee Monkey e bun pentru o cafea înainte de început. În aceeași lună, în oraș — LEGENDARY ROCK VOICES pe 15 ianuarie și Skryptonite pe 23 ianuarie la Chișinău Arena.',
        ],
      },
    },
  },
  {
    id: 'article-60',
    slug: 'ianuarie-chisinau-2027',
    title: 'Куди піти в Кишиневі в січні 2027: канікули, концерти й виставки',
    seoTitle: 'Кишинів у січні 2027',
    excerpt:
      'Що відбувається в місті в перший місяць року: від дитячих шоу на канікулах до великих концертів на Arena.',
    body: [
      'Січень у Кишиневі ділиться надвоє. Перші два тижні — це ще продовження свят: Різдвяний ярмарок на площі Великих національних зборів працює до 17 січня, а в ніч із 13 на 14 січня місто святкує Старий Новий рік, тож святкова атмосфера тримається довше, ніж у більшості європейських столиць.',
      'Для родин із дітьми головна дата канікул — 3 січня: о 17:00 у Національному театрі опери та балету показують театрально-циркове шоу «Alice in Amazing World» (квитки 250–500 лей). У самому театрі в січні заявлена також гала-вистава «Gala de Revelion pe stil vechi» 13 січня — дати публікує календар на tnob.md.',
      'Друга половина місяця — за великими концертами на Chișinău Arena. 15 січня там грає LEGENDARY ROCK VOICES: рок-хіти в симфонічній версії, квитки від 350 лей. 23 січня — сольний концерт Skryptonite (від 800 лей, з суворими віковими обмеженнями: до 7 років вхід закритий). А 29 січня в Національному палаці ім. Ніколае Сулака виступає грузинський Національний балет «Сухішвілі» — 90 хвилин народного танцю з живим оркестром, квитки 400–1500 лей.',
      'Якщо надворі холодно, у січні працюють дві тривалі виставки в Національному музеї історії: «MONEDA» — про історію грошей, відкрита до 28 лютого, і виставка памʼяток культури Кукутень–Трипілля, яка триватиме аж до вересня 2027 року. Обидві — спокійний варіант на пів дня, коли гуляти містом не хочеться.',
    ],
    category: 'activities',
    placeSlugs: ['muzeul-national-de-istorie-chisinau', 'teatrul-opera-balet', 'gradina-publica-stefan-cel-mare'],
    keywords: [
      'куди піти в Кишиневі в січні',
      'Кишинів січень 2027 події',
      'афіша Кишинів січень',
      'Старий Новий рік Кишинів',
      'канікули з дітьми Кишинів',
    ],
    image: '/images/articles/chisinau-ianuarie-2026.jpg',
    imageCredit: {
      author: 'Rakoon',
      license: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:20260106_121310_January_2026_in_Chi%C8%99in%C4%83u.jpg',
    },
    imageCaption: 'Кишинів, січень 2026',
    publishedAt: '2026-12-15',
    i18n: {
      ru: {
        imageCaption: 'Кишинёв, январь 2026',
        title: 'Куда пойти в Кишинёве в январе 2027: каникулы, концерты и выставки',
        seoTitle: 'Кишинёв в январе 2027',
        excerpt:
          'Что происходит в городе в первый месяц года: от детских шоу на каникулах до больших концертов на Arena.',
        body: [
          'Январь в Кишинёве делится надвое. Первые две недели — это ещё продолжение праздников: Рождественская ярмарка на Площади Великого национального собрания работает до 17 января, а в ночь с 13 на 14 января город отмечает Старый Новый год, так что праздничная атмосфера держится дольше, чем в большинстве европейских столиц.',
          'Для семей с детьми главная дата каникул — 3 января: в 17:00 в Национальном театре оперы и балета показывают театрально-цирковое шоу «Alice in Amazing World» (билеты 250–500 леев). В самом театре в январе заявлен также гала-спектакль «Gala de Revelion pe stil vechi» 13 января — даты публикует календарь на tnob.md.',
          'Вторая половина месяца — за большими концертами на Chișinău Arena. 15 января там играет LEGENDARY ROCK VOICES: рок-хиты в симфонической версии, билеты от 350 леев. 23 января — сольный концерт Skryptonite (от 800 леев, со строгими возрастными ограничениями: до 7 лет вход закрыт). А 29 января в Национальном дворце им. Николае Сулака выступает грузинский Национальный балет «Сухишвили» — 90 минут народного танца с живым оркестром, билеты 400–1500 леев.',
          'Если на улице холодно, в январе работают две длительные выставки в Национальном музее истории: «MONEDA» — об истории денег, открыта до 28 февраля, и выставка памятников культуры Кукутень–Триполье, которая продлится до сентября 2027 года. Обе — спокойный вариант на полдня, когда гулять по городу не хочется.',
        ],
      },
      ro: {
        imageCaption: 'Chișinău, ianuarie 2026',
        title: 'Unde mergi la Chișinău în ianuarie 2027: vacanță, concerte și expoziții',
        seoTitle: 'Chișinăul în ianuarie 2027',
        excerpt:
          'Ce se întâmplă în oraș în prima lună a anului: de la spectacole pentru copii în vacanță până la concerte mari la Arena.',
        body: [
          'Ianuarie la Chișinău se împarte în două. Primele două săptămâni sunt încă o prelungire a sărbătorilor: Târgul de Crăciun din Piața Marii Adunări Naționale funcționează până pe 17 ianuarie, iar în noaptea de 13 spre 14 ianuarie orașul sărbătorește Anul Nou pe stil vechi, așa că atmosfera de sărbătoare ține mai mult decât în majoritatea capitalelor europene.',
          'Pentru familiile cu copii, data importantă a vacanței este 3 ianuarie: de la ora 17:00, la Teatrul Național de Operă și Balet se joacă spectacolul de teatru și circ „Alice in Amazing World” (bilete 250–500 lei). Tot la teatru, în ianuarie este anunțată și „Gala de Revelion pe stil vechi” din 13 ianuarie — datele sunt publicate în calendarul de pe tnob.md.',
          'A doua jumătate a lunii aparține concertelor mari de la Chișinău Arena. Pe 15 ianuarie cântă LEGENDARY ROCK VOICES: hituri rock în versiune simfonică, bilete de la 350 de lei. Pe 23 ianuarie — concertul solo Skryptonite (de la 800 de lei, cu restricții de vârstă stricte: sub 7 ani accesul este interzis). Iar pe 29 ianuarie, la Palatul Național „Nicolae Sulac”, evoluează Baletul Național al Georgiei „Sukhishvili” — 90 de minute de dans popular cu orchestră live, bilete 400–1500 lei.',
          'Dacă afară e frig, în ianuarie sunt deschise două expoziții de durată la Muzeul Național de Istorie: „MONEDA”, despre istoria banilor, deschisă până pe 28 februarie, și expoziția de vestigii ale culturii Cucuteni–Tripolie, care ține până în septembrie 2027. Ambele sunt o variantă liniștită pentru o jumătate de zi, când nu ai chef să te plimbi prin oraș.',
        ],
      },
    },
  },
  {
    id: 'article-61',
    slug: 'mcdonalds-chisinau',
    title: 'McDonald\'s у Кишиневі: адреси, графік роботи і де McDrive працює цілодобово',
    seoTitle: 'McDonald\'s у Кишиневі: адреси, графік, телефони',
    excerpt:
      '11 ресторанів у Кишиневі та Кодру: адреси, години роботи залів і телефони. У шести McDrive працює цілодобово, а в центрі зал відкритий до 02:00.',
    keywords: [
      'макдональдс кишинів',
      'mcdonalds кишинів адреси',
      'макдональдс кишинів графік роботи',
      'макдональдс цілодобово кишинів',
      'mcdrive кишинів',
      'де поїсти вночі в кишиневі',
      'макдональдс кишинів телефон',
    ],
    body: [
      'У Кишиневі та передмісті Кодру працюють 11 ресторанів McDonald\'s: два на центральному проспекті Штефана чел Маре, два в торгових центрах MallDova і Port Mall, два на Буюканах, по одному на Ришканівці, Ботаніці, Чокані й Телецентрі та один у Кодру. Адреси, години роботи й телефони звірено 15 грудня 2026 року зі списком ресторанів на офіційному сайті McDonald\'s Moldova.',
      'Замовити їжу вночі можна в семи з них. Цілодобовий McDrive для автомобілів працює в шести ресторанах: Râșcani (str. Alecu Russo 2), Botanica (bd. Dacia 21/1), Zity (str. Calea Ieșilor 8), Buiucani (str. Alba Iulia 194/A), Ciocana (bd. Mircea cel Bătrân 25/A) і Codru (str. Haiducilor 31). Сьомий — McDonald\'s Unic на bd. Ștefan cel Mare și Sfânt 8: там цілодобово працює McExpress, і це єдина цілодобова точка мережі в центрі.',
      'Найдовше посидіти в залі можна в McDonald\'s Centru на bd. Ștefan cel Mare și Sfânt 134/1: у пʼятницю й суботу зал відкритий до 02:00, у неділю до 01:00, з понеділка по четвер до 24:00. Зали ресторанів Râșcani, Botanica, Zity, Buiucani і Ciocana щодня працюють до 01:00.',
      'Найраніше, о 07:00, відчиняються шість ресторанів: Râșcani, Botanica, Zity, Buiucani, Ciocana і Telecentru. Centru та Unic починають роботу о 07:30, Codru — о 08:00.',
      'Найкоротший графік у ресторанів у торгових центрах: McDonald\'s Mall у Shopping MallDova (str. Arborilor 21) і McDonald\'s Port Mall (str. Mihail Sadoveanu 42/6) відкриті щодня з 10:00 до 22:00. Зал McDonald\'s Unic зачиняється о 22:30, зали Telecentru (șos. Hâncești 2) і Codru — о 23:00.',
      'Телефони ресторанів: Centru — 079 40 11 24, Unic — 060 40 11 55, Mall — 079 40 11 95, Râșcani — 079 40 11 25, Botanica — 079 40 11 26, Zity — 079 40 11 31, Buiucani — 079 40 11 89, Ciocana — 060 40 04 15, Port Mall — 060 40 04 11, Telecentru — 060 40 04 17, Codru — 069 95 54 77.',
      'Усі 11 ресторанів працюють без вихідних, зокрема в неділю. Перший McDonald\'s у Молдові відкрився у квітні 1998 року; за межами столиці мережа має ще один ресторан — у Бельцях, на str. Decebal 130.',
      'Нижче — картки всіх одинадцяти ресторанів з адресою, районом і графіком роботи залу.',
    ],
    category: 'food',
    image: '/images/articles/mcdonalds-chisinau.jpg',
    gallery: [
      {
        src: '/images/articles/mcdonalds-chisinau-lavash.jpg',
        caption: 'Сирні кільця з гауди й лаваш — позиції молдовського меню, жовтень 2025 року',
        credit: {
          author: 'MOs810',
          license: 'CC BY 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:Gouda_rings_and_lavash_in_Chisinau_MacDonalds.jpg',
        },
      },
      {
        src: '/images/articles/mcdonalds-chisinau-2006.jpg',
        caption: 'McDonald\'s у центрі Кишинева в серпні 2006 року: на щиті все по 9 лей',
        credit: {
          author: 'Dave Proffer',
          license: 'CC BY 2.0',
          url: 'https://commons.wikimedia.org/wiki/File:McDonald%27s,_downtown_Chi%C8%99in%C4%83u_-_Flickr_-_Dave_Proffer_(8).jpg',
        },
      },
    ],
    mapFromPlaces: true,
    mapAfterParagraph: 3,
    placeSlugs: [
      'mcdonalds-stefan-cel-mare',
      'mcdonalds-unic',
      'mcdonalds-malldova',
      'mcdonalds-riscani',
      'mcdonalds-botanica',
      'mcdonalds-zity',
      'mcdonalds-buiucani',
      'mcdonalds-ciocana',
      'mcdonalds-port-mall',
      'mcdonalds-telecentru',
      'mcdonalds-codru',
    ],
    publishedAt: '2026-12-15',
    i18n: {
      ru: {
        title: 'McDonald\'s в Кишинёве: адреса, часы работы и где McDrive работает круглосуточно',
        seoTitle: 'McDonald\'s в Кишинёве: адреса, часы работы, телефоны',
        excerpt:
          '11 ресторанов в Кишинёве и Кодру: адреса, часы работы залов и телефоны. В шести McDrive работает круглосуточно, а в центре зал открыт до 02:00.',
        keywords: [
          'макдональдс кишинёв',
          'макдональдс кишинев адреса',
          'макдональдс кишинев часы работы',
          'макдональдс круглосуточно кишинев',
          'макдрайв кишинев',
          'где поесть ночью в кишиневе',
          'макдональдс кишинев телефон',
        ],
        body: [
          'В Кишинёве и пригородном Кодру работают 11 ресторанов McDonald\'s: два на центральном проспекте Штефана чел Маре, два в торговых центрах MallDova и Port Mall, два на Буюканах, по одному на Рышкановке, Ботанике, Чеканах и Телецентре и один в Кодру. Адреса, часы работы и телефоны сверены 15 декабря 2026 года со списком ресторанов на официальном сайте McDonald\'s Moldova.',
          'Заказать еду ночью можно в семи из них. Круглосуточный McDrive для автомобилей работает в шести ресторанах: Râșcani (str. Alecu Russo 2), Botanica (bd. Dacia 21/1), Zity (str. Calea Ieșilor 8), Buiucani (str. Alba Iulia 194/A), Ciocana (bd. Mircea cel Bătrân 25/A) и Codru (str. Haiducilor 31). Седьмой — McDonald\'s Unic на bd. Ștefan cel Mare și Sfânt 8: там круглосуточно работает McExpress, и это единственная круглосуточная точка сети в центре.',
          'Дольше всего посидеть в зале можно в McDonald\'s Centru на bd. Ștefan cel Mare și Sfânt 134/1: в пятницу и субботу зал открыт до 02:00, в воскресенье до 01:00, с понедельника по четверг до 24:00. Залы ресторанов Râșcani, Botanica, Zity, Buiucani и Ciocana ежедневно работают до 01:00.',
          'Раньше всех, в 07:00, открываются шесть ресторанов: Râșcani, Botanica, Zity, Buiucani, Ciocana и Telecentru. Centru и Unic начинают работу в 07:30, Codru — в 08:00.',
          'Самый короткий график у ресторанов в торговых центрах: McDonald\'s Mall в Shopping MallDova (str. Arborilor 21) и McDonald\'s Port Mall (str. Mihail Sadoveanu 42/6) открыты ежедневно с 10:00 до 22:00. Зал McDonald\'s Unic закрывается в 22:30, залы Telecentru (șos. Hâncești 2) и Codru — в 23:00.',
          'Телефоны ресторанов: Centru — 079 40 11 24, Unic — 060 40 11 55, Mall — 079 40 11 95, Râșcani — 079 40 11 25, Botanica — 079 40 11 26, Zity — 079 40 11 31, Buiucani — 079 40 11 89, Ciocana — 060 40 04 15, Port Mall — 060 40 04 11, Telecentru — 060 40 04 17, Codru — 069 95 54 77.',
          'Все 11 ресторанов работают без выходных, в том числе в воскресенье. Первый McDonald\'s в Молдове открылся в апреле 1998 года; за пределами столицы у сети есть ещё один ресторан — в Бельцах, на str. Decebal 130.',
          'Ниже — карточки всех одиннадцати ресторанов с адресом, районом и графиком работы зала.',
        ],
        gallery: [
          'Сырные кольца из гауды и лаваш — позиции молдавского меню, октябрь 2025 года',
          'McDonald\'s в центре Кишинёва в августе 2006 года: на щите всё по 9 леев',
        ],
      },
      ro: {
        title: 'McDonald\'s în Chișinău: adrese, program și unde McDrive lucrează non-stop',
        seoTitle: 'McDonald\'s în Chișinău: adrese, program, telefoane',
        excerpt:
          '11 restaurante în Chișinău și Codru: adrese, program și telefoane. La șase McDrive lucrează non-stop, iar în centru sala e deschisă până la 02:00.',
        keywords: [
          'mcdonalds chișinău',
          'mcdonalds chisinau adrese',
          'mcdonalds chișinău program',
          'mcdonalds non stop chișinău',
          'mcdrive chișinău',
          'unde mănânci noaptea în chișinău',
          'mcdonalds chișinău telefon',
        ],
        body: [
          'În Chișinău și în suburbia Codru funcționează 11 restaurante McDonald\'s: două pe bulevardul central Ștefan cel Mare, două în centrele comerciale MallDova și Port Mall, două la Buiucani, câte unul la Râșcani, Botanica, Ciocana și Telecentru și unul în Codru. Adresele, programul și telefoanele au fost verificate pe 15 decembrie 2026 cu lista restaurantelor de pe site-ul oficial McDonald\'s Moldova.',
          'Noaptea poți comanda în șapte dintre ele. McDrive non-stop pentru mașini funcționează în șase restaurante: Râșcani (str. Alecu Russo 2), Botanica (bd. Dacia 21/1), Zity (str. Calea Ieșilor 8), Buiucani (str. Alba Iulia 194/A), Ciocana (bd. Mircea cel Bătrân 25/A) și Codru (str. Haiducilor 31). Al șaptelea este McDonald\'s Unic, pe bd. Ștefan cel Mare și Sfânt 8: acolo McExpress funcționează non-stop și este singurul punct non-stop al rețelei din centru.',
          'Cel mai târziu poți sta în sală la McDonald\'s Centru, pe bd. Ștefan cel Mare și Sfânt 134/1: vinerea și sâmbăta sala e deschisă până la 02:00, duminica până la 01:00, iar de luni până joi până la 24:00. Sălile restaurantelor Râșcani, Botanica, Zity, Buiucani și Ciocana lucrează zilnic până la 01:00.',
          'Cel mai devreme, la 07:00, se deschid șase restaurante: Râșcani, Botanica, Zity, Buiucani, Ciocana și Telecentru. Centru și Unic încep la 07:30, iar Codru la 08:00.',
          'Cel mai scurt program îl au restaurantele din centrele comerciale: McDonald\'s Mall din Shopping MallDova (str. Arborilor 21) și McDonald\'s Port Mall (str. Mihail Sadoveanu 42/6) sunt deschise zilnic între 10:00 și 22:00. Sala McDonald\'s Unic se închide la 22:30, iar sălile Telecentru (șos. Hâncești 2) și Codru la 23:00.',
          'Telefoanele restaurantelor: Centru — 079 40 11 24, Unic — 060 40 11 55, Mall — 079 40 11 95, Râșcani — 079 40 11 25, Botanica — 079 40 11 26, Zity — 079 40 11 31, Buiucani — 079 40 11 89, Ciocana — 060 40 04 15, Port Mall — 060 40 04 11, Telecentru — 060 40 04 17, Codru — 069 95 54 77.',
          'Toate cele 11 restaurante lucrează fără zile libere, inclusiv duminica. Primul McDonald\'s din Moldova s-a deschis în aprilie 1998; în afara capitalei, rețeaua mai are un restaurant la Bălți, pe str. Decebal 130.',
          'Mai jos sunt fișele tuturor celor unsprezece restaurante, cu adresa, sectorul și programul sălii.',
        ],
        gallery: [
          'Inele de cașcaval gouda și lavaș — produse din meniul moldovenesc, octombrie 2025',
          'Un McDonald\'s din centrul Chișinăului în august 2006: pe panou totul la 9 lei',
        ],
      },
    },
  },
  {
    id: 'article-62',
    slug: 'wineries-near-chisinau',
    title: 'Винарні біля Кишинева: Cricova, Mileștii Mici і Castel Mimi — ціни, графік і запис',
    seoTitle: 'Винарні біля Кишинева: ціни й графік',
    excerpt:
      'Три винарні за годину дороги від міста. Ціни екскурсій Cricova і Castel Mimi станом на 17 грудня 2026 року, графіки й головна пастка з попереднім записом.',
    keywords: [
      'винарні біля кишинева',
      'кріково екскурсія ціна',
      'cricova ціни екскурсій',
      'мілештій мічь екскурсія',
      'castel mimi екскурсія ціна',
      'винні тури молдова',
      'екскурсія на винзавод з кишинева',
    ],
    body: [
      'У межах години дороги від Кишинева працюють три винарні, куди пускають з екскурсією: Cricova за 15 кілометрів на північ, Mileștii Mici за 20 кілометрів на південь і Castel Mimi в селі Бульбоака, приблизно за 40 кілометрів на схід. Усі три приймають тільки за попереднім записом — приїхати без домовленості не вийде в жодну.',
      'Cricova — це 120 кілометрів підземних галерей у колишніх вапнякових каменоломнях, місцями на глибині до 80 метрів. Температура там тримається близько +12…+14 °C цілий рік, вологість 97–98 відсотків, а в енотеці зберігається майже 1,3 мільйона пляшок. Ці цифри наведено на офіційному сайті винарні.',
      'Екскурсії Cricova коштують від 200 до 3100 леїв з людини, залежно від програми. Найдешевший варіант — «Pachet Social» за 200 леїв, але він доступний лише організованим групам від 15 осіб: школярам, студентам, викладачам. «Matinal» за 250 леїв проводять тільки з понеділка по пʼятницю й лише об 10:00. Звичайна екскурсія «Orașul Subteran» триває 1 година 10 хвилин і коштує 400 леїв. Далі — «Business» за 700, «Expert» за 950, «Național» за 1300, «Premium» за 2000 і «V.I.P» за 3100 леїв.',
      'Головне, що варто порахувати заздалегідь: після 16:00 і у вихідні до ціни кожного пакета додається 100 леїв з людини. У святкові дні «Matinal» не проводять узагалі, а решта пакетів теж дорожчає на 100 леїв. Екскурсії приймають з понеділка по пʼятницю з 10:00 до 20:00, у суботу й неділю з 10:00 до 18:00. Ціни звірено з офіційним сайтом 17 грудня 2026 року.',
      'Mileștii Mici — сусідня винарня з найбільшою у світі колекцією вина за обсягом, занесеною до Книги рекордів Гіннеса 2007 року: близько двох мільйонів пляшок. Загальна довжина галерей — 250 кілометрів, з них у роботі приблизно 120. Цін і графіка ми тут не наводимо: сайт винарні закриває свої сторінки від автоматичного зчитування, тож єдиний чесний спосіб дізнатися вартість — зателефонувати або написати їм напряму.',
      'Castel Mimi в Бульбоаці — відреставрований маєток Костянтина Мімі, останнього губернатора Бессарабії, з винзаводом кінця XIX століття. Найкоротша екскурсія «Simbol» триває 1 годину 10 хвилин і коштує 400 леїв з людини в будні; у суботу й неділю до 12:00 — 450 леїв. Діти до 12 років платять 180 леїв, від 13 до 17 — 280 леїв.',
      'Довші програми Castel Mimi: «Iconic» за 850 леїв (1 година 30 хвилин, пʼять вин із закусками), «Authentic» з обідом за 1100 і з вечерею за 1200 леїв (по дві години), «Fusion» за 1350 леїв (2 години 30 хвилин) і «The Governor» за 3000 леїв (три години з найстарішою винною колекцією Молдови). Винарня попереджає окремо: якщо ви запізнилися, візит можуть скоротити або скасувати без попередження. Ціни звірено 17 грудня 2026 року.',
      'Практична порада для всіх трьох: у підземних галереях Cricova і Mileștii Mici прохолодно навіть улітку — легкої куртки не завадить. І памʼятайте про дегустацію: за кермом має бути той, хто не пʼє, або варто брати машину з водієм.',
    ],
    category: 'walks',
    image: '/images/articles/milestii-mici-gallery.jpg',
    imageCredit: {
      author: 'Diego Delso, delso.photo',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Bodegas_de_Mile%C8%99tii_Mici,_Moldavia,_2023-11-02,_DD_75-77_HDR.jpg',
    },
    gallery: [
      {
        src: '/images/articles/cricova-cellar.jpg',
        caption: 'Вхід на територію Cricova',
        credit: {
          author: 'Gikü',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:MD.C.Cricova_-_vin%C4%83ria_-_feb_2021_-_01.jpg',
        },
      },
      {
        src: '/images/articles/cricova-wagon-museum.jpg',
        caption: 'Підземний музей Cricova: віз із бочкою в галереї',
        credit: {
          author: 'Mutialulu',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:Cricova-wagon-museum.jpg',
        },
      },
      {
        src: '/images/articles/cricova-tasting-room.jpg',
        caption: 'Акваріум у дегустаційній залі Cricova',
        credit: {
          author: 'Andrew Milligan sumo',
          license: 'CC BY 2.0',
          url: 'https://commons.wikimedia.org/wiki/File:Tasting_Room,_Two,_Cricova_Winery,_Moldova_(29871458757).jpg',
        },
      },
      {
        src: '/images/articles/milestii-mici-bottles.jpg',
        caption: 'Винний фонтан біля входу в Mileștii Mici',
        credit: {
          author: 'Diego Delso, delso.photo',
          license: 'CC BY-SA 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:Bodegas_de_Mile%C8%99tii_Mici,_Moldavia,_2023-11-02,_DD_73.jpg',
        },
      },
      {
        src: '/images/articles/castel-mimi-pavilion.jpg',
        caption: 'Центральний корпус Castel Mimi після реставрації',
        credit: {
          author: 'Agenția de Inspectare și Restaurare a Monumentelor',
          license: 'CC BY-SA 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:AIRM_-_Fabrica_de_vin_a_familiei_Mimi_-_octombrie_2016_-_1295662673791816.jpg',
        },
      },
      {
        src: '/images/articles/castel-mimi-hall.jpg',
        caption: 'Склепінчаста зала всередині Castel Mimi',
        credit: {
          author: 'Agenția de Inspectare și Restaurare a Monumentelor',
          license: 'CC BY-SA 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:AIRM_-_Fabrica_de_vin_a_familiei_Mimi_-_octombrie_2016_-_1295663407125076.jpg',
        },
      },
    ],
    mapAfterParagraph: 2,
    mapPoints: [
      {
        name: 'Cricova',
        latitude: 47.14854,
        longitude: 28.86036,
        note: '120 км галерей, глибина до 80 метрів',
      },
      {
        name: 'Mileștii Mici',
        latitude: 46.92089,
        longitude: 28.82062,
        note: '250 км галерей, близько двох мільйонів пляшок',
      },
      {
        name: 'Castel Mimi',
        latitude: 46.89231,
        longitude: 29.29225,
        note: 'Бульбоака, лише за попереднім записом',
      },
    ],
    placeSlugs: [
      'wine-gogh-puskin',
      'fuior-gourmet-chisinau',
    ],
    partner: 'localrent',
    publishedAt: '2026-12-17',
    i18n: {
      ru: {
        title: 'Винодельни рядом с Кишинёвом: Cricova, Mileștii Mici и Castel Mimi — цены, график и запись',
        seoTitle: 'Винодельни рядом с Кишинёвом: цены и график',
        excerpt:
          'Три винодельни в часе езды от города. Цены экскурсий Cricova и Castel Mimi на 17 декабря 2026 года, графики и главная ловушка с предварительной записью.',
        keywords: [
          'винодельни рядом с кишинёвом',
          'криково экскурсия цена',
          'cricova цены экскурсий',
          'милештий мичь экскурсия',
          'castel mimi экскурсия цена',
          'винные туры молдова',
          'экскурсия на винзавод из кишинева',
        ],
        mapPoints: [
          {
            name: 'Cricova',
            note: '120 км галерей, глубина до 80 метров',
          },
          {
            name: 'Mileștii Mici',
            note: '250 км галерей, около двух миллионов бутылок',
          },
          {
            name: 'Castel Mimi',
            note: 'Бульбоака, только по предварительной записи',
          },
        ],
        body: [
          'В пределах часа езды от Кишинёва работают три винодельни, куда пускают с экскурсией: Cricova в 15 километрах к северу, Mileștii Mici в 20 километрах к югу и Castel Mimi в селе Бульбоака, примерно в 40 километрах к востоку. Все три принимают только по предварительной записи — приехать без договорённости не получится ни в одну.',
          'Cricova — это 120 километров подземных галерей в бывших известняковых каменоломнях, местами на глубине до 80 метров. Температура держится около +12…+14 °C круглый год, влажность 97–98 процентов, а в энотеке хранится почти 1,3 миллиона бутылок. Эти цифры приведены на официальном сайте винодельни.',
          'Экскурсии Cricova стоят от 200 до 3100 леев с человека, в зависимости от программы. Самый дешёвый вариант — «Pachet Social» за 200 леев, но он доступен только организованным группам от 15 человек: школьникам, студентам, преподавателям. «Matinal» за 250 леев проводят только с понедельника по пятницу и лишь в 10:00. Обычная экскурсия «Orașul Subteran» длится 1 час 10 минут и стоит 400 леев. Дальше — «Business» за 700, «Expert» за 950, «Național» за 1300, «Premium» за 2000 и «V.I.P» за 3100 леев.',
          'Главное, что стоит посчитать заранее: после 16:00 и в выходные к цене каждого пакета добавляется 100 леев с человека. В праздничные дни «Matinal» не проводят вообще, а остальные пакеты тоже дорожают на 100 леев. Экскурсии принимают с понедельника по пятницу с 10:00 до 20:00, в субботу и воскресенье с 10:00 до 18:00. Цены сверены с официальным сайтом 17 декабря 2026 года.',
          'Mileștii Mici — соседняя винодельня с крупнейшей в мире коллекцией вина по объёму, занесённой в Книгу рекордов Гиннеса 2007 года: около двух миллионов бутылок. Общая длина галерей — 250 километров, из них в работе примерно 120. Цен и графика мы здесь не приводим: сайт винодельни закрывает свои страницы от автоматического считывания, поэтому единственный честный способ узнать стоимость — позвонить или написать им напрямую.',
          'Castel Mimi в Бульбоаке — отреставрированная усадьба Константина Мими, последнего губернатора Бессарабии, с винзаводом конца XIX века. Самая короткая экскурсия «Simbol» длится 1 час 10 минут и стоит 400 леев с человека в будни; в субботу и воскресенье до 12:00 — 450 леев. Дети до 12 лет платят 180 леев, от 13 до 17 — 280 леев.',
          'Более длинные программы Castel Mimi: «Iconic» за 850 леев (1 час 30 минут, пять вин с закусками), «Authentic» с обедом за 1100 и с ужином за 1200 леев (по два часа), «Fusion» за 1350 леев (2 часа 30 минут) и «The Governor» за 3000 леев (три часа с самой старой винной коллекцией Молдовы). Винодельня предупреждает отдельно: если вы опоздали, визит могут сократить или отменить без предупреждения. Цены сверены 17 декабря 2026 года.',
          'Практический совет для всех трёх: в подземных галереях Cricova и Mileștii Mici прохладно даже летом — лёгкая куртка не помешает. И помните про дегустацию: за рулём должен быть тот, кто не пьёт, или стоит брать машину с водителем.',
        ],
        gallery: [
          'Вход на территорию Cricova',
          'Подземный музей Cricova: телега с бочкой в галерее',
          'Аквариум в дегустационном зале Cricova',
          'Винный фонтан у входа в Mileștii Mici',
          'Центральный корпус Castel Mimi после реставрации',
          'Сводчатый зал внутри Castel Mimi',
        ],
      },
      ro: {
        title: 'Crame lângă Chișinău: Cricova, Mileștii Mici și Castel Mimi — prețuri, program și programare',
        seoTitle: 'Crame lângă Chișinău: prețuri și program',
        excerpt:
          'Trei crame la o oră de oraș. Prețurile excursiilor la Cricova și Castel Mimi la 17 decembrie 2026, programele și capcana principală cu programarea.',
        keywords: [
          'crame lângă chișinău',
          'cricova excursie preț',
          'prețuri excursii cricova',
          'mileștii mici excursie',
          'castel mimi excursie preț',
          'tururi de vin moldova',
          'excursie la cramă din chișinău',
        ],
        mapPoints: [
          {
            name: 'Cricova',
            note: '120 km de galerii, până la 80 de metri adâncime',
          },
          {
            name: 'Mileștii Mici',
            note: '250 km de galerii, circa două milioane de sticle',
          },
          {
            name: 'Castel Mimi',
            note: 'Bulboaca, doar cu programare',
          },
        ],
        body: [
          'La mai puțin de o oră de Chișinău funcționează trei crame care primesc vizitatori cu excursie: Cricova, la 15 kilometri spre nord, Mileștii Mici, la 20 de kilometri spre sud, și Castel Mimi, în satul Bulboaca, la circa 40 de kilometri spre est. Toate trei primesc doar cu programare — nicăieri nu poți veni pur și simplu.',
          'Cricova înseamnă 120 de kilometri de galerii subterane în fostele cariere de calcar, pe alocuri la 80 de metri adâncime. Temperatura se menține în jur de +12…+14 °C tot anul, umiditatea este de 97–98 la sută, iar în enotecă se păstrează aproape 1,3 milioane de sticle. Cifrele sunt de pe site-ul oficial al cramei.',
          'Excursiile la Cricova costă între 200 și 3100 de lei de persoană, în funcție de program. Cea mai ieftină variantă este „Pachet Social”, 200 de lei, dar e disponibilă doar grupurilor organizate de cel puțin 15 persoane: elevi, studenți, profesori. „Matinal”, 250 de lei, se ține doar de luni până vineri și exclusiv la ora 10:00. Excursia obișnuită „Orașul Subteran” durează 1 oră și 10 minute și costă 400 de lei. Urmează „Business” — 700, „Expert” — 950, „Național” — 1300, „Premium” — 2000 și „V.I.P” — 3100 de lei.',
          'Principalul lucru de calculat din timp: după ora 16:00 și în weekend, la prețul fiecărui pachet se adaugă 100 de lei de persoană. În zilele de sărbătoare „Matinal” nu se organizează deloc, iar restul pachetelor se scumpesc tot cu 100 de lei. Excursiile se fac de luni până vineri între 10:00 și 20:00, sâmbăta și duminica între 10:00 și 18:00. Prețurile au fost verificate pe site-ul oficial pe 17 decembrie 2026.',
          'Mileștii Mici este crama vecină, cu cea mai mare colecție de vin din lume ca volum, înscrisă în Cartea Recordurilor Guinness în 2007: circa două milioane de sticle. Lungimea totală a galeriilor este de 250 de kilometri, dintre care aproximativ 120 sunt în folosință. Prețurile și programul nu le dăm aici: site-ul cramei își închide paginile pentru citire automată, așa că singura cale corectă de a afla costul este să le scrii sau să le telefonezi direct.',
          'Castel Mimi din Bulboaca este conacul restaurat al lui Constantin Mimi, ultimul guvernator al Basarabiei, cu o fabrică de vin de la sfârșitul secolului al XIX-lea. Cea mai scurtă excursie, „Simbol”, durează 1 oră și 10 minute și costă 400 de lei de persoană în zilele lucrătoare; sâmbăta și duminica, până la ora 12:00, costă 450 de lei. Copiii până la 12 ani plătesc 180 de lei, cei între 13 și 17 ani — 280 de lei.',
          'Programele mai lungi de la Castel Mimi: „Iconic” — 850 de lei (1 oră și 30 de minute, cinci vinuri cu aperitive), „Authentic” cu prânz — 1100 de lei și cu cină — 1200 de lei (câte două ore), „Fusion” — 1350 de lei (2 ore și 30 de minute) și „The Governor” — 3000 de lei (trei ore, cu cea mai veche colecție de vin din Moldova). Crama avertizează separat: dacă întârzii, vizita poate fi scurtată sau anulată fără înștiințare. Prețurile au fost verificate pe 17 decembrie 2026.',
          'Un sfat practic pentru toate trei: în galeriile subterane de la Cricova și Mileștii Mici este răcoare chiar și vara — o jachetă subțire nu strică. Și nu uitați de degustare: la volan trebuie să fie cineva care nu bea, sau merită să luați o mașină cu șofer.',
        ],
        gallery: [
          'Intrarea pe teritoriul Cricova',
          'Muzeul subteran Cricova: căruța cu butoi în galerie',
          'Acvariul din sala de degustare de la Cricova',
          'Fântâna cu vin de la intrarea în Mileștii Mici',
          'Corpul central al Castel Mimi după restaurare',
          'Sala boltită din interiorul Castel Mimi',
        ],
      },
    },
  },
  {
    id: 'article-63',
    slug: 'cetatea-soroca',
    title: 'Сорокська фортеця: графік роботи, квитки й що там дивитися',
    seoTitle: 'Сорокська фортеця: графік роботи і квитки',
    excerpt:
      'Єдина кругла фортеця Молдови, 160 км на північ від Кишинева. Графік за даними музею, ціни квитків і чому взимку туди треба домовлятися заздалегідь.',
    keywords: [
      'сорокська фортеця',
      'сорока фортеця графік роботи',
      'сорока фортеця квитки ціна',
      'cetatea soroca',
      'що подивитися в сороці',
      'поїздка з кишинева в сороку',
    ],
    body: [
      'Сорокська фортеця стоїть на березі Дністра приблизно за 160 кілометрів на північ від Кишинева. Це найцілісніша середньовічна фортеця країни й єдина кругла: усередині вона справді кільце, а не прямокутник, як більшість молдовських укріплень.',
      'Укріплення тут заклав Штефан чел Маре 1499 року — спершу деревʼяне, щоб тримати брід через Дністер. У камені фортецю перебудував його син Петру Рареш між 1543 і 1546 роками, і саме цю споруду видно сьогодні. Це правильне коло близько 30 метрів у поперечнику зі стінами завтовшки 3 метри й чотирма вежами по колу та надбрамною; кожна вежа має чотири яруси, два нижні з яких були артилерійськими.',
      'Фортеця — філія Сорокського музею історії та етнографії, і графік у неї музейний. За даними музею, вона відкрита з середи по неділю з 9:00 до 18:00 з перервою з 13:00 до 14:00. Понеділок і вівторок — вихідні. Це перше, через що зривається поїздка: люди виїжджають з Кишинева в понеділок і дістаються зачинених воріт за дві з половиною години дороги.',
      'Друга пастка — холодний сезон. Молдовські медіа писали, що на зиму фортецю зачиняють для вільного відвідування, але потрапити всередину можна, домовившись заздалегідь через туристичний інформаційний центр біля фортеці. Якщо їдете з листопада по березень, варто подзвонити перед виїздом.',
      'Квитки, за даними молдовських медіа, коштують 30 леїв для дорослих і 10 леїв для дітей від 7 до 17 років; молодші проходять безкоштовно. Офіційного прайсу на сайті музею немає, тож ці цифри ми подаємо як такі, що походять із преси, а не з першоджерела — суму варто уточнити на місці.',
      'Усередині відкритий внутрішній двір із дерев’яними галереями вздовж стін, якими можна піднятися, каплиця в надбрамній вежі й оглядовий майданчик зверху — з нього видно Дністер і берег України на тому боці. Обходу вистачає години, з підйомами на вежі — півтори.',
      'За кілька кілометрів від міста на пагорбі стоїть «Свічка Подяки» — памʼятник, до якого ведуть понад шістсот сходинок. Це теж філія музею, і графік у неї інший: за даними музею, з понеділка по пʼятницю з 9:00 до 18:00 з перервою з 13:00 до 14:00, у суботу й неділю вихідний. Тобто в один вихідний день обидва обʼєкти не зібрати.',
      'Сорока розташована так, що громадським транспортом поїздка займе більшу частину дня в один бік. Якщо виїжджати автомобілем зранку, фортецю, «Свічку Подяки» і прогулянку набережною реально вкласти в один день.',
    ],
    category: 'walks',
    image: '/images/articles/soroca-fortress.jpg',
    imageCredit: {
      author: 'Diego Delso, delso.photo',
      license: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Fuerte_de_Soroca,_Soroca,_Moldavia,_2023-11-01,_DD_01.jpg',
    },
    gallery: [
      {
        src: '/images/articles/soroca-fortress-river.jpg',
        caption: 'Внутрішній двір фортеці: кільце стін і дерев’яні галереї',
        credit: {
          author: 'Photobank MD',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BE%D1%80%D0%BE%D0%BA%D1%81%D0%BA%D0%B0%D1%8F_%D0%BA%D1%80%D0%B5%D0%BF%D0%BE%D1%81%D1%82%D1%8C_Cetatea_Soroca_Soroca_Fortress_(42928901360).jpg',
        },
      },
      {
        src: '/images/articles/soroca-fortress-tower.jpg',
        caption: 'Одна з веж зблизька — мурування з місцевого вапняку',
        credit: {
          author: 'Popușoi Radu Cornel',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:One_of_Soroca_Fortress_tower.jpg',
        },
      },
      {
        src: '/images/articles/soroca-fortress-from-city.jpg',
        caption: 'Фортеця стоїть просто в місті, за кілька хвилин від центральної вулиці',
        credit: {
          author: 'Popușoi Radu Cornel',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:Soroca_Fortress,_view_from_the_city.jpg',
        },
      },
    ],
    mapAfterParagraph: 2,
    mapPoints: [
      {
        name: 'Сорокська фортеця',
        latitude: 48.16133,
        longitude: 28.30525,
        note: 'ср–нд 9:00–18:00, перерва 13:00–14:00',
      },
      {
        name: '«Свічка Подяки»',
        latitude: 48.1372,
        longitude: 28.30477,
        note: 'на пагорбі за містом, пн–пт 9:00–18:00',
      },
    ],
    placeSlugs: [
      'wine-gogh-puskin',
    ],
    partner: 'localrent',
    publishedAt: '2026-12-17',
    i18n: {
      ru: {
        title: 'Сорокская крепость: график работы, билеты и что там смотреть',
        seoTitle: 'Сорокская крепость: график работы и билеты',
        excerpt:
          'Единственная круглая крепость Молдовы, 160 км к северу от Кишинёва. График по данным музея, цены билетов и почему зимой туда нужно договариваться заранее.',
        keywords: [
          'сорокская крепость',
          'сорока крепость график работы',
          'сорока крепость билеты цена',
          'cetatea soroca',
          'что посмотреть в сороках',
          'поездка из кишинёва в сороки',
        ],
        mapPoints: [
          {
            name: 'Сорокская крепость',
            note: 'ср–вс 9:00–18:00, перерыв 13:00–14:00',
          },
          {
            name: '«Свеча Благодарения»',
            note: 'на холме за городом, пн–пт 9:00–18:00',
          },
        ],
        body: [
          'Сорокская крепость стоит на берегу Днестра примерно в 160 километрах к северу от Кишинёва. Это самая целостная средневековая крепость страны и единственная круглая: внутри она действительно кольцо, а не прямоугольник, как большинство молдавских укреплений.',
          'Укрепление здесь заложил Штефан чел Маре в 1499 году — сначала деревянное, чтобы держать брод через Днестр. В камне крепость перестроил его сын Петру Рареш между 1543 и 1546 годами, и именно это сооружение видно сегодня. Это правильный круг около 30 метров в поперечнике со стенами толщиной 3 метра и четырьмя башнями по кругу и надвратной; у каждой башни четыре яруса, два нижних из которых были артиллерийскими.',
          'Крепость — филиал Сорокского музея истории и этнографии, и график у неё музейный. По данным музея, она открыта со среды по воскресенье с 9:00 до 18:00 с перерывом с 13:00 до 14:00. Понедельник и вторник — выходные. Это первое, из-за чего срывается поездка: люди выезжают из Кишинёва в понедельник и добираются до закрытых ворот за два с половиной часа дороги.',
          'Вторая ловушка — холодный сезон. Молдавские медиа писали, что на зиму крепость закрывают для свободного посещения, но попасть внутрь можно, договорившись заранее через туристический информационный центр рядом с крепостью. Если едете с ноября по март, стоит позвонить перед выездом.',
          'Билеты, по данным молдавских медиа, стоят 30 леев для взрослых и 10 леев для детей от 7 до 17 лет; младшие проходят бесплатно. Официального прайса на сайте музея нет, поэтому эти цифры мы подаём как пришедшие из прессы, а не из первоисточника — сумму стоит уточнить на месте.',
          'Внутри открытый двор с деревянными галереями вдоль стен, по которым можно подняться, часовня в надвратной башне и смотровая площадка наверху — с неё виден Днестр и берег Украины на той стороне. Обхода хватает часа, с подъёмами на башни — полутора.',
          'В нескольких километрах от города на холме стоит «Свеча Благодарения» — памятник, к которому ведут более шестисот ступеней. Это тоже филиал музея, и график у него другой: по данным музея, с понедельника по пятницу с 9:00 до 18:00 с перерывом с 13:00 до 14:00, в субботу и воскресенье выходной. То есть в один выходной день оба объекта не собрать.',
          'Сороки расположены так, что общественным транспортом поездка займёт большую часть дня в одну сторону. Если выезжать на машине с утра, крепость, «Свечу Благодарения» и прогулку по набережной реально уложить в один день.',
        ],
        gallery: [
          'Внутренний двор крепости: кольцо стен и деревянные галереи',
          'Одна из башен вблизи — кладка из местного известняка',
          'Крепость стоит прямо в городе, в нескольких минутах от центральной улицы',
        ],
      },
      ro: {
        title: 'Cetatea Soroca: program, bilete și ce poți vedea acolo',
        seoTitle: 'Cetatea Soroca: program și bilete',
        excerpt:
          'Singura cetate circulară din Moldova, la 160 km nord de Chișinău. Programul după datele muzeului, prețurile biletelor și de ce iarna trebuie să te înțelegi din timp.',
        keywords: [
          'cetatea soroca',
          'cetatea soroca program',
          'cetatea soroca bilete preț',
          'soroca obiective turistice',
          'ce să vezi în soroca',
          'excursie din chișinău la soroca',
        ],
        mapPoints: [
          {
            name: 'Cetatea Soroca',
            note: 'mi–du 9:00–18:00, pauză 13:00–14:00',
          },
          {
            name: '„Lumânarea Recunoștinței”',
            note: 'pe dealul de lângă oraș, lu–vi 9:00–18:00',
          },
        ],
        body: [
          'Cetatea Soroca se află pe malul Nistrului, la aproximativ 160 de kilometri nord de Chișinău. Este cea mai bine păstrată cetate medievală din țară și singura circulară: pe dinăuntru chiar este un inel, nu un dreptunghi, cum sunt majoritatea fortificațiilor moldovenești.',
          'Fortificația a fost ridicată aici de Ștefan cel Mare în 1499 — la început din lemn, ca să apere vadul Nistrului. În piatră a reconstruit-o fiul său, Petru Rareș, între 1543 și 1546, iar aceasta este construcția care se vede astăzi. Este un cerc regulat de circa 30 de metri în diametru, cu ziduri groase de 3 metri și cu patru turnuri pe circumferință plus cel de la poartă; fiecare turn are patru niveluri, dintre care cele două de jos erau pentru artilerie.',
          'Cetatea este o filială a Muzeului de Istorie și Etnografie din Soroca, așa că are program de muzeu. Potrivit muzeului, este deschisă de miercuri până duminică, între 9:00 și 18:00, cu pauză între 13:00 și 14:00. Luni și marți sunt zile libere. Acesta este primul motiv pentru care se strică drumul: oamenii pleacă luni din Chișinău și ajung la porți închise după două ore și jumătate de mers.',
          'A doua capcană este sezonul rece. Presa din Moldova a scris că iarna cetatea se închide pentru vizitarea liberă, dar se poate intra dacă te înțelegi din timp prin centrul de informare turistică de lângă cetate. Dacă mergeți între noiembrie și martie, merită să sunați înainte de plecare.',
          'Biletele, potrivit presei din Moldova, costă 30 de lei pentru adulți și 10 lei pentru copiii între 7 și 17 ani; cei mai mici intră gratuit. Pe site-ul muzeului nu există o listă oficială de prețuri, așa că dăm aceste cifre ca provenind din presă, nu din sursa primară — suma merită confirmată la fața locului.',
          'Înăuntru se află curtea deschisă cu galerii de lemn de-a lungul zidurilor, pe care se poate urca, o capelă în turnul de la poartă și o terasă de sus — de acolo se văd Nistrul și malul Ucrainei de partea cealaltă. Pentru un tur ajunge o oră, iar cu urcatul în turnuri — o oră și jumătate.',
          'La câțiva kilometri de oraș, pe un deal, se află „Lumânarea Recunoștinței” — un monument la care duc peste șase sute de trepte. Este tot o filială a muzeului și are alt program: potrivit muzeului, de luni până vineri, între 9:00 și 18:00, cu pauză între 13:00 și 14:00, iar sâmbăta și duminica este închis. Prin urmare, într-o singură zi de weekend nu le poți prinde pe amândouă.',
          'Soroca este așezată astfel încât cu transportul public drumul ia cea mai mare parte a zilei într-o singură direcție. Dacă plecați cu mașina dimineața, cetatea, „Lumânarea Recunoștinței” și o plimbare pe faleză încap într-o singură zi.',
        ],
        gallery: [
          'Curtea interioară a cetății: inelul de ziduri și galeriile de lemn',
          'Unul dintre turnuri de aproape — zidărie din calcar local',
          'Cetatea se află chiar în oraș, la câteva minute de strada centrală',
        ],
      },
    },
  },
  {
    id: 'article-64',
    slug: 'date-restaurants-chisinau',
    title: "Ресторан для побачення в Кишиневі: де повечеряти вдвох і куди піти після",
    seoTitle: "Ресторан для побачення в Кишиневі — 2026",
    excerpt:
      "Де повечеряти вдвох у Кишиневі: заклади з бронюванням, графіком і цінами з їхніх сайтів, порівняльна таблиця, пізня вечеря і прогулянка після. Грудень 2026.",
    keywords: [
      "ресторан для побачення кишинів",
      "де повечеряти вдвох кишинів",
      "романтичний ресторан кишинів",
      "куди піти на побачення в кишиневі",
      "вечеря вдвох кишинів",
      "де пізно повечеряти в кишиневі",
    ],
    body: [
      "Для вечері вдвох у Кишиневі найпростіше обрати заклад, де можна забронювати столик, і поруч — місце для прогулянки. У центрі це вулиця Пушкіна: Fuior Gourmet (str. Pușkin 30) приймає бронювання, працює з 09:00 до 23:00, страви в меню — від 65 до 420 леїв. Для пізньої вечері є Trattoria Della Nonna на Ботаніці: вона працює цілодобово.",
      "Оновлено: грудень 2026 року. Адреси, графіки й ціни нижче — з карток нашого каталогу, а ті звірені з власними сайтами закладів; координати — з OpenStreetMap.",
      "- Де повечеряти вдвох у центрі Кишинева?\n- Порівняння: заклади для побачення з каталогу\n- Де пізно повечеряти вдвох?\n- Куди піти після вечері\n- На практиці: що варто знати\n- Часті запитання",
      "## Де повечеряти вдвох у центрі Кишинева?",
      "У центрі найзручніше вечеряти на вулиці Пушкіна. На Pușkin 30 — Fuior Gourmet Wine & Dine: на власному сайті заклад заявляє бронювання столиків, працює з 09:00 до 23:00, а ціни в меню — від 65 до 420 леїв. Забронювати можна за телефоном +373 68 944 944.",
      "На тій самій вулиці, на Pușkin 35, — стейкхаус і винний бар Wine Gogh. У каталозі для нього поки підтверджено лише адресу, тож графік і ціни варто уточнити напряму. Простіший варіант — Torro Burgers на Pușkin 12: тераса, з 10:00 до 22:00, страви від 54 до 179 леїв.",
      "Якщо побачення починається з кави, а не з вечері, — Coffee Molka Specialty на str. 31 August 1989 78/3. На сайті кавʼярні заявлено живу музику й бронювання, напої коштують від 50 до 80 леїв. Графік роботи ми поки не підтвердили.",
      "Для вечора з вином у центрі є Caffè delle Colonne на bd. Ștefan cel Mare 148 — італійська кавʼярня й винний бар. Працює щодня з 08:00 до 22:00, середній рахунок за сайтом закладу — 100–300 леїв. З 17:30 там подають фондю на двох за 429 леїв, а столик бронюється прямо на сайті.",
      "## Порівняння: заклади для побачення з каталогу",
      "Нижче — сім закладів, у яких на власному сайті заявлено бронювання, терасу або живу музику. «Ціни» — це діапазон цін у меню закладу, а не середній чек на двох. Назва веде на картку закладу з усіма підтвердженими даними.",
      "| Заклад | Район і адреса | Графік | Ціни | Що підтверджено |\n|---|---|---|---|---|\n| [Fuior Gourmet](/food/fuior-gourmet-chisinau) | Центр, str. Pușkin 30 | 09:00–23:00 | 65–420 лей | бронювання |\n| [Oliva](/food/oliva-moscova) | Ришканівка, bd. Moscova 5 | 10:00–22:00 | 90–320 лей | бронювання |\n| [Esushi](/food/esushi-dacia) | Ботаніка, bd. Dacia 47/6 | 11:00–23:00 | 75–330 лей | бронювання |\n| [Trattoria Della Nonna](/food/trattoria-della-nonna-dacia) | Ботаніка, bd. Dacia 42/1 | цілодобово | — | бронювання |\n| [Torro Burgers](/food/torro-burgers-puskin) | Центр, str. Pușkin 12 | 10:00–22:00 | 54–179 лей | тераса |\n| [Caffè delle Colonne](/cafes/caffe-delle-colonne) | Центр, bd. Ștefan cel Mare 148 | 08:00–22:00 | 100–300 лей | бронювання |\n| [Coffee Molka](/cafes/coffee-molka-chisinau) | Центр, str. 31 August 1989 78/3 | не підтверджено | напої 50–80 лей | бронювання, жива музика |",
      "## Де пізно повечеряти вдвох?",
      "Після 23:00 із цього списку працює тільки Trattoria Della Nonna на bd. Dacia 42/1 — заклад відчинений цілодобово й приймає бронювання. Fuior Gourmet і Esushi зачиняються о 23:00, Oliva, Torro Burgers і Caffè delle Colonne — о 22:00. Якщо треба просто поїсти пізно, Don Cezar Pizza & Grill на str. Dumitru Rîșcanu 7/1 працює до 03:00.",
      "Кухня не завжди приймає замовлення до самого закриття, тож на пізню вечерю краще домовитися під час бронювання. Якщо вечір затягнувся вже за північ, у центрі є McDonald's на bd. Ștefan cel Mare 134/1: у пʼятницю й суботу зал відкритий до 02:00 — деталі в [статті про McDonald's у Кишиневі](/articles/mcdonalds-chisinau).",
      "## Куди піти після вечері",
      "Після вечері в центрі найближча велика прогулянка — парк Валя Морілор з озером, вхід вільний. Після вечері на bd. Dacia, де Trattoria Della Nonna та Esushi, логічно йти в парк Валя Трандафірілор: він теж на Ботаніці.",
      "Для заходу сонця в каталозі є «Loc Romantic» на Телецентрі — оглядова точка на західному схилі. Кафе там немає, тож плед і термос беріть із собою.",
      "### Якщо хочеться не тільки вечері",
      "Удень можна почати з виставки чи музею. Музей етнографії та природи (str. Mihail Kogălniceanu 82) працює з 10:00 до 18:00, виставковий центр «Constantin Brâncuși» (bd. Ștefan cel Mare 3) — з 09:00 до 18:00; в обох вихідний — понеділок. Арт-простір Art-Labyrinth на str. Alexei Șciusev 103 відкритий з 13:00 до 21:00.",
      "Концерти й вистави на найближчі дні зібрано на сторінці [«Куди піти на побачення»](/date) — вона бере події з актуальної афіші гіда.",
      "### План вечора за чотири кроки",
      "1. Оберіть район: центр (вулиця Пушкіна) або Ботаніка (bd. Dacia).\n2. Забронюйте столик: у Fuior Gourmet, Oliva, Esushi, Trattoria Della Nonna, Caffè delle Colonne і Coffee Molka бронювання заявлене на сайті закладу.\n3. Перевірте час закриття: Oliva, Torro Burgers і Caffè delle Colonne працюють до 22:00, Fuior і Esushi — до 23:00.\n4. Додайте прогулянку: Валя Морілор після центру, Валя Трандафірілор після Ботаніки.",
      "## На практиці: що варто знати",
      "- Позначка «тераса» означає, що тераса в закладу є, а не що вона працює взимку. У грудні це краще уточнити.\n- Ціни в таблиці — діапазон цін у меню. Середнього чека на двох ми не рахуємо: він залежить від того, що ви замовите.\n- Для Wine Gogh і Coffee Molka ми не підтвердили графік — перевірте його перед виходом.\n- Узимку темніє рано, тож прогулянку на захід сонця ставте перед вечерею, а не після.",
      "## Часті запитання",
      "### Чи треба бронювати столик на побачення?",
      "На вечір пʼятниці чи суботи надійніше забронювати. У всіх закладах із таблиці, крім Torro Burgers, бронювання заявлене на їхньому сайті — досить зателефонувати або написати.",
      "### Де в Кишиневі повечеряти вдвох після 23:00?",
      "Trattoria Della Nonna на bd. Dacia 42/1 працює цілодобово, Don Cezar на str. Dumitru Rîșcanu 7/1 — до 03:00. У центрі зал McDonald's на bd. Ștefan cel Mare 134/1 у пʼятницю й суботу відкритий до 02:00.",
      "### Скільки коштує вечеря вдвох?",
      "Залежить від закладу й замовлення. Орієнтир — ціни в меню: у Fuior Gourmet страви від 65 до 420 леїв, в Oliva — від 90 до 320, у Torro Burgers — від 54 до 179.",
      "### Куди піти на побачення безкоштовно?",
      "У парки Валя Морілор і Валя Трандафірілор та на оглядову точку «Loc Romantic» вхід вільний. Більше ідей — у статті [«Що подивитися в Кишиневі безкоштовно»](/articles/free-chisinau).",
      "## Висновок",
      "Для побачення в Кишиневі досить трьох речей: забронювати столик, знати, коли заклад зачиняється, і мати план прогулянки поруч. Картки всіх закладів і парків зі статті — нижче, а готовий план вечора з афішею — на сторінці [«Куди піти на побачення»](/date).",
    ],
    category: 'food',
    mapFromPlaces: true,
    mapAfterParagraph: 11,
    placeSlugs: [
      "fuior-gourmet-chisinau",
      "wine-gogh-puskin",
      "oliva-moscova",
      "esushi-dacia",
      "trattoria-della-nonna-dacia",
      "torro-burgers-puskin",
      "coffee-molka-chisinau",
      "caffe-delle-colonne",
      "don-cezar-riscanu",
      "parcul-valea-morilor-chisinau",
      "valea-trandafirilor-chisinau",
      "loc-romantic-telecentru",
      "muzeul-etnografie-istorie-naturala",
      "centrul-expozitional-brancusi",
      "art-labyrinth-sciusev",
    ],
    image: '/images/articles/ilustratie-cina-doi.jpg',
    publishedAt: '2026-12-22',
    i18n: {
      ru: {
        title: "Ресторан для свидания в Кишинёве: где поужинать вдвоём и куда пойти после",
        seoTitle: "Ресторан для свидания в Кишинёве — 2026",
        excerpt:
          "Где поужинать вдвоём в Кишинёве: заведения с бронированием, графиком и ценами с их сайтов, сравнительная таблица, поздний ужин и прогулка после. Декабрь 2026.",
        keywords: [
          "ресторан для свидания кишинев",
          "где поужинать вдвоем кишинев",
          "романтический ресторан кишинев",
          "куда пойти на свидание в кишиневе",
          "ужин вдвоем кишинев",
          "где поздно поужинать в кишиневе",
        ],
        body: [
          "Для ужина вдвоём в Кишинёве проще всего выбрать заведение, где можно забронировать столик, и рядом — место для прогулки. В центре это улица Пушкина: Fuior Gourmet (str. Pușkin 30) принимает бронирование, работает с 09:00 до 23:00, блюда в меню — от 65 до 420 леев. Для позднего ужина есть Trattoria Della Nonna на Ботанике: она работает круглосуточно.",
          "Обновлено: декабрь 2026 года. Адреса, графики и цены ниже — из карточек нашего каталога, а те сверены с собственными сайтами заведений; координаты — из OpenStreetMap.",
          "- Где поужинать вдвоём в центре Кишинёва?\n- Сравнение: заведения для свидания из каталога\n- Где поздно поужинать вдвоём?\n- Куда пойти после ужина\n- На практике: что стоит знать\n- Частые вопросы",
          "## Где поужинать вдвоём в центре Кишинёва?",
          "В центре удобнее всего ужинать на улице Пушкина. На Pușkin 30 — Fuior Gourmet Wine & Dine: на собственном сайте заведение заявляет бронирование столиков, работает с 09:00 до 23:00, а цены в меню — от 65 до 420 леев. Забронировать можно по телефону +373 68 944 944.",
          "На той же улице, на Pușkin 35, — стейкхаус и винный бар Wine Gogh. В каталоге для него пока подтверждён только адрес, так что график и цены стоит уточнить напрямую. Вариант попроще — Torro Burgers на Pușkin 12: терраса, с 10:00 до 22:00, блюда от 54 до 179 леев.",
          "Если свидание начинается с кофе, а не с ужина, — Coffee Molka Specialty на str. 31 August 1989 78/3. На сайте кофейни заявлены живая музыка и бронирование, напитки стоят от 50 до 80 леев. График работы мы пока не подтвердили.",
          "Для вечера с вином в центре есть Caffè delle Colonne на bd. Ștefan cel Mare 148 — итальянская кофейня и винный бар. Работает ежедневно с 08:00 до 22:00, средний счёт по сайту заведения — 100–300 леев. С 17:30 там подают фондю на двоих за 429 леев, а столик бронируется прямо на сайте.",
          "## Сравнение: заведения для свидания из каталога",
          "Ниже — семь заведений, у которых на собственном сайте заявлены бронирование, терраса или живая музыка. «Цены» — это диапазон цен в меню, а не средний чек на двоих. Название ведёт на карточку заведения со всеми подтверждёнными данными.",
          "| Заведение | Район и адрес | График | Цены | Что подтверждено |\n|---|---|---|---|---|\n| [Fuior Gourmet](/ru/food/fuior-gourmet-chisinau) | Центр, str. Pușkin 30 | 09:00–23:00 | 65–420 леев | бронирование |\n| [Oliva](/ru/food/oliva-moscova) | Рышкановка, bd. Moscova 5 | 10:00–22:00 | 90–320 леев | бронирование |\n| [Esushi](/ru/food/esushi-dacia) | Ботаника, bd. Dacia 47/6 | 11:00–23:00 | 75–330 леев | бронирование |\n| [Trattoria Della Nonna](/ru/food/trattoria-della-nonna-dacia) | Ботаника, bd. Dacia 42/1 | круглосуточно | — | бронирование |\n| [Torro Burgers](/ru/food/torro-burgers-puskin) | Центр, str. Pușkin 12 | 10:00–22:00 | 54–179 леев | терраса |\n| [Caffè delle Colonne](/ru/cafes/caffe-delle-colonne) | Центр, bd. Ștefan cel Mare 148 | 08:00–22:00 | 100–300 леев | бронирование |\n| [Coffee Molka](/ru/cafes/coffee-molka-chisinau) | Центр, str. 31 August 1989 78/3 | не подтверждён | напитки 50–80 леев | бронирование, живая музыка |",
          "## Где поздно поужинать вдвоём?",
          "После 23:00 из этого списка работает только Trattoria Della Nonna на bd. Dacia 42/1 — заведение открыто круглосуточно и принимает бронирование. Fuior Gourmet и Esushi закрываются в 23:00, Oliva, Torro Burgers и Caffè delle Colonne — в 22:00. Если нужно просто поесть поздно, Don Cezar Pizza & Grill на str. Dumitru Rîșcanu 7/1 работает до 03:00.",
          "Кухня не всегда принимает заказы до самого закрытия, так что о позднем ужине лучше договориться при бронировании. Если вечер затянулся за полночь, в центре есть McDonald's на bd. Ștefan cel Mare 134/1: в пятницу и субботу зал открыт до 02:00 — подробности в [статье о McDonald's в Кишинёве](/ru/articles/mcdonalds-chisinau).",
          "## Куда пойти после ужина",
          "После ужина в центре ближайшая большая прогулка — парк Валя Морилор с озером, вход свободный. После ужина на bd. Dacia, где Trattoria Della Nonna и Esushi, логично идти в парк Валя Трандафирилор: он тоже на Ботанике.",
          "Для заката в каталоге есть «Loc Romantic» на Телецентре — смотровая точка на западном склоне. Кафе там нет, так что плед и термос берите с собой.",
          "### Если хочется не только ужина",
          "Днём можно начать с выставки или музея. Музей этнографии и природы (str. Mihail Kogălniceanu 82) работает с 10:00 до 18:00, выставочный центр «Constantin Brâncuși» (bd. Ștefan cel Mare 3) — с 09:00 до 18:00; в обоих выходной — понедельник. Арт-пространство Art-Labyrinth на str. Alexei Șciusev 103 открыто с 13:00 до 21:00.",
          "Концерты и спектакли на ближайшие дни собраны на странице [«Куда пойти на свидание»](/ru/date) — она берёт события из актуальной афиши гида.",
          "### План вечера в четыре шага",
          "1. Выберите район: центр (улица Пушкина) или Ботаника (bd. Dacia).\n2. Забронируйте столик: в Fuior Gourmet, Oliva, Esushi, Trattoria Della Nonna, Caffè delle Colonne и Coffee Molka бронирование заявлено на сайте заведения.\n3. Проверьте время закрытия: Oliva, Torro Burgers и Caffè delle Colonne работают до 22:00, Fuior и Esushi — до 23:00.\n4. Добавьте прогулку: Валя Морилор после центра, Валя Трандафирилор после Ботаники.",
          "## На практике: что стоит знать",
          "- Отметка «терраса» значит, что терраса у заведения есть, а не что она работает зимой. В декабре это лучше уточнить.\n- Цены в таблице — диапазон цен в меню. Средний чек на двоих мы не считаем: он зависит от того, что вы закажете.\n- Для Wine Gogh и Coffee Molka мы не подтвердили график — проверьте его перед выходом.\n- Зимой темнеет рано, так что прогулку на закат ставьте перед ужином, а не после.",
          "## Частые вопросы",
          "### Нужно ли бронировать столик на свидание?",
          "На вечер пятницы или субботы надёжнее забронировать. Во всех заведениях из таблицы, кроме Torro Burgers, бронирование заявлено на их сайте — достаточно позвонить или написать.",
          "### Где в Кишинёве поужинать вдвоём после 23:00?",
          "Trattoria Della Nonna на bd. Dacia 42/1 работает круглосуточно, Don Cezar на str. Dumitru Rîșcanu 7/1 — до 03:00. В центре зал McDonald's на bd. Ștefan cel Mare 134/1 в пятницу и субботу открыт до 02:00.",
          "### Сколько стоит ужин вдвоём?",
          "Зависит от заведения и заказа. Ориентир — цены в меню: в Fuior Gourmet блюда от 65 до 420 леев, в Oliva — от 90 до 320, в Torro Burgers — от 54 до 179.",
          "### Куда пойти на свидание бесплатно?",
          "В парки Валя Морилор и Валя Трандафирилор и на смотровую точку «Loc Romantic» вход свободный. Больше идей — в статье [«Что посмотреть в Кишинёве бесплатно»](/ru/articles/free-chisinau).",
          "## Вывод",
          "Для свидания в Кишинёве достаточно трёх вещей: забронировать столик, знать, когда заведение закрывается, и иметь план прогулки рядом. Карточки всех заведений и парков из статьи — ниже, а готовый план вечера с афишей — на странице [«Куда пойти на свидание»](/ru/date).",
        ],
      },
      ro: {
        title: "Restaurant pentru o întâlnire în Chișinău: unde iei cina în doi și unde mergi după",
        seoTitle: "Restaurant pentru întâlnire în Chișinău — 2026",
        excerpt:
          "Unde iei cina în doi în Chișinău: localuri cu rezervare, program și prețuri de pe site-urile lor, tabel comparativ, cină târzie și plimbare după. Decembrie 2026.",
        keywords: [
          "restaurant pentru întâlnire chișinău",
          "cină în doi chișinău",
          "restaurant romantic chișinău",
          "unde mergi la întâlnire în chișinău",
          "unde mănânci târziu în chișinău",
          "cină romantică chișinău",
        ],
        body: [
          "Pentru o cină în doi în Chișinău, cel mai simplu e să alegi un local unde poți rezerva masa și, aproape, un loc de plimbare. În centru, asta e strada Pușkin: Fuior Gourmet (str. Pușkin 30) primește rezervări, lucrează între 09:00 și 23:00, iar felurile din meniu costă între 65 și 420 de lei. Pentru o cină târzie există Trattoria Della Nonna la Botanica: lucrează non-stop.",
          "Actualizat: decembrie 2026. Adresele, programul și prețurile de mai jos sunt din fișele catalogului nostru, verificate cu site-urile proprii ale localurilor; coordonatele sunt din OpenStreetMap.",
          "- Unde iei cina în doi în centrul Chișinăului?\n- Comparație: localuri pentru întâlnire din catalog\n- Unde iei cina târziu în doi?\n- Unde mergi după cină\n- În practică: ce e bine de știut\n- Întrebări frecvente",
          "## Unde iei cina în doi în centrul Chișinăului?",
          "În centru, cel mai comod e să iei cina pe strada Pușkin. La Pușkin 30 se află Fuior Gourmet Wine & Dine: pe site-ul propriu, localul anunță rezervarea meselor, lucrează între 09:00 și 23:00, iar prețurile din meniu sunt între 65 și 420 de lei. Poți rezerva la telefonul +373 68 944 944.",
          "Pe aceeași stradă, la Pușkin 35, se află steakhouse-ul și barul de vinuri Wine Gogh. În catalog e confirmată deocamdată doar adresa, așa că programul și prețurile e bine să le afli direct. O variantă mai simplă e Torro Burgers, la Pușkin 12: terasă, între 10:00 și 22:00, feluri între 54 și 179 de lei.",
          "Dacă întâlnirea începe cu o cafea, nu cu o cină, mergi la Coffee Molka Specialty, pe str. 31 August 1989 78/3. Pe site-ul cafenelei sunt anunțate muzica live și rezervarea, iar băuturile costă între 50 și 80 de lei. Programul nu l-am confirmat încă.",
          "Pentru o seară cu vin, în centru e Caffè delle Colonne, pe bd. Ștefan cel Mare 148 — cafenea italiană și wine bar. Lucrează zilnic între 08:00 și 22:00, iar nota medie, după site-ul localului, e de 100–300 de lei. De la 17:30 se servește fondue pentru doi la 429 de lei, iar masa se rezervă direct pe site.",
          "## Comparație: localuri pentru întâlnire din catalog",
          "Mai jos sunt șapte localuri care anunță pe site-ul propriu rezervare, terasă sau muzică live. „Prețuri” înseamnă intervalul de prețuri din meniu, nu nota medie pentru doi. Numele duce la fișa localului cu toate datele confirmate.",
          "| Local | Sector și adresă | Program | Prețuri | Ce e confirmat |\n|---|---|---|---|---|\n| [Fuior Gourmet](/ro/food/fuior-gourmet-chisinau) | Centru, str. Pușkin 30 | 09:00–23:00 | 65–420 lei | rezervare |\n| [Oliva](/ro/food/oliva-moscova) | Râșcani, bd. Moscova 5 | 10:00–22:00 | 90–320 lei | rezervare |\n| [Esushi](/ro/food/esushi-dacia) | Botanica, bd. Dacia 47/6 | 11:00–23:00 | 75–330 lei | rezervare |\n| [Trattoria Della Nonna](/ro/food/trattoria-della-nonna-dacia) | Botanica, bd. Dacia 42/1 | non-stop | — | rezervare |\n| [Torro Burgers](/ro/food/torro-burgers-puskin) | Centru, str. Pușkin 12 | 10:00–22:00 | 54–179 lei | terasă |\n| [Caffè delle Colonne](/ro/cafes/caffe-delle-colonne) | Centru, bd. Ștefan cel Mare 148 | 08:00–22:00 | 100–300 lei | rezervare |\n| [Coffee Molka](/ro/cafes/coffee-molka-chisinau) | Centru, str. 31 August 1989 78/3 | neconfirmat | băuturi 50–80 lei | rezervare, muzică live |",
          "## Unde iei cina târziu în doi?",
          "După ora 23:00, din această listă lucrează doar Trattoria Della Nonna, pe bd. Dacia 42/1 — localul e deschis non-stop și primește rezervări. Fuior Gourmet și Esushi se închid la 23:00, iar Oliva, Torro Burgers și Caffè delle Colonne la 22:00. Dacă vrei doar să mănânci târziu, Don Cezar Pizza & Grill de pe str. Dumitru Rîșcanu 7/1 lucrează până la 03:00.",
          "Bucătăria nu primește întotdeauna comenzi până la închidere, așa că despre o cină târzie e mai bine să te înțelegi la rezervare. Dacă seara trece de miezul nopții, în centru e McDonald's pe bd. Ștefan cel Mare 134/1: vinerea și sâmbăta sala e deschisă până la 02:00 — detalii în [articolul despre McDonald's în Chișinău](/ro/articles/mcdonalds-chisinau).",
          "## Unde mergi după cină",
          "După o cină în centru, cea mai apropiată plimbare mare e parcul Valea Morilor, cu lac, intrarea liberă. După o cină pe bd. Dacia, unde sunt Trattoria Della Nonna și Esushi, e firesc să mergi în parcul Valea Trandafirilor: e tot la Botanica.",
          "Pentru apus, în catalog este „Loc Romantic” de la Telecentru — un punct de belvedere pe panta vestică. Cafenele nu sunt acolo, așa că pledul și termosul le iei cu tine.",
          "### Dacă vrei mai mult decât o cină",
          "Ziua poți începe cu o expoziție sau un muzeu. Muzeul de Etnografie și Istorie Naturală (str. Mihail Kogălniceanu 82) lucrează între 10:00 și 18:00, Centrul Expozițional „Constantin Brâncuși” (bd. Ștefan cel Mare 3) între 09:00 și 18:00; la ambele, ziua liberă e lunea. Spațiul de artă Art-Labyrinth de pe str. Alexei Șciusev 103 e deschis între 13:00 și 21:00.",
          "Concertele și spectacolele din zilele următoare sunt adunate pe pagina [„Unde mergi la o întâlnire”](/ro/date) — ea preia evenimentele din afișul actual al ghidului.",
          "### Planul serii în patru pași",
          "1. Alege zona: centrul (strada Pușkin) sau Botanica (bd. Dacia).\n2. Rezervă o masă: la Fuior Gourmet, Oliva, Esushi, Trattoria Della Nonna, Caffè delle Colonne și Coffee Molka rezervarea e anunțată pe site-ul localului.\n3. Verifică ora de închidere: Oliva, Torro Burgers și Caffè delle Colonne lucrează până la 22:00, Fuior și Esushi până la 23:00.\n4. Adaugă o plimbare: Valea Morilor după centru, Valea Trandafirilor după Botanica.",
          "## În practică: ce e bine de știut",
          "- Eticheta „terasă” înseamnă că localul are terasă, nu că ea funcționează iarna. În decembrie e mai bine să întrebi.\n- Prețurile din tabel sunt intervalul de prețuri din meniu. Nota medie pentru doi nu o calculăm: depinde de ce comandați.\n- Pentru Wine Gogh și Coffee Molka nu am confirmat programul — verifică-l înainte să pleci.\n- Iarna se întunecă devreme, așa că plimbarea la apus pune-o înainte de cină, nu după.",
          "## Întrebări frecvente",
          "### Trebuie să rezerv masa pentru o întâlnire?",
          "Pentru seara de vineri sau sâmbătă e mai sigur să rezervi. La toate localurile din tabel, în afară de Torro Burgers, rezervarea e anunțată pe site-ul lor — ajunge să suni sau să scrii.",
          "### Unde iei cina în doi după ora 23:00 în Chișinău?",
          "Trattoria Della Nonna, pe bd. Dacia 42/1, lucrează non-stop, iar Don Cezar de pe str. Dumitru Rîșcanu 7/1 până la 03:00. În centru, sala McDonald's de pe bd. Ștefan cel Mare 134/1 e deschisă vinerea și sâmbăta până la 02:00.",
          "### Cât costă o cină în doi?",
          "Depinde de local și de comandă. Ca reper, prețurile din meniu: la Fuior Gourmet felurile costă între 65 și 420 de lei, la Oliva între 90 și 320, la Torro Burgers între 54 și 179.",
          "### Unde mergi la o întâlnire gratuit?",
          "În parcurile Valea Morilor și Valea Trandafirilor și la punctul de belvedere „Loc Romantic” intrarea e liberă. Mai multe idei — în articolul [„Ce poți vedea gratuit în Chișinău”](/ro/articles/free-chisinau).",
          "## Concluzie",
          "Pentru o întâlnire în Chișinău îți trebuie trei lucruri: o masă rezervată, ora la care se închide localul și un plan de plimbare în apropiere. Fișele tuturor localurilor și parcurilor din articol sunt mai jos, iar planul gata făcut al serii, cu afișul, e pe pagina [„Unde mergi la o întâlnire”](/ro/date).",
        ],
      },
    },
  },
  {
    id: 'article-65',
    slug: 'carmen-tv-kyiv-modern-ballet-chisinau-2027',
    title: 'Балет «CARMEN.TV» у Кишиневі 16 січня 2027: Kyiv Modern-Ballet в Опері',
    seoTitle: '«CARMEN.TV» у Кишиневі',
    excerpt:
      'Дата, час, ціни та що це за вистава: сучасна «Кармен» від Kyiv Modern-Ballet 16 січня.',
    body: [
      'Київський театр сучасного танцю Kyiv Modern-Ballet показує балет «CARMEN.TV» у Кишиневі 16 січня 2027 року о 18:00 у Національному театрі опери та балету «Марія Бієшу» (бульвар Штефан чел Маре ші Сфинт, 152). Квитки продаються на LiveTickets, ціни — від 300 до 900 лей.',
      'Це не класична «Кармен». Лібрето, хореографію й режисуру зробив Радю Поклітару, музика — Жоржа Бізе, а за основу взято новелу Проспера Меріме й оперу Бізе. Головною героїнею стає Мікаела, наречена Хосе: світ любові, ревнощів і самотності глядач бачить її очима.',
      'Екран телевізора в цій постановці — простір її уяви, де реальність переплітається з фантазією, а бажання й переживання оживають у танці. Вистава складається з двох епізодів і розповідає знайому історію мовою сучасного танцю. За описом організаторів, Kyiv Modern-Ballet — один із найважливіших театрів сучасного танцю в Україні з понад двадцятирічною історією.',
      'Показ проходить у межах програми «Віденський вальс»: наступного дня, 17 січня, той самий театр на тій самій сцені показує балет «На прекрасному блакитному Дунаї». Якщо хочеться обох вечорів, дати стоять поруч.',
      'Перед покупкою врахуйте: за умовами сторінки квитки не повертаються, а їхню вартість не відшкодовують. Вікових обмежень і часу відкриття дверей на сторінці не вказано — за потреби уточніть це в організаторів.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/opera-chisinau-fatada.jpg',
        caption: 'Національний театр опери та балету, де йде вистава',
        credit: {
          author: 'Rob from United Kingdom',
          license: 'CC BY 2.0',
          url: 'https://commons.wikimedia.org/wiki/File:Opera_and_Ballet_Palace,_Chisinau,_Moldova_(7992620895).jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'carmen-tv-kyiv-modern-ballet-chisinau-2027',
    keywords: ['CARMEN.TV Кишинів', 'балет Кармен Кишинів 2027', 'Kyiv Modern-Ballet Кишинів', 'квитки на балет Кишинів січень 2027'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Балет «CARMEN.TV» в Кишинёве 16 января 2027: Kyiv Modern-Ballet в Опере',
        seoTitle: '«CARMEN.TV» в Кишинёве',
        excerpt:
          'Дата, время, цены и что это за спектакль: современная «Кармен» от Kyiv Modern-Ballet 16 января.',
        keywords: ['CARMEN.TV Кишинёв', 'балет Кармен Кишинёв 2027', 'Kyiv Modern-Ballet Кишинёв', 'билеты на балет Кишинёв январь 2027'],
        body: [
          'Киевский театр современного танца Kyiv Modern-Ballet показывает балет «CARMEN.TV» в Кишинёве 16 января 2027 года в 18:00 в Национальном театре оперы и балета «Мария Бьешу» (бульвар Штефан чел Маре ши Сфынт, 152). Билеты продаются на LiveTickets, цены — от 300 до 900 леев.',
          'Это не классическая «Кармен». Либретто, хореографию и режиссуру сделал Раду Поклитару, музыка — Жоржа Бизе, а за основу взяты новелла Проспера Мериме и опера Бизе. Главной героиней становится Микаэла, невеста Хосе: мир любви, ревности и одиночества зритель видит её глазами.',
          'Экран телевизора в этой постановке — пространство её воображения, где реальность переплетается с фантазией, а желания и переживания оживают в танце. Спектакль состоит из двух эпизодов и рассказывает знакомую историю языком современного танца. По описанию организаторов, Kyiv Modern-Ballet — один из важнейших театров современного танца в Украине с более чем двадцатилетней историей.',
          'Показ проходит в рамках программы «Венский вальс»: на следующий день, 17 января, тот же театр на той же сцене показывает балет «На прекрасном голубом Дунае». Если хочется обоих вечеров, даты стоят рядом.',
          'Перед покупкой учтите: по условиям страницы билеты не возвращаются, а их стоимость не возмещается. Возрастных ограничений и времени открытия дверей на странице не указано — при необходимости уточните это у организаторов.',
        ],
        gallery: ['Национальный театр оперы и балета, где идёт спектакль'],
      },
      ro: {
        title: 'Baletul „CARMEN.TV” la Chișinău pe 16 ianuarie 2027: Kyiv Modern-Ballet la Operă',
        seoTitle: '„CARMEN.TV” la Chișinău',
        excerpt:
          'Data, ora, prețurile și ce fel de spectacol este: o „Carmen” contemporană de la Kyiv Modern-Ballet, pe 16 ianuarie.',
        keywords: ['CARMEN.TV Chișinău', 'balet Carmen Chișinău 2027', 'Kyiv Modern-Ballet Chișinău', 'bilete balet Chișinău ianuarie 2027'],
        body: [
          'Teatrul ucrainean de dans contemporan Kyiv Modern-Ballet prezintă baletul „CARMEN.TV” la Chișinău pe 16 ianuarie 2027, la ora 18:00, la Teatrul Național de Operă și Balet „Maria Bieșu” (bd. Ștefan cel Mare și Sfînt 152). Biletele se vând pe LiveTickets, cu prețuri între 300 și 900 de lei.',
          'Nu este „Carmen” în varianta clasică. Libretul, coregrafia și regia îi aparțin lui Radu Poklitaru, muzica este a lui Georges Bizet, iar punctul de plecare este nuvela lui Prosper Mérimée și opera lui Bizet. Personajul central devine Micaëla, logodnica lui José: lumea iubirii, a geloziei și a singurătății este văzută prin ochii ei.',
          'Ecranul televizorului din spectacol este spațiul imaginației ei, unde realitatea se împletește cu fantezia, iar dorințele și frământările prind viață prin dans. Spectacolul are două episoade și spune o poveste cunoscută în limbajul dansului contemporan. Potrivit organizatorilor, Kyiv Modern-Ballet este unul dintre cele mai importante teatre de dans contemporan din Ucraina, cu o activitate de peste două decenii.',
          'Reprezentația face parte din programul „Vals vienez”: a doua zi, pe 17 ianuarie, același teatru prezintă pe aceeași scenă baletul „Pe frumoasa Dunăre albastră”. Dacă vrei ambele seri, datele sunt una lângă alta.',
          'Înainte de cumpărare, ține cont că, potrivit paginii, biletele nu se returnează, iar valoarea lor nu se rambursează. Pagina nu indică restricții de vârstă și nici ora la care se deschid ușile — dacă ai nevoie de ele, întreabă organizatorii.',
        ],
        gallery: ['Teatrul Național de Operă și Balet, unde are loc spectacolul'],
      },
    },
  },
  {
    id: 'article-66',
    slug: 'vals-vienez-kyiv-modern-ballet-chisinau-2027',
    title: 'Балет «Віденський вальс» у Кишиневі 17 січня 2027: «На прекрасному блакитному Дунаї»',
    seoTitle: '«Віденський вальс» у Кишиневі',
    excerpt:
      'Дата, час, ціни й сюжет: комедійний балет на музику Штрауса від Kyiv Modern-Ballet 17 січня.',
    body: [
      'Балет «На прекрасному блакитному Дунаї» у програмі «Віденський вальс» показують у Кишиневі 17 січня 2027 року о 18:00 у Національному театрі опери та балету «Марія Бієшу» (бульвар Штефан чел Маре ші Сфинт, 152). Виступає київський театр сучасного танцю Kyiv Modern-Ballet. Квитки продаються на LiveTickets, ціни — від 300 до 900 лей.',
      'Це балет у двох діях на музику Йоганна Штрауса, а лібрето, хореографію й режисуру створив Радю Поклітару. Організатори називають його хореографічною комедією: Відень XIX століття з елегантними балами, маскарадами, вишуканими манерами та пишними святами.',
      'У сюжеті — любовні інтриги, несподівані зустрічі, перевдягання, фліртування та кумедні непорозуміння, а дрібні зради й заплутані стосунки героїв рухають дію вперед. Сучасний танець у виставі поєднується з елегантністю віденського вальсу. Сам хореограф запрошує підготуватися «до максимально несерйозної атмосфери».',
      'Напередодні, 16 січня, у тому самому театрі Kyiv Modern-Ballet показує «CARMEN.TV» — теж у межах програми «Віденський вальс». Якщо плануєте обидва вечори, ціни на квитки на обидві вистави однакові: від 300 до 900 лей.',
      'Перед покупкою врахуйте: за умовами сторінки квитки не повертаються, а їхню вартість не відшкодовують. Вікових обмежень і часу відкриття дверей на сторінці не вказано — за потреби уточніть це в організаторів.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/opera-chisinau-fantani.jpg',
        caption: 'Національний театр опери та балету, де йде вистава',
        credit: {
          author: 'Serhio',
          license: 'Public domain',
          url: 'https://commons.wikimedia.org/wiki/File:OperaAndBaletPalaceChisinau.JPG',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'vals-vienez-kyiv-modern-ballet-chisinau-2027',
    keywords: ['Віденський вальс Кишинів', 'балет Штраус Кишинів 2027', 'На прекрасному блакитному Дунаї балет Кишинів', 'квитки на балет Кишинів 17 січня'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Балет «Венский вальс» в Кишинёве 17 января 2027: «На прекрасном голубом Дунае»',
        seoTitle: '«Венский вальс» в Кишинёве',
        excerpt:
          'Дата, время, цены и сюжет: комедийный балет на музыку Штрауса от Kyiv Modern-Ballet 17 января.',
        keywords: ['Венский вальс Кишинёв', 'балет Штраус Кишинёв 2027', 'На прекрасном голубом Дунае балет Кишинёв', 'билеты на балет Кишинёв 17 января'],
        body: [
          'Балет «На прекрасном голубом Дунае» в программе «Венский вальс» показывают в Кишинёве 17 января 2027 года в 18:00 в Национальном театре оперы и балета «Мария Бьешу» (бульвар Штефан чел Маре ши Сфынт, 152). Выступает киевский театр современного танца Kyiv Modern-Ballet. Билеты продаются на LiveTickets, цены — от 300 до 900 леев.',
          'Это балет в двух актах на музыку Иоганна Штрауса, а либретто, хореографию и режиссуру создал Раду Поклитару. Организаторы называют его хореографической комедией: Вена XIX века с элегантными балами, маскарадами, изысканными манерами и пышными праздниками.',
          'В сюжете — любовные интриги, неожиданные встречи, переодевания, флирт и забавные недоразумения, а мелкие измены и запутанные отношения героев двигают действие вперёд. Современный танец в спектакле соединяется с элегантностью венского вальса. Сам хореограф предлагает подготовиться «к максимально несерьёзной атмосфере».',
          'Накануне, 16 января, в том же театре Kyiv Modern-Ballet показывает «CARMEN.TV» — тоже в рамках программы «Венский вальс». Если планируете оба вечера, цены на билеты на оба спектакля одинаковы: от 300 до 900 леев.',
          'Перед покупкой учтите: по условиям страницы билеты не возвращаются, а их стоимость не возмещается. Возрастных ограничений и времени открытия дверей на странице не указано — при необходимости уточните это у организаторов.',
        ],
        gallery: ['Национальный театр оперы и балета, где идёт спектакль'],
      },
      ro: {
        title: 'Baletul „Vals vienez” la Chișinău pe 17 ianuarie 2027: „Pe frumoasa Dunăre albastră”',
        seoTitle: '„Vals vienez” la Chișinău',
        excerpt:
          'Data, ora, prețurile și subiectul: un balet-comedie pe muzica lui Strauss, de la Kyiv Modern-Ballet, pe 17 ianuarie.',
        keywords: ['Vals vienez Chișinău', 'balet Strauss Chișinău 2027', 'Pe frumoasa Dunăre albastră balet Chișinău', 'bilete balet Chișinău 17 ianuarie'],
        body: [
          'Baletul „Pe frumoasa Dunăre albastră”, din programul „Vals vienez”, se joacă la Chișinău pe 17 ianuarie 2027, la ora 18:00, la Teatrul Național de Operă și Balet „Maria Bieșu” (bd. Ștefan cel Mare și Sfînt 152). Vine teatrul ucrainean de dans contemporan Kyiv Modern-Ballet. Biletele se vând pe LiveTickets, cu prețuri între 300 și 900 de lei.',
          'Este un balet în două acte pe muzica lui Johann Strauss, iar libretul, coregrafia și regia îi aparțin lui Radu Poklitaru. Organizatorii îl numesc o comedie coregrafică: Viena secolului al XIX-lea, cu baluri elegante, mascarade, maniere rafinate și petreceri fastuoase.',
          'În poveste sunt intrigi amoroase, întâlniri neașteptate, deghizări, flirturi și neînțelegeri amuzante, iar micile infidelități și relațiile încurcate ale personajelor împing acțiunea înainte. Dansul contemporan se îmbină în spectacol cu eleganța valsului vienez. Coregraful însuși îndeamnă publicul să se pregătească „pentru o atmosferă cât se poate de neserioasă”.',
          'În ziua precedentă, pe 16 ianuarie, în același teatru Kyiv Modern-Ballet prezintă „CARMEN.TV” — tot în cadrul programului „Vals vienez”. Dacă vrei ambele seri, prețurile biletelor sunt aceleași la ambele spectacole: între 300 și 900 de lei.',
          'Înainte de cumpărare, ține cont că, potrivit paginii, biletele nu se returnează, iar valoarea lor nu se rambursează. Pagina nu indică restricții de vârstă și nici ora la care se deschid ușile — dacă ai nevoie de ele, întreabă organizatorii.',
        ],
        gallery: ['Teatrul Național de Operă și Balet, unde are loc spectacolul'],
      },
    },
  },
  {
    id: 'article-67',
    slug: 'bug-mafia-chisinau-2027',
    title: 'B.U.G. Mafia у Кишиневі 5 лютого 2027: концерт на Chișinău Arena',
    seoTitle: 'B.U.G. Mafia у Кишиневі',
    excerpt:
      'Дата, час, ціни, вікові правила й дорога до арени — усе про концерт B.U.G. Mafia 5 лютого.',
    body: [
      'Румунський хіп-хоп гурт B.U.G. Mafia виступає в Кишиневі 5 лютого 2027 року на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень). Двері відчиняються о 18:00, початок о 20:00. Квитки продаються на LiveTickets, ціни — від 400 до 24 000 лей.',
      'У рекламному описі гурт (Caddillac, Tata Vlad, Uzzi) названо найвідомішим хіп-хоп колективом Румунії, а його канал на YouTube, за цим описом, налічує понад 1,95 млн підписників. Серед хітів останніх років організатори згадують «8 Zile Din 7», «Să Cânte Trompetele», «Pe Coastă» і «Bani, Bani, Bani». Також гурт готує новий альбом «Artă și Precizie» і вже випустив кілька синглів.',
      'Квитки на арені діляться на трибуни та танцпол (GA). Різниця в ціні велика — від 400 до 24 000 лей, тож перед купівлею дивіться на LiveTickets, що входить у кожну категорію. До арени ходять тролейбус 32 та автобуси 2, 37, 47, 48, 52, з центру це приблизно 30–40 хвилин.',
      'Вікові правила на сторінці такі: позначка 15+, а подія може містити слова чи візуальні елементи, неприйнятні для неповнолітніх; особам до 18 років радять приходити з дорослим. Дітям до 3 років вхід заборонено; 3–11 років — лише на трибуни, з дорослим, у якого теж є дійсний квиток, на танцпол не пускають; 12–15 років — з дорослим із квитком, на трибуни або танцпол. Позначка 15+ і ці правила на сторінці трохи розходяться, тому вік дитини краще уточнити в організаторів.',
      'Квиток можна повернути протягом 24 годин після купівлі, а також якщо концерт скасовано чи перенесено; сервісний збір не повертається. Це варто знати до оплати.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/chisinau-arena-concert.jpg',
        caption: 'Зал Chișinău Arena під час заходу',
        credit: {
          author: 'Gikü',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Arena_Chi%C8%99in%C4%83u,_interior_-_dec_2025_-_02.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'bug-mafia-chisinau-2027',
    keywords: ['B.U.G. Mafia Кишинів', 'B.U.G. Mafia концерт Кишинів 2027', 'квитки B.U.G. Mafia Кишинів', 'Chișinău Arena 5 лютого'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'B.U.G. Mafia в Кишинёве 5 февраля 2027: концерт на Chișinău Arena',
        seoTitle: 'B.U.G. Mafia в Кишинёве',
        excerpt:
          'Дата, время, цены, возрастные правила и дорога до арены — всё о концерте B.U.G. Mafia 5 февраля.',
        keywords: ['B.U.G. Mafia Кишинёв', 'B.U.G. Mafia концерт Кишинёв 2027', 'билеты B.U.G. Mafia Кишинёв', 'Chișinău Arena 5 февраля'],
        body: [
          'Румынская хип-хоп группа B.U.G. Mafia выступает в Кишинёве 5 февраля 2027 года на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень). Двери открываются в 18:00, начало в 20:00. Билеты продаются на LiveTickets, цены — от 400 до 24 000 леев.',
          'В рекламном описании группа (Caddillac, Tata Vlad, Uzzi) названа самым известным хип-хоп коллективом Румынии, а её канал на YouTube, по этому описанию, насчитывает более 1,95 млн подписчиков. Среди хитов последних лет организаторы упоминают «8 Zile Din 7», «Să Cânte Trompetele», «Pe Coastă» и «Bani, Bani, Bani». Также группа готовит новый альбом «Artă și Precizie» и уже выпустила несколько синглов.',
          'Билеты на арене делятся на трибуны и танцпол (GA). Разница в цене большая — от 400 до 24 000 леев, поэтому перед покупкой смотрите на LiveTickets, что входит в каждую категорию. До арены ходят троллейбус 32 и автобусы 2, 37, 47, 48, 52, из центра это примерно 30–40 минут.',
          'Возрастные правила на странице такие: отметка 15+, а событие может содержать слова или визуальные элементы, неподходящие для несовершеннолетних; лицам до 18 лет советуют приходить со взрослым. Детям до 3 лет вход запрещён; 3–11 лет — только на трибуны, со взрослым, у которого тоже есть действующий билет, на танцпол не пускают; 12–15 лет — со взрослым с билетом, на трибуны или танцпол. Отметка 15+ и эти правила на странице немного расходятся, поэтому возраст ребёнка лучше уточнить у организаторов.',
          'Билет можно вернуть в течение 24 часов после покупки, а также если концерт отменён или перенесён; сервисный сбор не возвращается. Это стоит знать до оплаты.',
        ],
        gallery: ['Зал Chișinău Arena во время мероприятия'],
      },
      ro: {
        title: 'B.U.G. Mafia la Chișinău pe 5 februarie 2027: concert la Chișinău Arena',
        seoTitle: 'B.U.G. Mafia la Chișinău',
        excerpt:
          'Data, ora, prețurile, regulile de vârstă și drumul până la arenă — tot despre concertul B.U.G. Mafia din 5 februarie.',
        keywords: ['B.U.G. Mafia Chișinău', 'B.U.G. Mafia concert Chișinău 2027', 'bilete B.U.G. Mafia Chișinău', 'Chișinău Arena 5 februarie'],
        body: [
          'Trupa românească de hip-hop B.U.G. Mafia cântă la Chișinău pe 5 februarie 2027, la Chișinău Arena (Calea Orheiului 130, Stăuceni). Ușile se deschid la 18:00, iar concertul începe la 20:00. Biletele se vând pe LiveTickets, cu prețuri între 400 și 24 000 de lei.',
          'În descrierea de prezentare, trupa (Caddillac, Tata Vlad, Uzzi) este numită cea mai cunoscută formație hip-hop din România, iar canalul ei de YouTube are, potrivit descrierii, peste 1,95 milioane de abonați. Printre hiturile ultimilor ani, organizatorii menționează „8 Zile Din 7”, „Să Cânte Trompetele”, „Pe Coastă” și „Bani, Bani, Bani”. Trupa pregătește și un nou album, „Artă și Precizie”, și a lansat deja câteva single-uri.',
          'Biletele la arenă se împart între tribune și zona GA. Diferența de preț este mare — de la 400 la 24 000 de lei — așa că, înainte de cumpărare, vezi pe LiveTickets ce include fiecare categorie. Până la arenă circulă troleibuzul 32 și autobuzele 2, 37, 47, 48, 52, iar din centru durează circa 30–40 de minute.',
          'Regulile de vârstă de pe pagină sunt următoarele: vârsta indicată este 15+, iar evenimentul poate include elemente verbale sau vizuale nepotrivite pentru minori; persoanelor sub 18 ani li se recomandă să vină însoțite de un adult. Copiii sub 3 ani nu au acces; cei de 3–11 ani intră doar în tribune, cu un adult care are la rândul lui bilet valabil, nu și în zona GA; cei de 12–15 ani intră cu un adult cu bilet, fie în tribune, fie în zona GA. Mențiunea 15+ și aceste reguli se contrazic puțin pe pagină, așa că vârsta copilului merită confirmată cu organizatorii.',
          'Biletul poate fi returnat în 24 de ore de la cumpărare, precum și dacă evenimentul este anulat sau reprogramat; taxa de serviciu nu se rambursează. Merită să știi asta înainte de plată.',
        ],
        gallery: ['Sala Chișinău Arena în timpul unui eveniment'],
      },
    },
  },
  {
    id: 'article-68',
    slug: 'four-italian-tenors-chisinau-2027',
    title: 'The Four Italian Tenors у Кишиневі 5 лютого 2027: концерт із симфонічним оркестром',
    seoTitle: 'The Four Italian Tenors у Кишиневі',
    excerpt:
      'Дата, час, ціни, склад квартету й програма: італійські тенори вперше в Кишиневі 5 лютого.',
    body: [
      'Італійський вокальний квартет The Four Italian Tenors уперше виступає в Кишиневі 5 лютого 2027 року о 19:00 у Національному палаці «Ніколає Сулак» (вул. Пушкіна, 21). Концерт відбудеться у супроводі симфонічного оркестру. Квитки продаються на LiveTickets, ціни — від 400 до 900 лей.',
      'У квартеті співають чотири тенори: Уго Тарквіні (Ugo Tarquini), Джанні Леччезе (Gianni Leccese), Алессандро Фантоні (Alessandro Fantoni) й Анджело Форте (Angelo Forte). За описом організаторів, їхні голоси звучали в Європі, США та Азії, а за роки роботи квартет дав понад 140 концертів по всьому світу.',
      'Програма, за анонсом, складається з чотирьох блоків: шедеври італійської опери, відомі неаполітанські пісні, всесвітньо відомі хіти та улюблені мелодії в симфонічних аранжуваннях. Конкретного переліку творів організатори не публікують, тож кожну позицію вечора заздалегідь назвати не можна.',
      'Ціновий діапазон тут помірний: від 400 до 900 лей, що для концерту з симфонічним оркестром на великій сцені порівняно доступно. Усі ціни — зі сторінки LiveTickets; наявність місць у кожному секторі перевіряйте там само.',
      'Перед покупкою врахуйте: за умовами сторінки квитки не повертаються, а їхню вартість не відшкодовують. Вікових обмежень і часу відкриття дверей на сторінці не вказано — за потреби уточніть це в організаторів.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/palatul-national-chisinau.jpg',
        caption: 'Національний палац ім. Ніколае Сулака, де проходить захід',
        credit: {
          author: 'Tomasz Bladyniec',
          license: 'CC BY 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:Palatul_Na%C8%9Bional,_Chi%C8%99in%C4%83u.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'four-italian-tenors-chisinau-2027',
    keywords: ['The Four Italian Tenors Кишинів', 'італійські тенори Кишинів 2027', 'концерт Національний палац Кишинів лютий 2027', 'квитки Four Italian Tenors'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'The Four Italian Tenors в Кишинёве 5 февраля 2027: концерт с симфоническим оркестром',
        seoTitle: 'The Four Italian Tenors в Кишинёве',
        excerpt:
          'Дата, время, цены, состав квартета и программа: итальянские тенора впервые в Кишинёве 5 февраля.',
        keywords: ['The Four Italian Tenors Кишинёв', 'итальянские тенора Кишинёв 2027', 'концерт Национальный дворец Кишинёв февраль 2027', 'билеты Four Italian Tenors'],
        body: [
          'Итальянский вокальный квартет The Four Italian Tenors впервые выступает в Кишинёве 5 февраля 2027 года в 19:00 в Национальном дворце «Николае Сулак» (ул. Пушкина, 21). Концерт пройдёт в сопровождении симфонического оркестра. Билеты продаются на LiveTickets, цены — от 400 до 900 леев.',
          'В квартете поют четыре тенора: Уго Тарквини (Ugo Tarquini), Джанни Леччезе (Gianni Leccese), Алессандро Фантони (Alessandro Fantoni) и Анджело Форте (Angelo Forte). По описанию организаторов, их голоса звучали в Европе, США и Азии, а за годы работы квартет дал более 140 концертов по всему миру.',
          'Программа, по анонсу, состоит из четырёх блоков: шедевры итальянской оперы, известные неаполитанские песни, всемирно известные хиты и любимые мелодии в симфонических аранжировках. Конкретный перечень произведений организаторы не публикуют, так что заранее назвать каждую позицию вечера нельзя.',
          'Ценовой диапазон здесь умеренный: от 400 до 900 леев, что для концерта с симфоническим оркестром на большой сцене сравнительно доступно. Все цены — со страницы LiveTickets; наличие мест в каждом секторе проверяйте там же.',
          'Перед покупкой учтите: по условиям страницы билеты не возвращаются, а их стоимость не возмещается. Возрастных ограничений и времени открытия дверей на странице не указано — при необходимости уточните это у организаторов.',
        ],
        gallery: ['Национальный дворец им. Николае Сулака, где проходит мероприятие'],
      },
      ro: {
        title: 'The Four Italian Tenors la Chișinău pe 5 februarie 2027: concert cu orchestră simfonică',
        seoTitle: 'The Four Italian Tenors la Chișinău',
        excerpt:
          'Data, ora, prețurile, componența cvartetului și programul: tenorii italieni, prima dată la Chișinău, pe 5 februarie.',
        keywords: ['The Four Italian Tenors Chișinău', 'tenori italieni Chișinău 2027', 'concert Palatul Național Chișinău februarie 2027', 'bilete Four Italian Tenors'],
        body: [
          'Cvartetul vocal italian The Four Italian Tenors cântă pentru prima dată la Chișinău pe 5 februarie 2027, la ora 19:00, la Palatul Național „Nicolae Sulac” (str. Pușkin 21). Concertul va avea loc cu acompaniament de orchestră simfonică. Biletele se vând pe LiveTickets, cu prețuri între 400 și 900 de lei.',
          'În cvartet cântă patru tenori: Ugo Tarquini, Gianni Leccese, Alessandro Fantoni și Angelo Forte. Potrivit organizatorilor, vocile lor au fost auzite în Europa, în SUA și în Asia, iar de-a lungul carierei cvartetul a susținut peste 140 de concerte în lume.',
          'Programul, conform anunțului, are patru componente: capodopere ale operei italiene, cântece napolitane celebre, hituri cunoscute în toată lumea și melodii îndrăgite în aranjamente simfonice. Organizatorii nu publică o listă exactă a pieselor, așa că nu se poate anunța dinainte fiecare punct al serii.',
          'Intervalul de prețuri este moderat: de la 400 la 900 de lei, ceea ce, pentru un concert cu orchestră simfonică pe o scenă mare, este relativ accesibil. Toate prețurile sunt de pe pagina LiveTickets; tot acolo poți verifica locurile disponibile în fiecare sector.',
          'Înainte de cumpărare, ține cont că, potrivit paginii, biletele nu se returnează, iar valoarea lor nu se rambursează. Pagina nu indică restricții de vârstă și nici ora la care se deschid ușile — dacă ai nevoie de ele, întreabă organizatorii.',
        ],
        gallery: ['Palatul Național „Nicolae Sulac”, unde are loc evenimentul'],
      },
    },
  },
  {
    id: 'article-69',
    slug: 'janaga-chisinau-2027',
    title: 'JANAGA у Кишиневі 6 лютого 2027: перший сольний концерт на Chișinău Arena',
    seoTitle: 'JANAGA у Кишиневі',
    excerpt:
      'Дата, час, ціни, вікові правила й дорога до арени — усе про сольний концерт JANAGA 6 лютого.',
    body: [
      'JANAGA виступає в Кишиневі 6 лютого 2027 року на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) із першим сольним концертом у місті. Двері відчиняються о 17:00, початок о 19:00. Квитки продаються на LiveTickets, ціни — від 600 до 18 000 лей.',
      'Концерт організовує PRIME FEST. За описом організаторів, це близько 90 хвилин наживо: найпопулярніші треки JANAGA у виставі, створеній спеціально для цього вечора. Про гостей чи розігрів у анонсі не йдеться, тож їх не вигадуємо.',
      'Вікові правила на сторінці чіткі. Дітям до 7 років (включно) вхід заборонено. Діти 8–14 років потребують квитка на трибуни й дорослого, який теж має квиток на трибуни. З 15 років можна купувати квиток у будь-яку зону, супровід дорослого не потрібен.',
      'Дорога: до Chișinău Arena ходять тролейбус 32 і автобуси 2, 37, 47, 48, 52, з центру це приблизно 30–40 хвилин. Двері відчиняються за дві години до початку, тож на вхід краще не поспішати в останню хвилину: потрібен дійсний електронний чи друкований квиток.',
      'Умови квитків такі: кожен дозволяє один вхід — після сканування повторно використати його не можна. Куплені квитки не повертаються й не відшкодовуються, окрім скасування концерту чи інших випадків, які передбачає законодавство. Організатор залишає за собою право на розумні зміни у програмі та часі.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/chisinau-arena-sala.jpg',
        caption: 'Зал Chișinău Arena під час заходу',
        credit: {
          author: 'Gikü',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Arena_Chi%C8%99in%C4%83u,_interior_-_dec_2025_-_01.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'janaga-chisinau-2027',
    keywords: ['JANAGA Кишинів', 'JANAGA концерт Кишинів 2027', 'квитки JANAGA Кишинів', 'PRIME FEST Chișinău Arena 6 лютого'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'JANAGA в Кишинёве 6 февраля 2027: первый сольный концерт на Chișinău Arena',
        seoTitle: 'JANAGA в Кишинёве',
        excerpt:
          'Дата, время, цены, возрастные правила и дорога до арены — всё о сольном концерте JANAGA 6 февраля.',
        keywords: ['JANAGA Кишинёв', 'JANAGA концерт Кишинёв 2027', 'билеты JANAGA Кишинёв', 'PRIME FEST Chișinău Arena 6 февраля'],
        body: [
          'JANAGA выступает в Кишинёве 6 февраля 2027 года на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) с первым сольным концертом в городе. Двери открываются в 17:00, начало в 19:00. Билеты продаются на LiveTickets, цены — от 600 до 18 000 леев.',
          'Концерт организует PRIME FEST. По описанию организаторов, это около 90 минут вживую: самые популярные треки JANAGA в постановке, созданной специально для этого вечера. О гостях или разогреве в анонсе не говорится, так что мы их не придумываем.',
          'Возрастные правила на странице чёткие. Детям до 7 лет (включительно) вход запрещён. Дети 8–14 лет нуждаются в билете на трибуны и во взрослом, у которого тоже есть билет на трибуны. С 15 лет можно покупать билет в любую зону, сопровождение взрослого не требуется.',
          'Дорога: до Chișinău Arena ходят троллейбус 32 и автобусы 2, 37, 47, 48, 52, из центра это примерно 30–40 минут. Двери открываются за два часа до начала, так что на вход лучше не спешить в последнюю минуту: нужен действующий электронный или печатный билет.',
          'Условия билетов такие: каждый даёт один вход — после сканирования повторно использовать его нельзя. Купленные билеты не возвращаются и не возмещаются, кроме случаев отмены концерта или иных случаев, предусмотренных законодательством. Организатор оставляет за собой право на разумные изменения в программе и времени.',
        ],
        gallery: ['Зал Chișinău Arena во время мероприятия'],
      },
      ro: {
        title: 'JANAGA la Chișinău pe 6 februarie 2027: primul concert solo la Chișinău Arena',
        seoTitle: 'JANAGA la Chișinău',
        excerpt:
          'Data, ora, prețurile, regulile de vârstă și drumul până la arenă — tot despre concertul solo JANAGA din 6 februarie.',
        keywords: ['JANAGA Chișinău', 'JANAGA concert Chișinău 2027', 'bilete JANAGA Chișinău', 'PRIME FEST Chișinău Arena 6 februarie'],
        body: [
          'JANAGA cântă la Chișinău pe 6 februarie 2027, la Chișinău Arena (Calea Orheiului 130, Stăuceni), cu primul său concert solo în oraș. Ușile se deschid la 17:00, iar concertul începe la 19:00. Biletele se vând pe LiveTickets, cu prețuri între 600 și 18 000 de lei.',
          'Concertul este organizat de PRIME FEST. Potrivit organizatorilor, vor fi circa 90 de minute live: cele mai populare piese ale lui JANAGA, într-o producție creată special pentru această seară. Anunțul nu menționează invitați sau deschidere, așa că nu inventăm niciunul.',
          'Regulile de vârstă de pe pagină sunt clare. Copiii de până la 7 ani (inclusiv) nu au acces. Cei de 8–14 ani au nevoie de bilet la tribune și de un adult care are, la rândul lui, bilet la tribune. De la 15 ani se poate cumpăra bilet în orice zonă, fără însoțitor adult.',
          'Drumul: până la Chișinău Arena circulă troleibuzul 32 și autobuzele 2, 37, 47, 48, 52, iar din centru durează circa 30–40 de minute. Ușile se deschid cu două ore înainte de început, deci nu are rost să te grăbești în ultimul moment la intrare; este nevoie de un bilet valabil, electronic sau tipărit.',
          'Condițiile biletelor: fiecare permite o singură intrare — după scanare, nu mai poate fi folosit. Biletele cumpărate nu se returnează și nu se rambursează, cu excepția anulării concertului sau a altor cazuri prevăzute de lege. Organizatorul își rezervă dreptul la modificări rezonabile ale programului și orei.',
        ],
        gallery: ['Sala Chișinău Arena în timpul unui eveniment'],
      },
    },
  },
  {
    id: 'article-70',
    slug: 'ne-prosto-einaudi-chisinau-2027',
    title: 'Ne Prosto Orchestra у Кишиневі 6 лютого: вечір музики Людовіко Einaudi',
    seoTitle: 'Ne Prosto Orchestra у Кишиневі',
    excerpt:
      'Дата, час, ціни на квитки й програма камерного концерту в Національному палаці 6 лютого 2027 року.',
    body: [
      'Ne Prosto Orchestra виступає в Кишиневі 6 лютого 2027 року о 18:00 у Національному палаці «Ніколає Сулак» (вул. Пушкіна, 21). Це камерний вечір «Ludovico Einaudi»: його грають провідні музиканти оркестру. Квитки продаються на LiveTickets, ціни — від 350 до 1 100 лей.',
      'Концерт присвячений творам сучасних композиторів. За словами організаторів, прозвучать одні з найулюбленіших п\'єс Yiruma, Max Richter, Yann Tiersen і, звісно, Ludovico Einaudi. Це живий інструментальний вечір без вокалу — його варто обирати, якщо хочеться спокійної музики для вечора поруч із близькими.',
      'Програму ще можуть доповнити: на сторінці квитків прямо сказано, що вона буде розширена, тому остаточний список творів краще перевірити ближче до дати. Виконують її музиканти Ne Prosto Soloists — провідні солісти оркестру в камерному складі.',
      'Практична частина. Місць у залі обмежена кількість, тож із квитками краще не зволікати. Правило повернення суворе: придбані квитки не повертаються, а їхня вартість не відшкодовується — це прямо вказано на LiveTickets. Вікових обмежень на сторінці події не вказано, тож для відвідування з дітьми перепитайте організаторів.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/palatul-national-chisinau.jpg',
        caption: 'Національний палац ім. Ніколае Сулака, де проходить захід',
        credit: {
          author: 'Tomasz Bladyniec',
          license: 'CC BY 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:Palatul_Na%C8%9Bional,_Chi%C8%99in%C4%83u.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'ne-prosto-einaudi-chisinau-2027',
    keywords: ['Ne Prosto Orchestra Кишинів', 'концерт Ludovico Einaudi Кишинів', 'концерти Кишинів лютий 2027', 'Національний палац Кишинів 6 лютого'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Ne Prosto Orchestra в Кишинёве 6 февраля: вечер музыки Людовико Эйнауди',
        seoTitle: 'Ne Prosto Orchestra в Кишинёве',
        excerpt:
          'Дата, время, цены на билеты и программа камерного концерта в Национальном дворце 6 февраля 2027 года.',
        keywords: ['Ne Prosto Orchestra Кишинёв', 'концерт Ludovico Einaudi Кишинёв', 'концерты Кишинёв февраль 2027', 'Национальный дворец Кишинёв 6 февраля'],
        body: [
          'Ne Prosto Orchestra выступает в Кишинёве 6 февраля 2027 года в 18:00 в Национальном дворце «Николае Сулак» (ул. Пушкина, 21). Это камерный вечер «Ludovico Einaudi»: его играют ведущие музыканты оркестра. Билеты продаются на LiveTickets, цены — от 350 до 1 100 леев.',
          'Концерт посвящён произведениям современных композиторов. По словам организаторов, прозвучат одни из самых любимых пьес Yiruma, Max Richter, Yann Tiersen и, конечно, Ludovico Einaudi. Это живой инструментальный вечер без вокала — его стоит выбирать, если хочется спокойной музыки для вечера рядом с близкими.',
          'Программу ещё могут дополнить: на странице билетов прямо сказано, что она будет расширена, поэтому окончательный список произведений лучше уточнить ближе к дате. Исполняют её музыканты Ne Prosto Soloists — ведущие солисты оркестра в камерном составе.',
          'Практическая часть. Мест в зале ограниченное количество, так что с билетами лучше не тянуть. Правило возврата строгое: купленные билеты не возвращаются, а их стоимость не возмещается — это прямо указано на LiveTickets. Возрастных ограничений на странице события нет, поэтому для визита с детьми уточните у организаторов.',
        ],
        gallery: ['Национальный дворец им. Николае Сулака, где проходит мероприятие'],
      },
      ro: {
        title: 'Ne Prosto Orchestra la Chișinău pe 6 februarie: seară Ludovico Einaudi',
        seoTitle: 'Ne Prosto Orchestra la Chișinău',
        excerpt:
          'Data, ora, prețurile biletelor și programul concertului de cameră de la Palatul Național din 6 februarie 2027.',
        keywords: ['Ne Prosto Orchestra Chișinău', 'concert Ludovico Einaudi Chișinău', 'concerte Chișinău februarie 2027', 'Palatul Național Chișinău 6 februarie'],
        body: [
          'Ne Prosto Orchestra cântă la Chișinău pe 6 februarie 2027, la ora 18:00, la Palatul Național „Nicolae Sulac” (Strada Pușkin 21). Este o seară de cameră „Ludovico Einaudi”, interpretată de muzicienii de frunte ai orchestrei. Biletele se vând pe LiveTickets, cu prețuri de la 350 la 1 100 de lei.',
          'Concertul este dedicat operelor unor compozitori contemporani. Potrivit organizatorilor, vor fi cântate unele dintre cele mai îndrăgite lucrări de Yiruma, Max Richter, Yann Tiersen și, desigur, Ludovico Einaudi. Este o seară instrumentală live, fără voce — o alegere bună dacă vrei muzică liniștită, în compania celor dragi.',
          'Programul mai poate fi completat: pe pagina de bilete se spune clar că va fi extins, așa că lista finală a pieselor merită verificată mai aproape de dată. Concertul este susținut de muzicienii Ne Prosto Soloists — solișții de frunte ai orchestrei, într-o formulă de cameră.',
          'Partea practică. Numărul de locuri în sală este limitat, așa că nu amâna cumpărarea biletelor. Regula de returnare este strictă: biletele cumpărate nu se returnează, iar valoarea lor nu se rambursează — așa este indicat pe LiveTickets. Pagina evenimentului nu menționează restricții de vârstă, deci, dacă mergi cu copii, întreabă organizatorii.',
        ],
        gallery: ['Palatul Național „Nicolae Sulac”, unde are loc evenimentul'],
      },
    },
  },
  {
    id: 'article-71',
    slug: 'grechka-chisinau-2027',
    title: 'Гречка в Кишиневі 14 лютого: концерт у Club Skal',
    seoTitle: 'Гречка в Кишиневі',
    excerpt:
      'Дата, час, ціни на квитки й що означає квиток Meet & Greet — усе про концерт 14 лютого 2027 року.',
    body: [
      'Гречка виступає в Кишиневі 14 лютого 2027 року в Club Skal (вул. 31 Серпня 1989, 117). Двері відчиняються о 18:00, початок о 19:00. Квитки продаються на LiveTickets, вхідні коштують від 300 до 350 лей.',
      'Як її описують організатори, Гречка — одна з найвпізнаваніших і найщиріших виконавиць сучасної інді-сцени, пісні якої для тисяч слухачів стали саундтреком дорослішання. У її музиці поєднуються ніжна манера співу й відверті тексти про кохання, родину, страх, внутрішній бунт і пошук себе. Репертуар охоплює шлях від ранніх «Звёзды только ночью» до альбому «Русская тоска».',
      'Важливе уточнення щодо квитків. Квиток Meet & Greet не є вхідним: він дає доступ лише до зустрічі з артисткою і купується додатково до звичайного квитка на концерт. Без вхідного квитка потрапити на подію не вийде.',
      'Практична частина. Діти до 5 років включно можуть бути на концерті безкоштовно. Діти від 6 до 14 років допускаються лише в супроводі дорослого, і квиток потрібен і дитині, і дорослому. З 15 років можна приходити самостійно, маючи вхідний квиток. Повернення коштів можливе протягом 24 годин після купівлі, а також у разі скасування або перенесення події; сервісний збір не повертається.',
    ],
    category: 'activities',
    placeSlugs: [],
    eventSlug: 'grechka-chisinau-2027',
    keywords: ['Гречка концерт Кишинів', 'Grechka Chișinău 2027', 'концерти Кишинів 14 лютого', 'Club Skal Кишинів концерт'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Гречка в Кишинёве 14 февраля: концерт в Club Skal',
        seoTitle: 'Гречка в Кишинёве',
        excerpt:
          'Дата, время, цены на билеты и что значит билет Meet & Greet — всё о концерте 14 февраля 2027 года.',
        keywords: ['Гречка концерт Кишинёв', 'Grechka Chișinău 2027', 'концерты Кишинёв 14 февраля', 'Club Skal Кишинёв концерт'],
        body: [
          'Гречка выступает в Кишинёве 14 февраля 2027 года в Club Skal (ул. 31 Августа 1989, 117). Двери открываются в 18:00, начало в 19:00. Билеты продаются на LiveTickets, входные стоят от 300 до 350 леев.',
          'Как её описывают организаторы, Гречка — одна из самых узнаваемых и искренних исполнительниц современной инди-сцены, песни которой для тысяч слушателей стали саундтреком взросления. В её музыке сочетаются нежная манера пения и честные тексты о любви, семье, страхе, внутреннем бунте и поиске себя. Репертуар охватывает путь от ранних «Звёзды только ночью» до альбома «Русская тоска».',
          'Важное уточнение про билеты. Билет Meet & Greet не является входным: он даёт доступ только к встрече с артисткой и покупается дополнительно к обычному билету на концерт. Без входного билета на событие не попасть.',
          'Практическая часть. Дети до 5 лет включительно могут посещать концерт бесплатно. Дети от 6 до 14 лет допускаются только в сопровождении взрослого, и билет нужен и ребёнку, и взрослому. С 15 лет можно приходить самостоятельно, имея входной билет. Возврат денег возможен в течение 24 часов после покупки, а также в случае отмены или переноса события; сервисный сбор не возвращается.',
        ],
      },
      ro: {
        title: 'Grechka la Chișinău pe 14 februarie: concert la Club Skal',
        seoTitle: 'Grechka la Chișinău',
        excerpt:
          'Data, ora, prețurile biletelor și ce înseamnă biletul Meet & Greet — tot despre concertul din 14 februarie 2027.',
        keywords: ['Grechka concert Chișinău', 'Grechka Chișinău 2027', 'concerte Chișinău 14 februarie', 'Club Skal Chișinău concert'],
        body: [
          'Grechka cântă la Chișinău pe 14 februarie 2027, la Club Skal (Strada 31 August 1989 nr. 117). Ușile se deschid la 18:00, iar concertul începe la 19:00. Biletele se vând pe LiveTickets, iar cele de intrare costă între 300 și 350 de lei.',
          'Așa cum este descrisă de organizatori, Grechka este una dintre cele mai recunoscute și mai sincere artiste de pe scena indie contemporană, ale cărei cântece au devenit coloana sonoră a maturizării pentru mii de ascultători. Muzica ei îmbină o voce delicată cu texte sincere despre iubire, familie, frică, revoltă interioară și căutarea de sine. Repertoriul acoperă drumul de la piesele timpurii, precum „Звёзды только ночью”, până la albumul „Русская тоска”.',
          'O precizare importantă despre bilete. Biletul Meet & Greet nu este bilet de intrare: oferă acces doar la întâlnirea cu artista și se cumpără în plus față de biletul obișnuit la concert. Fără bilet de intrare nu poți ajunge la eveniment.',
          'Partea practică. Copiii până la 5 ani inclusiv pot intra gratuit. Copiii între 6 și 14 ani sunt admiși doar însoțiți de un adult, iar atât copilul, cât și adultul au nevoie de bilet. De la 15 ani se poate veni singur, cu bilet de intrare. Banii pentru bilet pot fi returnați în 24 de ore de la cumpărare, precum și în cazul anulării sau reprogramării evenimentului; taxa de serviciu nu se returnează.',
        ],
      },
    },
  },
  {
    id: 'article-72',
    slug: 'electric-spring-chisinau-2027',
    title: 'Electric Spring 2027 у Кишиневі 6 березня: програма трьох сцен і квитки',
    seoTitle: 'Electric Spring 2027 у Кишиневі',
    excerpt:
      'Дата, час, три сцени, виконавці й ціни на квитки — усе про фестиваль електронної музики 6 березня.',
    body: [
      'Electric Spring 2027 відбудеться в Кишиневі 6 березня 2027 року о 20:00 на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень). Квитки продаються на LiveTickets, ціни — від 600 до 1 600 лей. Організатори називають подію найбільшою в Молдові з електронної музики; організують її Bisconcert і NRG Moldova.',
      'Фестиваль проходить на трьох сценах. На Main Stage — euphoric techno і melodic house: виступають Kasia (за словами організаторів, вона виходить на сцену з Anyma в турі ÆDEN), молдовський артист Andrew Rayel, українська виконавиця Odyssay, яка поєднує аналогові синтезатори, живий вокал і оркестрові аранжування, та молдовське тріо The Utopia Crew.',
      'На Underground Stage (VRAJA.EXE) грають drum & bass і jungle — тут виступає Black Makler. Третій простір, Healing Room, — це live modular electronic і вінілова атмосфера, створена разом із AUDITORIA23, спільнотою молодих артистів.',
      'Практична частина. Генеральні партнери фестивалю — maib і Visa, медіапартнери — Business Pages і Radio Zum. Вікових обмежень і часу відчинення дверей на сторінці події не вказано, тож перед покупкою перевірте їх в організаторів. Правило повернення суворе: придбані квитки не повертаються, а їхня вартість не відшкодовується. До Chișinău Arena ходять тролейбус 32 і автобуси 2, 37, 47, 48, 52, з центру це приблизно 30–40 хвилин.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/chisinau-arena-seara.jpg',
        caption: 'Chișinău Arena — будівля, де проходить захід',
        credit: {
          author: 'Gikü',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Arena_Chi%C8%99in%C4%83u_-_oct_2025.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'electric-spring-chisinau-2027',
    keywords: ['Electric Spring 2027 Кишинів', 'фестиваль електронної музики Кишинів', 'Andrew Rayel Кишинів 2027', 'Chișinău Arena 6 березня'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Electric Spring 2027 в Кишинёве 6 марта: программа трёх сцен и билеты',
        seoTitle: 'Electric Spring 2027 в Кишинёве',
        excerpt:
          'Дата, время, три сцены, исполнители и цены на билеты — всё о фестивале электронной музыки 6 марта.',
        keywords: ['Electric Spring 2027 Кишинёв', 'фестиваль электронной музыки Кишинёв', 'Andrew Rayel Кишинёв 2027', 'Chișinău Arena 6 марта'],
        body: [
          'Electric Spring 2027 пройдёт в Кишинёве 6 марта 2027 года в 20:00 на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень). Билеты продаются на LiveTickets, цены — от 600 до 1 600 леев. Организаторы называют событие крупнейшим в Молдове по электронной музыке; проводят его Bisconcert и NRG Moldova.',
          'Фестиваль проходит на трёх сценах. На Main Stage — euphoric techno и melodic house: выступают Kasia (по словам организаторов, она выходит на сцену с Anyma в туре ÆDEN), молдавский артист Andrew Rayel, украинская исполнительница Odyssay, которая сочетает аналоговые синтезаторы, живой вокал и оркестровые аранжировки, и молдавское трио The Utopia Crew.',
          'На Underground Stage (VRAJA.EXE) играют drum & bass и jungle — здесь выступает Black Makler. Третье пространство, Healing Room, — это live modular electronic и виниловая атмосфера, созданная вместе с AUDITORIA23, сообществом молодых артистов.',
          'Практическая часть. Генеральные партнёры фестиваля — maib и Visa, медиапартнёры — Business Pages и Radio Zum. Возрастных ограничений и времени открытия дверей на странице события нет, поэтому перед покупкой уточните их у организаторов. Правило возврата строгое: купленные билеты не возвращаются, а их стоимость не возмещается. До Chișinău Arena ходят троллейбус 32 и автобусы 2, 37, 47, 48, 52, из центра это примерно 30–40 минут.',
        ],
        gallery: ['Chișinău Arena — здание, где проходит мероприятие'],
      },
      ro: {
        title: 'Electric Spring 2027 la Chișinău pe 6 martie: programul celor trei scene și biletele',
        seoTitle: 'Electric Spring 2027 la Chișinău',
        excerpt:
          'Data, ora, cele trei scene, artiștii și prețurile biletelor — tot despre festivalul de muzică electronică din 6 martie.',
        keywords: ['Electric Spring 2027 Chișinău', 'festival muzică electronică Chișinău', 'Andrew Rayel Chișinău 2027', 'Chișinău Arena 6 martie'],
        body: [
          'Electric Spring 2027 are loc la Chișinău pe 6 martie 2027, la ora 20:00, la Chișinău Arena (Calea Orheiului 130, Stăuceni). Biletele se vând pe LiveTickets, cu prețuri de la 600 la 1 600 de lei. Organizatorii îl numesc cel mai mare eveniment de muzică electronică din Moldova; este organizat de Bisconcert și NRG Moldova.',
          'Festivalul se desfășoară pe trei scene. Pe Main Stage — euphoric techno și melodic house — cântă Kasia (care, potrivit organizatorilor, urcă pe scenă alături de Anyma în turneul ÆDEN), artistul moldovean Andrew Rayel, artista ucraineană Odyssay, care îmbină sintetizatoare analogice, voce live și aranjamente orchestrale, și trioul moldovean The Utopia Crew.',
          'Pe Underground Stage (VRAJA.EXE) se cântă drum & bass și jungle — aici apare Black Makler. Al treilea spațiu, Healing Room, este dedicat muzicii electronice modulare live și atmosferei de vinil, creat împreună cu AUDITORIA23, o comunitate de tineri artiști.',
          'Partea practică. Parteneri generali ai festivalului sunt maib și Visa, iar parteneri media — Business Pages și Radio Zum. Pagina evenimentului nu indică restricții de vârstă și nici ora la care se deschid ușile, așa că le poți verifica la organizatori înainte de cumpărare. Regula de returnare este strictă: biletele cumpărate nu se returnează, iar valoarea lor nu se rambursează. Până la Chișinău Arena circulă troleibuzul 32 și autobuzele 2, 37, 47, 48, 52, iar din centru durează circa 30–40 de minute.',
        ],
        gallery: ['Chișinău Arena — clădirea unde are loc evenimentul'],
      },
    },
  },
  {
    id: 'article-73',
    slug: 'the-rasmus-chisinau-2027',
    title: 'The Rasmus у Кишиневі 9 березня: Weirdo Tour на Chișinău Arena',
    seoTitle: 'The Rasmus у Кишиневі',
    excerpt:
      'Дата, час, ціни на квитки, правила для дітей і правила повернення — усе про концерт The Rasmus 9 березня 2027 року.',
    body: [
      'The Rasmus виступає в Кишиневі 9 березня 2027 року на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень). Двері відчиняються о 18:00, початок шоу о 20:00. Квитки продаються на LiveTickets, ціни — від 700 до 24 000 лей.',
      'Фінський рок-гурт повертається до Молдови з новим альбомом «Weirdo». Як повідомляють організатори, у межах європейського туру гурт уперше виконає пісні з цього альбому наживо в регіоні, а поруч із ними прозвучать улюблені хіти — «In the Shadows», «First Day of My Life», «Sail Away» і «Livin\' in a World Without You». Вокаліст Lauri Ylönen каже, що альбом про те, щоб бути прийнятим таким, який ти є, а на концертах фани приходять у костюмах, які показують їхніх «внутрішніх диваків».',
      'На сторінці події гурт названо найуспішнішим рок-експортом Фінляндії — із шістьма платиновими та вісьмома золотими сертифікаціями. Це самооцінка організаторів, а не незалежний рейтинг, але вона дає уявлення про масштаб колективу, який уже понад два десятиліття виступає на міжнародному рівні.',
      'Практична частина. Діти до 6 років на подію не допускаються. Дітей від 6 до 14 років пускають лише на трибуни, у супроводі дорослого й за дійсним квитком. З 15 років доступні всі зони за наявності квитка. Повернення коштів можливе протягом 24 годин після купівлі, а також у разі скасування чи перенесення події; запити, подані менш ніж за 5 днів до дати, не розглядаються. Квитки, за словами організаторів, продаються також на Eventation.pro.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/chisinau-arena-exterior.jpg',
        caption: 'Chișinău Arena — будівля, де проходить захід',
        credit: {
          author: 'Melange',
          license: 'CC BY-SA 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:Arena_Chi%C8%99in%C4%83u_3.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'the-rasmus-chisinau-2027',
    keywords: ['The Rasmus Кишинів 2027', 'концерт The Rasmus Chișinău Arena', 'Weirdo Tour Кишинів', 'концерти Кишинів 9 березня'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'The Rasmus в Кишинёве 9 марта: Weirdo Tour на Chișinău Arena',
        seoTitle: 'The Rasmus в Кишинёве',
        excerpt:
          'Дата, время, цены на билеты, правила для детей и правила возврата — всё о концерте The Rasmus 9 марта 2027 года.',
        keywords: ['The Rasmus Кишинёв 2027', 'концерт The Rasmus Chișinău Arena', 'Weirdo Tour Кишинёв', 'концерты Кишинёв 9 марта'],
        body: [
          'The Rasmus выступает в Кишинёве 9 марта 2027 года на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень). Двери открываются в 18:00, начало шоу в 20:00. Билеты продаются на LiveTickets, цены — от 700 до 24 000 леев.',
          'Финская рок-группа возвращается в Молдову с новым альбомом «Weirdo». По сообщению организаторов, в рамках европейского тура группа впервые исполнит песни с этого альбома вживую в регионе, а рядом прозвучат любимые хиты — «In the Shadows», «First Day of My Life», «Sail Away» и «Livin\' in a World Without You». Вокалист Lauri Ylönen говорит, что альбом о том, чтобы быть принятым таким, какой ты есть, а на концерты фанаты приходят в костюмах, показывающих их «внутренних чудаков».',
          'На странице события группа названа самым успешным рок-экспортом Финляндии — с шестью платиновыми и восемью золотыми сертификациями. Это самооценка организаторов, а не независимый рейтинг, но она даёт представление о масштабе коллектива, который уже более двух десятилетий выступает на международном уровне.',
          'Практическая часть. Дети до 6 лет на событие не допускаются. Детей от 6 до 14 лет пускают только на трибуны, в сопровождении взрослого и по действительному билету. С 15 лет доступны все зоны при наличии билета. Возврат денег возможен в течение 24 часов после покупки, а также в случае отмены или переноса события; запросы, поданные менее чем за 5 дней до даты, не рассматриваются. Билеты, по словам организаторов, продаются также на Eventation.pro.',
        ],
        gallery: ['Chișinău Arena — здание, где проходит мероприятие'],
      },
      ro: {
        title: 'The Rasmus la Chișinău pe 9 martie: Weirdo Tour la Chișinău Arena',
        seoTitle: 'The Rasmus la Chișinău',
        excerpt:
          'Data, ora, prețurile biletelor, regulile pentru copii și condițiile de returnare — tot despre concertul The Rasmus din 9 martie 2027.',
        keywords: ['The Rasmus Chișinău 2027', 'concert The Rasmus Chișinău Arena', 'Weirdo Tour Chișinău', 'concerte Chișinău 9 martie'],
        body: [
          'The Rasmus cântă la Chișinău pe 9 martie 2027, la Chișinău Arena (Calea Orheiului 130, Stăuceni). Ușile se deschid la 18:00, iar spectacolul începe la 20:00. Biletele se vând pe LiveTickets, cu prețuri de la 700 la 24 000 de lei.',
          'Trupa de rock finlandeză revine în Moldova cu noul album „Weirdo”. Potrivit organizatorilor, în cadrul turneului european trupa va cânta pentru prima dată în regiune melodii de pe acest album, alături de hituri îndrăgite — „In the Shadows”, „First Day of My Life”, „Sail Away” și „Livin\' in a World Without You”. Solistul Lauri Ylönen spune că albumul este despre a fi acceptat așa cum ești, iar la concerte fanii vin costumați, arătându-și „ciudatul” din ei.',
          'Pe pagina evenimentului, trupa este numită cel mai de succes export de rock al Finlandei, cu șase certificări de platină și opt de aur. Este autoevaluarea organizatorilor, nu un clasament independent, dar dă o idee despre amploarea unei formații care cântă pe scene internaționale de peste două decenii.',
          'Partea practică. Copiii sub 6 ani nu au acces la eveniment. Copiii între 6 și 14 ani intră doar în zona de tribune, însoțiți de un adult și cu bilet valabil. De la 15 ani sunt accesibile toate zonele, cu bilet. Banii pentru bilet pot fi returnați în 24 de ore de la cumpărare, precum și în cazul anulării sau reprogramării evenimentului; cererile depuse cu mai puțin de 5 zile înainte de dată nu se iau în considerare. Potrivit organizatorilor, biletele se vând și pe Eventation.pro.',
        ],
        gallery: ['Chișinău Arena — clădirea unde are loc evenimentul'],
      },
    },
  },
  {
    id: 'article-74',
    slug: 'theo-rose-acorduri-ample-chisinau-2027',
    title: 'Theo Rose «Acorduri Ample» у Кишиневі 18 березня: музично-театральне шоу на Chișinău Arena',
    seoTitle: 'Theo Rose «Acorduri Ample» у Кишиневі',
    excerpt:
      'Дата, час, ціни на квитки й про що шоу — усе про виставу-концерт Theo Rose 18 березня 2027 року.',
    body: [
      'Theo Rose представляє в Кишиневі шоу «Acorduri Ample» 18 березня 2027 року на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень). Двері відчиняються о 18:00, початок о 20:00. Квитки продаються на LiveTickets, ціни — від 400 до 19 200 лей.',
      'За описом організаторів, це більше, ніж концерт: масштабний музично-театральний спектакль, у якому музика, історії та емоції Румунії, позначеної десятиліттями комунізму, оживають на сцені. Поєднуються жива музика, театр, танець і візуальні проєкції. Разом із живим оркестром Theo Rose заново трактує пісні, які пережили кілька поколінь.',
      'Організатори наголошують, що шоу не ідеалізує минуле, а дивиться на нього чуйно й тверезо: у ньому є ностальгія, гумор, пам\'ять і розмова про людей тієї епохи — про їхні радощі та жертви, любов, сміливість і цензуру. Тобто йдеться про виставу з історичним контекстом, а не про добірку хітів; варто врахувати це, вибираючи, з ким іти.',
      'Практична частина. Неповнолітні до 6 років у супроводі батьків проходять безкоштовно, якщо займають одне місце з дорослим; дітям до 5 років шоу не рекомендоване, а для дітей радять захисні навушники. Правило повернення суворе: придбані квитки не повертаються, а їхня вартість не відшкодовується. До Chișinău Arena ходять тролейбус 32 і автобуси 2, 37, 47, 48, 52, з центру це приблизно 30–40 хвилин.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/chisinau-arena-sala.jpg',
        caption: 'Зал Chișinău Arena під час заходу',
        credit: {
          author: 'Gikü',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Arena_Chi%C8%99in%C4%83u,_interior_-_dec_2025_-_01.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'theo-rose-acorduri-ample-chisinau-2027',
    keywords: ['Theo Rose Кишинів 2027', 'Acorduri Ample Кишинів', 'концерт Chișinău Arena 18 березня', 'Theo Rose квитки Кишинів'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Theo Rose «Acorduri Ample» в Кишинёве 18 марта: музыкально-театральное шоу на Chișinău Arena',
        seoTitle: 'Theo Rose «Acorduri Ample» в Кишинёве',
        excerpt:
          'Дата, время, цены на билеты и о чём шоу — всё о спектакле-концерте Theo Rose 18 марта 2027 года.',
        keywords: ['Theo Rose Кишинёв 2027', 'Acorduri Ample Кишинёв', 'концерт Chișinău Arena 18 марта', 'Theo Rose билеты Кишинёв'],
        body: [
          'Theo Rose представляет в Кишинёве шоу «Acorduri Ample» 18 марта 2027 года на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень). Двери открываются в 18:00, начало в 20:00. Билеты продаются на LiveTickets, цены — от 400 до 19 200 леев.',
          'По описанию организаторов, это больше, чем концерт: масштабный музыкально-театральный спектакль, в котором музыка, истории и эмоции Румынии, отмеченной десятилетиями коммунизма, оживают на сцене. Сочетаются живая музыка, театр, танец и визуальные проекции. Вместе с живым оркестром Theo Rose заново трактует песни, которые пережили несколько поколений.',
          'Организаторы подчёркивают, что шоу не идеализирует прошлое, а смотрит на него чутко и трезво: в нём есть ностальгия, юмор, память и разговор о людях той эпохи — об их радостях и жертвах, любви, смелости и цензуре. То есть речь о спектакле с историческим контекстом, а не о подборке хитов; стоит учесть это, выбирая, с кем идти.',
          'Практическая часть. Несовершеннолетние до 6 лет в сопровождении родителей проходят бесплатно, если занимают одно место со взрослым; детям до 5 лет шоу не рекомендуется, а детям советуют защитные наушники. Правило возврата строгое: купленные билеты не возвращаются, а их стоимость не возмещается. До Chișinău Arena ходят троллейбус 32 и автобусы 2, 37, 47, 48, 52, из центра это примерно 30–40 минут.',
        ],
        gallery: ['Зал Chișinău Arena во время мероприятия'],
      },
      ro: {
        title: 'Theo Rose „Acorduri Ample” la Chișinău pe 18 martie: spectacol muzical-teatral la Chișinău Arena',
        seoTitle: 'Theo Rose „Acorduri Ample” la Chișinău',
        excerpt:
          'Data, ora, prețurile biletelor și despre ce este spectacolul — tot despre show-ul lui Theo Rose din 18 martie 2027.',
        keywords: ['Theo Rose Chișinău 2027', 'Acorduri Ample Chișinău', 'concert Chișinău Arena 18 martie', 'bilete Theo Rose Chișinău'],
        body: [
          'Theo Rose prezintă la Chișinău spectacolul „Acorduri Ample” pe 18 martie 2027, la Chișinău Arena (Calea Orheiului 130, Stăuceni). Ușile se deschid la 18:00, iar începutul este la 20:00. Biletele se vând pe LiveTickets, cu prețuri de la 400 la 19 200 de lei.',
          'După descrierea organizatorilor, este mai mult decât un concert: un spectacol muzical-teatral de amploare, în care muzica, poveștile și emoțiile unei Românii marcate de deceniile comunismului prind viață pe scenă. Se îmbină muzica live, teatrul, dansul și proiecțiile vizuale. Alături de o orchestră live, Theo Rose reinterpretează melodii care au traversat generații.',
          'Organizatorii subliniază că spectacolul nu idealizează trecutul, ci îl privește cu sensibilitate și luciditate: are nostalgie, umor, memorie și o discuție despre oamenii acelei epoci — despre bucuriile și sacrificiile lor, despre iubire, curaj și cenzură. Așadar, este un spectacol cu context istoric, nu o simplă înșiruire de hituri; merită să ții cont de asta când alegi cu cine mergi.',
          'Partea practică. Minorii până la 6 ani, însoțiți de părinți, intră gratuit dacă ocupă același loc cu adultul; spectacolul nu este recomandat copiilor sub 5 ani, iar pentru copii se recomandă căști de protecție. Regula de returnare este strictă: biletele cumpărate nu se returnează, iar valoarea lor nu se rambursează. Până la Chișinău Arena circulă troleibuzul 32 și autobuzele 2, 37, 47, 48, 52, iar din centru durează circa 30–40 de minute.',
        ],
        gallery: ['Sala Chișinău Arena în timpul unui eveniment'],
      },
    },
  },
  {
    id: 'article-75',
    slug: 'imany-chisinau-2027',
    title: 'Imany у Кишиневі 15 квітня 2027: концерт Women Deserve Rage Tour на Chișinău Arena',
    seoTitle: 'Imany у Кишиневі 15 квітня 2027',
    excerpt:
      'Дата, час, ціни на квитки й умови повернення коштів — усе про перший концерт Imany в Кишиневі.',
    body: [
      'Співачка Imany виступить у Кишиневі 15 квітня 2027 року на Chișinău Arena (Каля Орхеюлуй, 130, Стеучень) у межах туру Women Deserve Rage Tour. Двері відчиняються о 18:00, початок о 20:00. Квитки продаються на LiveTickets, ціни — від 700 до 30 000 лей.',
      'За даними організаторів, це перший у кар\'єрі Imany концерт у Кишиневі. Вони пишуть, що її альбоми отримали платиновий і мультиплатиновий статус, а пісні Don\'t Be So Shy, You Will Never Know, Wonderful Life, Silver Lining (Clap Your Hands) і The Good, The Bad & The Crazy стали міжнародними хітами.',
      'Голос Imany організатори описують як глибокий і душевний: у її звучанні сплітаються соул, блюз, фолк і джаз. Окремо вони згадують проєкт Voodoo Cello, де її вокал супроводжував ансамбль із восьми віолончелей — за їхніми словами, він виріс у світове турне зі ста з лишком виступів. У новому турне, як сказано в анонсі, прозвучать і нові композиції, і пісні, що вже стали сучасною класикою.',
      'Умови квитків: повернути кошти можна протягом 24 годин після покупки, а також якщо подію скасовано або перенесено; запити, подані менш ніж за 5 днів до концерту, не розглядаються. До Chișinău Arena ходять тролейбус 32 і автобуси 2, 37, 47, 48, 52 — з центру це приблизно 30–40 хвилин.',
      'До концерту ще кілька місяців, а всі подробиці тут — зі сторінки організаторів. Дату, час і програму варто перевірити ближче до події.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/chisinau-arena-concert.jpg',
        caption: 'Зал Chișinău Arena під час заходу',
        credit: {
          author: 'Gikü',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Arena_Chi%C8%99in%C4%83u,_interior_-_dec_2025_-_02.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'imany-chisinau-2027',
    keywords: ['Imany Кишинів', 'Imany концерт Кишинів 2027', 'Women Deserve Rage Tour Кишинів', 'квитки Imany Chișinău Arena'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Imany в Кишинёве 15 апреля 2027: концерт Women Deserve Rage Tour на Chișinău Arena',
        seoTitle: 'Imany в Кишинёве 15 апреля 2027',
        excerpt:
          'Дата, время, цены на билеты и условия возврата — всё о первом концерте Imany в Кишинёве.',
        keywords: ['Imany Кишинёв', 'Imany концерт Кишинёв 2027', 'Women Deserve Rage Tour Кишинёв', 'билеты Imany Chișinău Arena'],
        body: [
          'Певица Imany выступит в Кишинёве 15 апреля 2027 года на Chișinău Arena (Каля Орхеюлуй, 130, Стэучень) в рамках тура Women Deserve Rage Tour. Двери открываются в 18:00, начало в 20:00. Билеты продаются на LiveTickets, цены — от 700 до 30 000 леев.',
          'По данным организаторов, это первый в карьере Imany концерт в Кишинёве. Они пишут, что её альбомы получили платиновый и мультиплатиновый статус, а песни Don\'t Be So Shy, You Will Never Know, Wonderful Life, Silver Lining (Clap Your Hands) и The Good, The Bad & The Crazy стали международными хитами.',
          'Голос Imany организаторы описывают как глубокий и душевный: в её звучании сплетаются соул, блюз, фолк и джаз. Отдельно они упоминают проект Voodoo Cello, где её вокал сопровождал ансамбль из восьми виолончелей — по их словам, он вырос в мировое турне из более чем ста выступлений. В новом туре, как сказано в анонсе, прозвучат и новые композиции, и песни, уже ставшие современной классикой.',
          'Условия билетов: вернуть деньги можно в течение 24 часов после покупки, а также если событие отменено или перенесено; запросы, поданные менее чем за 5 дней до концерта, не рассматриваются. До Chișinău Arena ходят троллейбус 32 и автобусы 2, 37, 47, 48, 52 — из центра это примерно 30–40 минут.',
          'До концерта ещё несколько месяцев, а все подробности здесь — со страницы организаторов. Дату, время и программу стоит перепроверить ближе к событию.',
        ],
        gallery: ['Зал Chișinău Arena во время мероприятия'],
      },
      ro: {
        title: 'Imany la Chișinău pe 15 aprilie 2027: concertul Women Deserve Rage Tour la Chișinău Arena',
        seoTitle: 'Imany la Chișinău, 15 aprilie 2027',
        excerpt:
          'Data, ora, prețurile biletelor și condițiile de returnare — tot despre primul concert Imany la Chișinău.',
        keywords: ['Imany Chișinău', 'concert Imany Chișinău 2027', 'Women Deserve Rage Tour Chișinău', 'bilete Imany Chișinău Arena'],
        body: [
          'Cântăreața Imany cântă la Chișinău pe 15 aprilie 2027, la Chișinău Arena (Calea Orheiului 130, Stăuceni), în cadrul turneului Women Deserve Rage Tour. Ușile se deschid la 18:00, iar concertul începe la 20:00. Biletele se vând pe LiveTickets, cu prețuri între 700 și 30 000 de lei.',
          'Potrivit organizatorilor, este primul concert al lui Imany la Chișinău. Ei scriu că albumele ei au obținut statut de platină și multiplatină, iar piesele Don\'t Be So Shy, You Will Never Know, Wonderful Life, Silver Lining (Clap Your Hands) și The Good, The Bad & The Crazy au devenit hituri internaționale.',
          'Organizatorii îi descriu vocea ca fiind profundă și sufletistă: în sunetul ei se împletesc soul, blues, folk și jazz. Menționează separat proiectul Voodoo Cello, în care vocea ei era însoțită de un ansamblu de opt violoncele — potrivit lor, acesta a devenit un turneu mondial de peste o sută de concerte. În noul turneu, spune anunțul, vor fi cântate atât compoziții noi, cât și piese devenite clasice moderne.',
          'Condițiile biletelor: banii pot fi returnați în 24 de ore de la cumpărare, precum și dacă evenimentul este anulat sau reprogramat; cererile depuse cu mai puțin de 5 zile înainte de concert nu sunt luate în considerare. Până la Chișinău Arena circulă troleibuzul 32 și autobuzele 2, 37, 47, 48, 52 — din centru durează circa 30–40 de minute.',
          'Până la concert mai sunt câteva luni, iar toate detaliile de aici provin din pagina organizatorilor. Merită să verifici data, ora și programul mai aproape de eveniment.',
        ],
        gallery: ['Sala Chișinău Arena în timpul unui eveniment'],
      },
    },
  },
  {
    id: 'article-76',
    slug: 'peter-bence-chisinau-2027',
    title: 'Peter Bence у Кишиневі 29 травня 2027: концерт піаніста в Національному палаці',
    seoTitle: 'Peter Bence у Кишиневі 29 травня 2027',
    excerpt:
      'Дата, час, ціни на квитки й вікове обмеження — усе про концерт піаніста Peter Bence в Кишиневі.',
    body: [
      'Угорський піаніст Peter Bence виступить у Кишиневі 29 травня 2027 року в Національному палаці «Ніколає Сулак» (вул. Пушкіна, 21). Початок о 19:00, двері відчиняються о 18:00. Квитки продаються на LiveTickets, ціни — від 500 до 1 800 лей; вікове обмеження — 12+.',
      'Організатори представляють Bence як піаніста, композитора й музичного продюсера, який поєднує класичну освіту з впливами попу, року й кіномузики. За їхніми словами, він навчався в Музичній академії імені Ференца Ліста в Угорщині та в Berklee College of Music у Бостоні, першу п\'єсу написав у сім років, а перший сольний фортепіанний альбом випустив в одинадцять.',
      'У 2012 році, як зазначено в анонсі, Bence встановив рекорд Гіннеса — 765 ударів по клавішах за хвилину. Широку популярність йому, за даними організаторів, принесла 2015 року аранжування «Bad» Майкла Джексона, яка за кілька днів зібрала 10 мільйонів переглядів на YouTube; загалом його відео, кажуть вони, переглянули понад 2 мільярди разів.',
      'Умови квитків: куплені квитки поверненню не підлягають. Окремої програми концерту на сторінці події не вказано.',
      'До концерту ще кілька місяців, а всі подробиці тут — зі сторінки організаторів. Дату, час і склад програми варто перевірити ближче до події.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/palatul-national-chisinau.jpg',
        caption: 'Національний палац ім. Ніколае Сулака, де проходить захід',
        credit: {
          author: 'Tomasz Bladyniec',
          license: 'CC BY 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:Palatul_Na%C8%9Bional,_Chi%C8%99in%C4%83u.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'peter-bence-chisinau-2027',
    keywords: ['Peter Bence Кишинів', 'Peter Bence концерт 2027', 'піаніст Peter Bence квитки', 'концерт у Національному палаці Кишинів'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Peter Bence в Кишинёве 29 мая 2027: концерт пианиста в Национальном дворце',
        seoTitle: 'Peter Bence в Кишинёве 29 мая 2027',
        excerpt:
          'Дата, время, цены на билеты и возрастное ограничение — всё о концерте пианиста Peter Bence в Кишинёве.',
        keywords: ['Peter Bence Кишинёв', 'Peter Bence концерт 2027', 'пианист Peter Bence билеты', 'концерт в Национальном дворце Кишинёв'],
        body: [
          'Венгерский пианист Peter Bence выступит в Кишинёве 29 мая 2027 года в Национальном дворце «Николае Сулак» (ул. Пушкина, 21). Начало в 19:00, двери открываются в 18:00. Билеты продаются на LiveTickets, цены — от 500 до 1 800 леев; возрастное ограничение — 12+.',
          'Организаторы представляют Bence как пианиста, композитора и музыкального продюсера, который сочетает классическое образование с влиянием попа, рока и киномузыки. По их словам, он учился в Музыкальной академии имени Ференца Листа в Венгрии и в Berklee College of Music в Бостоне, первую пьесу написал в семь лет, а первый сольный фортепианный альбом выпустил в одиннадцать.',
          'В 2012 году, как указано в анонсе, Bence установил рекорд Гиннесса — 765 ударов по клавишам за минуту. Широкую популярность ему, по данным организаторов, принесла в 2015 году аранжировка «Bad» Майкла Джексона, собравшая за несколько дней 10 миллионов просмотров на YouTube; всего его видео, говорят они, посмотрели более 2 миллиардов раз.',
          'Условия билетов: купленные билеты возврату не подлежат. Отдельной программы концерта на странице события не указано.',
          'До концерта ещё несколько месяцев, а все подробности здесь — со страницы организаторов. Дату, время и состав программы стоит перепроверить ближе к событию.',
        ],
        gallery: ['Национальный дворец им. Николае Сулака, где проходит мероприятие'],
      },
      ro: {
        title: 'Peter Bence la Chișinău pe 29 mai 2027: concert de pian la Palatul Național',
        seoTitle: 'Peter Bence la Chișinău, 29 mai 2027',
        excerpt:
          'Data, ora, prețurile biletelor și restricția de vârstă — tot despre concertul pianistului Peter Bence la Chișinău.',
        keywords: ['Peter Bence Chișinău', 'concert Peter Bence 2027', 'bilete Peter Bence', 'concert la Palatul Național Chișinău'],
        body: [
          'Pianistul maghiar Peter Bence cântă la Chișinău pe 29 mai 2027, la Palatul Național „Nicolae Sulac” (strada Pușkin 21). Începutul este la 19:00, ușile se deschid la 18:00. Biletele se vând pe LiveTickets, cu prețuri între 500 și 1 800 de lei; restricția de vârstă este 12+.',
          'Organizatorii îl prezintă pe Bence ca pianist, compozitor și producător muzical care îmbină educația clasică cu influențe din pop, rock și muzică de film. Potrivit lor, a studiat la Academia de Muzică „Franz Liszt” din Ungaria și la Berklee College of Music din Boston, a compus prima piesă la șapte ani și a lansat primul album solo de pian la unsprezece.',
          'În 2012, după cum se arată în anunț, Bence a stabilit un record Guinness — 765 de lovituri de clape într-un minut. Popularitatea largă i-a adus-o, potrivit organizatorilor, în 2015 aranjamentul la „Bad” de Michael Jackson, care a strâns în câteva zile 10 milioane de vizualizări pe YouTube; în total, spun ei, videoclipurile lui au depășit 2 miliarde de vizualizări.',
          'Condițiile biletelor: biletele cumpărate nu se returnează. Pagina evenimentului nu indică un program separat al concertului.',
          'Până la concert mai sunt câteva luni, iar toate detaliile de aici provin din pagina organizatorilor. Merită să verifici data, ora și programul mai aproape de eveniment.',
        ],
        gallery: ['Palatul Național „Nicolae Sulac”, unde are loc evenimentul'],
      },
    },
  },
  {
    id: 'article-77',
    slug: 'deep-purple-chisinau-2027',
    title: 'Deep Purple у Кишиневі 13 червня 2027: концерт в Амфітеатрі Chișinău Arena',
    seoTitle: 'Deep Purple у Кишиневі 13 червня 2027',
    excerpt:
      'Дата, час, ціни на квитки й склад гурту — усе про концерт Deep Purple в Кишиневі.',
    body: [
      'Британський гурт Deep Purple виступить у Кишиневі 13 червня 2027 року в Амфітеатрі Chișinău Arena (Каля Орхеюлуй, 130, Стеучень). Початок о 20:00. Квитки продаються на LiveTickets, ціни — від 900 до 70 000 лей.',
      'За даними організаторів, гурт, заснований 1968 року, приїздить до Молдови з SPLAT! — своїм 24-м студійним альбомом, який вийшов у липні 2026 року на earMUSIC. Продюсером платівки, як сказано в анонсі, знову став Боб Езрін, а музиканти записувалися разом у студії.',
      'В анонсі згадано альбоми Deep Purple in Rock і Machine Head, концертний Made in Japan, а також пісні «Smoke on the Water», «Highway Star» і «Perfect Strangers». Нинішній склад, за даними організаторів: Ian Gillan (вокал), Roger Glover (бас), Ian Paice (ударні), Don Airey (клавіші) і Simon McBride (гітара). 2016 року гурт, як нагадують організатори, ввели до Зали слави рок-н-ролу.',
      'Умови квитків: повернути кошти можна лише якщо подію скасовано або перенесено; сервісний збір не повертається. Концерт відбудеться просто неба, в Амфітеатрі.',
      'До концерту ще кілька місяців, а всі подробиці тут — зі сторінки організаторів. Дату, час і склад гурту варто перевірити ближче до події.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/chisinau-arena-exterior.jpg',
        caption: 'Chișinău Arena — будівля, де проходить захід',
        credit: {
          author: 'Melange',
          license: 'CC BY-SA 4.0',
          url: 'https://commons.wikimedia.org/wiki/File:Arena_Chi%C8%99in%C4%83u_3.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'deep-purple-chisinau-2027',
    keywords: ['Deep Purple Кишинів', 'Deep Purple концерт Кишинів 2027', 'квитки Deep Purple Chișinău Arena', 'Deep Purple 13 червня'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Deep Purple в Кишинёве 13 июня 2027: концерт в Амфитеатре Chișinău Arena',
        seoTitle: 'Deep Purple в Кишинёве 13 июня 2027',
        excerpt:
          'Дата, время, цены на билеты и состав группы — всё о концерте Deep Purple в Кишинёве.',
        keywords: ['Deep Purple Кишинёв', 'Deep Purple концерт Кишинёв 2027', 'билеты Deep Purple Chișinău Arena', 'Deep Purple 13 июня'],
        body: [
          'Британская группа Deep Purple выступит в Кишинёве 13 июня 2027 года в Амфитеатре Chișinău Arena (Каля Орхеюлуй, 130, Стэучень). Начало в 20:00. Билеты продаются на LiveTickets, цены — от 900 до 70 000 леев.',
          'По данным организаторов, группа, основанная в 1968 году, приезжает в Молдову с SPLAT! — своим 24-м студийным альбомом, вышедшим в июле 2026 года на earMUSIC. Продюсером пластинки, как сказано в анонсе, снова стал Боб Эзрин, а музыканты записывались вместе в студии.',
          'В анонсе упомянуты альбомы Deep Purple in Rock и Machine Head, концертный Made in Japan, а также песни «Smoke on the Water», «Highway Star» и «Perfect Strangers». Нынешний состав, по данным организаторов: Ian Gillan (вокал), Roger Glover (бас), Ian Paice (ударные), Don Airey (клавишные) и Simon McBride (гитара). В 2016 году группу, напоминают организаторы, ввели в Зал славы рок-н-ролла.',
          'Условия билетов: вернуть деньги можно только если событие отменено или перенесено; сервисный сбор не возвращается. Концерт пройдёт под открытым небом, в Амфитеатре.',
          'До концерта ещё несколько месяцев, а все подробности здесь — со страницы организаторов. Дату, время и состав группы стоит перепроверить ближе к событию.',
        ],
        gallery: ['Chișinău Arena — здание, где проходит мероприятие'],
      },
      ro: {
        title: 'Deep Purple la Chișinău pe 13 iunie 2027: concert la Amfiteatrul Chișinău Arena',
        seoTitle: 'Deep Purple la Chișinău, 13 iunie 2027',
        excerpt:
          'Data, ora, prețurile biletelor și componența trupei — tot despre concertul Deep Purple la Chișinău.',
        keywords: ['Deep Purple Chișinău', 'concert Deep Purple Chișinău 2027', 'bilete Deep Purple Chișinău Arena', 'Deep Purple 13 iunie'],
        body: [
          'Trupa britanică Deep Purple cântă la Chișinău pe 13 iunie 2027, la Amfiteatrul Chișinău Arena (Calea Orheiului 130, Stăuceni). Începutul este la 20:00. Biletele se vând pe LiveTickets, cu prețuri între 900 și 70 000 de lei.',
          'Potrivit organizatorilor, trupa, formată în 1968, vine în Moldova cu SPLAT! — al 24-lea album de studio, lansat în iulie 2026 la earMUSIC. Producător al discului, se spune în anunț, este din nou Bob Ezrin, iar muzicienii au înregistrat împreună în studio.',
          'Anunțul amintește albumele Deep Purple in Rock și Machine Head, albumul live Made in Japan, precum și piesele „Smoke on the Water”, „Highway Star” și „Perfect Strangers”. Componența actuală, potrivit organizatorilor: Ian Gillan (voce), Roger Glover (bas), Ian Paice (tobe), Don Airey (clape) și Simon McBride (chitară). În 2016, reamintesc organizatorii, trupa a fost inclusă în Rock & Roll Hall of Fame.',
          'Condițiile biletelor: banii pot fi returnați doar dacă evenimentul este anulat sau reprogramat; taxa de serviciu nu se returnează. Concertul are loc în aer liber, la Amfiteatru.',
          'Până la concert mai sunt câteva luni, iar toate detaliile de aici provin din pagina organizatorilor. Merită să verifici data, ora și componența trupei mai aproape de eveniment.',
        ],
        gallery: ['Chișinău Arena — clădirea unde are loc evenimentul'],
      },
    },
  },
  {
    id: 'article-78',
    slug: 'skillet-chisinau-2027',
    title: 'Skillet у Кишиневі 25 липня 2027: концерт After the Storm Tour просто неба',
    seoTitle: 'Skillet у Кишиневі 25 липня 2027',
    excerpt:
      'Дата, час, ціна квитка й умови — усе про перший концерт Skillet у Кишиневі.',
    body: [
      'Рок-гурт Skillet виступить у Кишиневі 25 липня 2027 року на Chișinău Arena просто неба (Каля Орхеюлуй, 130, Стеучень). Двері відчиняються о 18:00, початок о 20:00. Квитки продаються на LiveTickets, ціна — від 900 лей.',
      'За даними організаторів, це перший візит Skillet до Кишинева, а концерт входить до європейського туру After the Storm Tour влітку 2027 року. Тур присвячено новому незалежному EP After the Storm: за їхніми словами, шестипісенний міні-альбом вийшов на початку жовтня 2026 року на власному лейблі гурту Hear It Loud.',
      'Організатори пишуть, що гурт має майже тридцятирічну історію, одинадцять альбомів і дві номінації на «Греммі», а загальні продажі перевищили 22 мільйони копій. В анонсі також сказано, що в Кишиневі прозвучить нова музика разом із піснями, які принесли Skillet популярність.',
      'Умови квитків: куплені квитки поверненню не підлягають.',
      'До концерту ще кілька місяців, а всі подробиці тут — зі сторінки організаторів. Дату, час і програму варто перевірити ближче до події.',
    ],
    category: 'activities',
    gallery: [
      {
        src: '/images/articles/chisinau-arena-seara.jpg',
        caption: 'Chișinău Arena — будівля, де проходить захід',
        credit: {
          author: 'Gikü',
          license: 'CC0',
          url: 'https://commons.wikimedia.org/wiki/File:MD.C.C_-_Arena_Chi%C8%99in%C4%83u_-_oct_2025.jpg',
        },
      },
    ],
    placeSlugs: [],
    eventSlug: 'skillet-chisinau-2027',
    keywords: ['Skillet Кишинів', 'Skillet концерт Кишинів 2027', 'After the Storm Tour Кишинів', 'квитки Skillet Chișinău Arena'],
    publishedAt: '2026-12-24',
    i18n: {
      ru: {
        title: 'Skillet в Кишинёве 25 июля 2027: концерт After the Storm Tour под открытым небом',
        seoTitle: 'Skillet в Кишинёве 25 июля 2027',
        excerpt:
          'Дата, время, цена билета и условия — всё о первом концерте Skillet в Кишинёве.',
        keywords: ['Skillet Кишинёв', 'Skillet концерт Кишинёв 2027', 'After the Storm Tour Кишинёв', 'билеты Skillet Chișinău Arena'],
        body: [
          'Рок-группа Skillet выступит в Кишинёве 25 июля 2027 года на Chișinău Arena под открытым небом (Каля Орхеюлуй, 130, Стэучень). Двери открываются в 18:00, начало в 20:00. Билеты продаются на LiveTickets, цена — от 900 леев.',
          'По данным организаторов, это первый визит Skillet в Кишинёв, а концерт входит в европейский тур After the Storm Tour летом 2027 года. Тур посвящён новому независимому EP After the Storm: по их словам, шестипесенный мини-альбом вышел в начале октября 2026 года на собственном лейбле группы Hear It Loud.',
          'Организаторы пишут, что у группы почти тридцатилетняя история, одиннадцать альбомов и две номинации на «Грэмми», а общие продажи превысили 22 миллиона копий. В анонсе также сказано, что в Кишинёве прозвучит новая музыка вместе с песнями, принёсшими Skillet известность.',
          'Условия билетов: купленные билеты возврату не подлежат.',
          'До концерта ещё несколько месяцев, а все подробности здесь — со страницы организаторов. Дату, время и программу стоит перепроверить ближе к событию.',
        ],
        gallery: ['Chișinău Arena — здание, где проходит мероприятие'],
      },
      ro: {
        title: 'Skillet la Chișinău pe 25 iulie 2027: concertul After the Storm Tour în aer liber',
        seoTitle: 'Skillet la Chișinău, 25 iulie 2027',
        excerpt:
          'Data, ora, prețul biletului și condițiile — tot despre primul concert Skillet la Chișinău.',
        keywords: ['Skillet Chișinău', 'concert Skillet Chișinău 2027', 'After the Storm Tour Chișinău', 'bilete Skillet Chișinău Arena'],
        body: [
          'Trupa de rock Skillet cântă la Chișinău pe 25 iulie 2027, la Chișinău Arena în aer liber (Calea Orheiului 130, Stăuceni). Ușile se deschid la 18:00, iar concertul începe la 20:00. Biletele se vând pe LiveTickets, cu prețuri de la 900 de lei.',
          'Potrivit organizatorilor, este prima vizită a trupei Skillet la Chișinău, iar concertul face parte din turneul european After the Storm Tour din vara anului 2027. Turneul este dedicat noului EP independent After the Storm: după spusele lor, mini-albumul cu șase piese a apărut la începutul lui octombrie 2026 la casa de discuri proprie a trupei, Hear It Loud.',
          'Organizatorii scriu că trupa are o istorie de aproape treizeci de ani, unsprezece albume și două nominalizări la Grammy, iar vânzările totale au depășit 22 de milioane de exemplare. Anunțul mai spune că la Chișinău se va cânta muzică nouă, alături de piesele care i-au adus faima trupei.',
          'Condițiile biletelor: biletele cumpărate nu se returnează.',
          'Până la concert mai sunt câteva luni, iar toate detaliile de aici provin din pagina organizatorilor. Merită să verifici data, ora și programul mai aproape de eveniment.',
        ],
        gallery: ['Chișinău Arena — clădirea unde are loc evenimentul'],
      },
    },
  },
  {
    id: 'article-79',
    slug: 'port-mall-magazine-chisinau',
    title: 'Port Mall у Кишиневі: які там магазини, ресторани й розваги',
    seoTitle: 'Port Mall Кишинів: магазини, кінотеатр, фудкорт',
    excerpt:
      'Що є в Port Mall на Чокані: магазини за поверхами, фудкорт, кінотеатр, Adventica, ковзанка й безкоштовні маршрутки. За каталогом сайту port.md.',
    body: [
      'Port Mall — торговий центр у секторі Чокана (str. Mihail Sadoveanu 42/6), відчинений щодня з 10:00 до 22:00. Сам центр називає себе найбільшим в країні: за його даними, торгова площа становить 32 000 м², паркінг — понад 1000 місць, а проєктна відвідуваність — близько 15 тисяч людей на день. Нижче — що всередині за каталогом на офіційному сайті port.md; дані звірено 27 грудня 2026 року.',
      'Скільки тут магазинів, точно сказати важко. Каталог на сайті показує 75 брендів і сервісів на поверхах від нульового до четвертого, а в розділі «Про нас» центр говорить про понад 250 брендів, тож каталог, схоже, неповний. Якщо їдете по конкретний магазин, краще спитати в інфоцентрі: +373 22 602 603.',
      'Одяг і взуття. На першому поверсі — LC Waikiki, KOTON, NEW YORKER і NEXT, білизна Intimissimi, трикотаж і пляжний одяг Calzedonia, жіноче взуття й сумки ANNA CORI. На другому — італійський мультибренд UPIM, чоловічий BIZU, мультибренд DRESSCODE, джинсовий ARIDON, BUGATTI FASHION, взуття FLO, ORIGIN (офіційний дистриб’ютор Geox, Clarks, Birkenstock та інших) і SKECHERS. На третьому — Sinsay, мережа AZART, NL Colection і Tagaer Family (білизна й піжами).',
      'Спорт. Adidas Factory Store на третьому поверсі займає понад 700 м². Поруч — MULTISPORT (New Balance, Mizuno, Under Armour та інші бренди), а на першому поверсі — InStreet з Puma, Reebok і Lotto.',
      'Для дітей. LULU продає іграшки (Lego, Mattel, Hasbro), MAMICO — товари для мам і малюків: одяг, візочки, автокрісла. Є італійський дитячий одяг Blukids, а взуття для дітей — в ORIGIN KIDS і PAPUKI. Окремо — розважальний центр Adventica, про нього нижче.',
      'Краса й догляд. На першому поверсі зібрано найбільше: Cosmetic Shop, My Skin (корейська косметика), INGLOT, Vizaje-Nica, Beauty Factory, Aroma Space і Lilos. На другому — VIORICA (натуральна косметика), на третьому — Organic Shop, а на четвертому — салон і магазин професійного догляду за волоссям Gloss Beauty Studio.',
      'Дім, техніка, книжки. JYSK, Home&you і Global Store — на другому поверсі, там само ENTER (техніка й гаджети). На першому — iSpace, офіційний партнер Apple. На третьому — книгарня Cărturești, Crafti (канцелярія й товари для творчості) і KAWAII CAT з подарунками, сумками й аксесуарами.',
      'Продукти й сервіси. На першому поверсі — дискаунтер LOCAL, крамниця сирів і вина Istorii cu Cașcaval, гіпераптека DITA, відділення Victoriabank, хімчистка AKURATTI і ювелірні PARADIS та Kuki. Східні солодощі, сухофрукти й горіхи — у Maestro Delice and Nuts на четвертому. Автомийка Wash Me працює поруч із центром.',
      'Де поїсти. Каву Tucano Coffee знайдете на першому поверсі. На четвертому — McDonald’s, Andy’s Express, азійський CHIN CHIN, італійський PARMIGIANO, суші Takumi, вулична їжа UNOTORO і Ciao Cacao. За словами центру, фудкорт розрахований на 500 місць, а в ньому є галерея сучасного мистецтва.',
      'Розваги. На четвертому поверсі — кінотеатр Happy Cinema: чотири зали, серед них VIP, і 3D-проєкція. Тут же Adventica — розважальний центр для всієї родини понад 2500 м², де з дітьми можуть грати й батьки. Узимку центр відкрив ковзанку Port Patine: за його словами, найбільшу й найсучаснішу в країні; розклад і ціни — на port.md. Для великих подій є відкритий майданчик понад 1000 м².',
      'Як доїхати. Центр пише про безкоштовні мікроавтобуси кожні 15 хвилин за двома маршрутами: по Чокані (10:10–22:15) і Стара Пошта — Ришкани (10:00–22:15), щодня. Маршрути й зупинки опубліковані на port.md. Власним авто — паркінг понад 1000 місць.',
      'Склад магазинів змінюється: щось відкривається, щось закривається. Актуальний список — на port.md, а графік роботи окремих магазинів інколи відрізняється від загального (наприклад, BIZU працює до 21:00).',
    ],
    category: 'shopping_centers',
    placeSlugs: ['port-mall-chisinau', 'mcdonalds-port-mall'],
    keywords: [
      'Port Mall Кишинів',
      'Port Mall магазини',
      'Port Mall які магазини',
      'Port Mall фудкорт',
      'Port Mall кінотеатр Happy Cinema',
      'Port Mall ковзанка',
      'торговий центр Чокана',
    ],
    image: '/images/articles/ilustratie-port-mall.jpg',
    publishedAt: '2026-12-27',
    i18n: {
      ru: {
        title: 'Port Mall в Кишинёве: какие там магазины, рестораны и развлечения',
        seoTitle: 'Port Mall Кишинёв: магазины, кинотеатр, фудкорт',
        excerpt:
          'Что есть в Port Mall на Чеканах: магазины по этажам, фудкорт, кинотеатр, Adventica, каток и бесплатные маршрутки. По каталогу сайта port.md.',
        keywords: [
          'Port Mall Кишинёв',
          'Port Mall магазины',
          'Port Mall какие магазины',
          'Порт Молл Кишинёв магазины',
          'Port Mall фудкорт',
          'Port Mall кинотеатр Happy Cinema',
          'Port Mall каток',
          'торговый центр Чеканы',
        ],
        body: [
          'Port Mall — торговый центр в секторе Чеканы (str. Mihail Sadoveanu 42/6), открыт ежедневно с 10:00 до 22:00. Сам центр называет себя крупнейшим в стране: по его данным, торговая площадь составляет 32 000 м², парковка рассчитана более чем на 1000 мест, а проектная посещаемость — около 15 тысяч человек в день. Ниже — что внутри по каталогу на официальном сайте port.md; данные сверены 27 декабря 2026 года.',
          'Сколько здесь магазинов, точно сказать трудно. Каталог на сайте показывает 75 брендов и сервисов на этажах от нулевого до четвёртого, а в разделе «О нас» центр говорит о более чем 250 брендах, так что каталог, похоже, неполный. Если едете за конкретным магазином, лучше спросить в инфоцентре: +373 22 602 603.',
          'Одежда и обувь. На первом этаже — LC Waikiki, KOTON, NEW YORKER и NEXT, бельё Intimissimi, трикотаж и пляжная одежда Calzedonia, женская обувь и сумки ANNA CORI. На втором — итальянский мультибренд UPIM, мужской BIZU, мультибренд DRESSCODE, джинсовый ARIDON, BUGATTI FASHION, обувь FLO, ORIGIN (официальный дистрибьютор Geox, Clarks, Birkenstock и других) и SKECHERS. На третьем — Sinsay, сеть AZART, NL Colection и Tagaer Family (бельё и пижамы).',
          'Спорт. Adidas Factory Store на третьем этаже занимает более 700 м². Рядом — MULTISPORT (New Balance, Mizuno, Under Armour и другие бренды), а на первом этаже — InStreet с Puma, Reebok и Lotto.',
          'Для детей. LULU продаёт игрушки (Lego, Mattel, Hasbro), MAMICO — товары для мам и малышей: одежду, коляски, автокресла. Есть итальянская детская одежда Blukids, а обувь для детей — в ORIGIN KIDS и PAPUKI. Отдельно — развлекательный центр Adventica, о нём ниже.',
          'Красота и уход. На первом этаже собрано больше всего: Cosmetic Shop, My Skin (корейская косметика), INGLOT, Vizaje-Nica, Beauty Factory, Aroma Space и Lilos. На втором — VIORICA (натуральная косметика), на третьем — Organic Shop, а на четвёртом — салон и магазин профессионального ухода за волосами Gloss Beauty Studio.',
          'Дом, техника, книги. JYSK, Home&you и Global Store — на втором этаже, там же ENTER (техника и гаджеты). На первом — iSpace, официальный партнёр Apple. На третьем — книжный Cărturești, Crafti (канцелярия и товары для творчества) и KAWAII CAT с подарками, сумками и аксессуарами.',
          'Продукты и сервисы. На первом этаже — дискаунтер LOCAL, магазин сыров и вина Istorii cu Cașcaval, гипераптека DITA, отделение Victoriabank, химчистка AKURATTI и ювелирные PARADIS и Kuki. Восточные сладости, сухофрукты и орехи — в Maestro Delice and Nuts на четвёртом. Автомойка Wash Me работает рядом с центром.',
          'Где поесть. Кофе Tucano Coffee найдёте на первом этаже. На четвёртом — McDonald’s, Andy’s Express, азиатский CHIN CHIN, итальянский PARMIGIANO, суши Takumi, уличная еда UNOTORO и Ciao Cacao. По словам центра, фудкорт рассчитан на 500 мест, а в нём есть галерея современного искусства.',
          'Развлечения. На четвёртом этаже — кинотеатр Happy Cinema: четыре зала, среди них VIP, и 3D-проекция. Здесь же Adventica — развлекательный центр для всей семьи свыше 2500 м², где с детьми могут играть и родители. Зимой центр открыл каток Port Patine: по его словам, самый большой и современный в стране; расписание и цены — на port.md. Для больших событий есть открытая площадка более 1000 м².',
          'Как добраться. Центр пишет о бесплатных микроавтобусах каждые 15 минут по двум маршрутам: по Чеканам (10:10–22:15) и Старая Почта — Рышкановка (10:00–22:15), ежедневно. Маршруты и остановки опубликованы на port.md. На своей машине — парковка более чем на 1000 мест.',
          'Состав магазинов меняется: что-то открывается, что-то закрывается. Актуальный список — на port.md, а график работы отдельных магазинов иногда отличается от общего (например, BIZU работает до 21:00).',
        ],
      },
      ro: {
        title: 'Port Mall la Chișinău: ce magazine, restaurante și distracții găsești',
        seoTitle: 'Port Mall Chișinău: magazine, cinema, food court',
        excerpt:
          'Ce găsești în Port Mall din Ciocana: magazine pe etaje, food court, cinema, Adventica, patinoar și microbuze gratuite. După catalogul de pe port.md.',
        keywords: [
          'Port Mall Chișinău',
          'Port Mall magazine',
          'Port Mall ce magazine sunt',
          'Port Mall food court',
          'Port Mall cinema Happy Cinema',
          'Port Mall patinoar',
          'centru comercial Ciocana',
        ],
        body: [
          'Port Mall este un centru comercial din sectorul Ciocana (str. Mihail Sadoveanu 42/6), deschis zilnic între 10:00 și 22:00. Centrul se prezintă drept cel mai mare din țară: după datele lui, suprafața comercială este de 32 000 m², parcarea are peste 1000 de locuri, iar numărul de vizitatori proiectat este de circa 15 mii pe zi. Mai jos — ce se află înăuntru, după catalogul de pe site-ul oficial port.md; datele au fost verificate pe 27 decembrie 2026.',
          'Câte magazine sunt exact, e greu de spus. Catalogul de pe site arată 75 de branduri și servicii, de la etajul zero până la etajul 4, iar în secțiunea „Despre noi” centrul vorbește despre peste 250 de branduri, deci catalogul pare incomplet. Dacă mergi după un anumit magazin, mai bine întreabă la infocentru: +373 22 602 603.',
          'Haine și încălțăminte. La etajul 1 sunt LC Waikiki, KOTON, NEW YORKER și NEXT, lenjeria Intimissimi, tricotajele și moda de plajă Calzedonia, încălțămintea și gențile de damă ANNA CORI. La etajul 2 — multibrandul italian UPIM, BIZU pentru bărbați, multibrandul DRESSCODE, ARIDON (denim), BUGATTI FASHION, încălțăminte FLO, ORIGIN (distribuitor oficial Geox, Clarks, Birkenstock și altele) și SKECHERS. La etajul 3 — Sinsay, rețeaua AZART, NL Colection și Tagaer Family (lenjerie și pijamale).',
          'Sport. Adidas Factory Store, la etajul 3, ocupă peste 700 m². Alături este MULTISPORT (New Balance, Mizuno, Under Armour și alte branduri), iar la etajul 1 — InStreet, cu Puma, Reebok și Lotto.',
          'Pentru copii. LULU vinde jucării (Lego, Mattel, Hasbro), MAMICO — produse pentru mame și bebeluși: haine, cărucioare, scaune auto. Există hăinuțe italiene Blukids, iar încălțămintea pentru copii se găsește la ORIGIN KIDS și PAPUKI. Separat — centrul de distracții Adventica, despre care scriem mai jos.',
          'Frumusețe și îngrijire. Cele mai multe sunt la etajul 1: Cosmetic Shop, My Skin (cosmetice coreene), INGLOT, Vizaje-Nica, Beauty Factory, Aroma Space și Lilos. La etajul 2 — VIORICA (cosmetice naturale), la etajul 3 — Organic Shop, iar la etajul 4 — salonul și magazinul de îngrijire profesională a părului Gloss Beauty Studio.',
          'Casă, tehnică, cărți. JYSK, Home&you și Global Store sunt la etajul 2, la fel ca ENTER (electronice și gadgeturi). La etajul 1 — iSpace, partener oficial Apple. La etajul 3 — librăria Cărturești, Crafti (papetărie și articole pentru creație) și KAWAII CAT, cu cadouri, genți și accesorii.',
          'Alimente și servicii. La etajul 1 sunt discounterul LOCAL, magazinul de brânzeturi și vin Istorii cu Cașcaval, hiperfarmacia DITA, o sucursală Victoriabank, curățătoria AKURATTI și bijuteriile PARADIS și Kuki. Dulciuri orientale, fructe uscate și nuci — la Maestro Delice and Nuts, etajul 4. Spălătoria auto Wash Me funcționează lângă centru.',
          'Unde mănânci. Cafeaua Tucano Coffee o găsești la etajul 1. La etajul 4 — McDonald’s, Andy’s Express, asiaticul CHIN CHIN, italianul PARMIGIANO, sushi Takumi, street food UNOTORO și Ciao Cacao. Potrivit centrului, food court-ul are 500 de locuri și include o galerie de artă contemporană.',
          'Distracții. La etajul 4 este cinematograful Happy Cinema: patru săli, printre care una VIP, și proiecție 3D. Tot aici — Adventica, centru de distracții pentru toată familia, de peste 2500 m², unde pot să se joace și părinții. Iarna, centrul a deschis patinoarul Port Patine: după spusele lui, cel mai mare și mai modern din țară; programul și prețurile sunt pe port.md. Pentru evenimente mari există un spațiu în aer liber de peste 1000 m².',
          'Cum ajungi. Centrul scrie despre microbuze gratuite la fiecare 15 minute, pe două rute: prin Ciocana (10:10–22:15) și Poșta Veche — Râșcani (10:00–22:15), zilnic. Rutele și stațiile sunt publicate pe port.md. Cu mașina — parcare cu peste 1000 de locuri.',
          'Lista magazinelor se schimbă: unele se deschid, altele se închid. Lista actuală este pe port.md, iar programul unor magazine diferă uneori de cel general (de exemplu, BIZU lucrează până la 21:00).',
        ],
      },
    },
  },
];
