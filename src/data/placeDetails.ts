/**
 * The longer description shown under the short one on a place's own page.
 *
 * Kept apart from the catalogue because it is only needed once a card is open:
 * the browser loads this file on demand, while the prerendered page carries the
 * text for search engines. Facts come from the venue's own site, Wikipedia or
 * the catalogue; where something is not confirmed, the text says so.
 */
import type { Locale } from '../i18n/types';

export const PLACE_DETAILS: Record<string, Record<Locale, string>> = {
  'tucano-coffee-brasil': {
    uk: "Tucano — молдовська мережа, яка виросла в міжнародну: за її даними, відкрито понад 60 закладів у кількох країнах. Каву обсмажують на власному виробництві, лише 100% арабіка, а чізкейки готують самі за власними рецептами. Поруч пішохідна вулиця Євгена Доги, тож після роботи є де пройтися.",
    ru: "Tucano — молдавская сеть, которая выросла в международную: по её данным, открыто более 60 заведений в нескольких странах. Кофе обжаривают на собственном производстве, только 100% арабика, а чизкейки готовят сами по собственным рецептам. Рядом пешеходная улица Евгения Доги, так что после работы есть где пройтись.",
    ro: "Tucano e o rețea moldovenească devenită internațională: potrivit datelor ei, are peste 60 de localuri în mai multe țări. Cafeaua se prăjește în propria fabrică, doar 100% arabica, iar cheesecake-urile se fac în casă, după rețete proprii. Alături e strada pietonală Eugen Doga, bună pentru o plimbare după lucru.",
  },
  'parcul-dendrariu-chisinau': {
    uk: "Парк заклали 1973 року на місці колишнього Ботанічного саду Академії наук. Сьогодні це майже 78 гектарів і понад 1000 видів та форм дерев і кущів. Вхід платний: 10 леїв для дорослих, 5 для школярів і студентів, діти до 7 років — безкоштовно; паркування — 10 леїв. Якщо бігаєте чи гуляєте часто, вигідніший місячний абонемент за 150 леїв.",
    ru: "Парк заложили в 1973 году на месте бывшего Ботанического сада Академии наук. Сегодня это почти 78 гектаров и более 1000 видов и форм деревьев и кустарников. Вход платный: 10 леев для взрослых, 5 для школьников и студентов, дети до 7 лет — бесплатно; парковка — 10 леев. Если бегаете или гуляете часто, выгоднее месячный абонемент за 150 леев.",
    ro: "Parcul a fost fondat în 1973 pe locul fostei Grădini Botanice a Academiei de Științe. Astăzi are aproape 78 de hectare și peste 1000 de specii și forme de plante lemnoase. Intrarea costă 10 lei pentru adulți și 5 lei pentru elevi și studenți, copiii până la 7 ani intră gratuit; parcarea — 10 lei. Dacă vii des, e mai avantajos abonamentul lunar de 150 de lei.",
  },
  'biblioteca-nationala-chisinau': {
    uk: "Історія бібліотеки почалася 22 серпня 1832 року з губернської публічної бібліотеки Бессарабії. Сьогодні вона зберігає писемну спадщину країни й входить до Європейської цифрової бібліотеки. Користуватися фондами може кожен від 14 років. Поруч два великі музеї — історії та мистецтв, тож день на вулиці 31 серпня легко скласти самому.",
    ru: "История библиотеки началась 22 августа 1832 года с губернской публичной библиотеки Бессарабии. Сегодня она хранит письменное наследие страны и входит в Европейскую цифровую библиотеку. Пользоваться фондами может каждый от 14 лет. Рядом два больших музея — истории и искусств, так что день на улице 31 августа легко составить самому.",
    ro: "Istoria bibliotecii începe la 22 august 1832, cu Biblioteca Publică Gubernială a Basarabiei. Astăzi păstrează patrimoniul scris al țării și face parte din Biblioteca Digitală Europeană. Colecțiile sunt accesibile oricui a împlinit 14 ani. Alături sunt două muzee mari — de istorie și de artă —, deci o zi pe strada 31 August se planifică ușor.",
  },
  'gradina-botanica-chisinau': {
    uk: "Це не просто парк, а науковий інститут імені Александру Чоботару, заснований 1 вересня 1950 року: тут досліджують і зберігають рослини. Територія велика, тож закладіть щонайменше дві години й візьміть воду. Зоопарк неподалік, їх зручно поєднати в один день. Вівторок — вихідний.",
    ru: "Это не просто парк, а научный институт имени Александру Чоботару, основанный 1 сентября 1950 года: здесь изучают и сохраняют растения. Территория большая, поэтому заложите минимум два часа и возьмите воду. Зоопарк неподалёку, их удобно совместить в один день. Вторник — выходной.",
    ro: "Nu e doar un parc, ci institutul științific „Alexandru Ciubotaru”, fondat la 1 septembrie 1950: aici plantele se cercetează și se păstrează. Teritoriul e mare, așa că rezervă cel puțin două ore și ia apă. Grădina Zoologică nu e departe, deci le poți combina într-o zi. Marțea e zi liberă.",
  },
  'creme-de-la-creme-chisinau': {
    uk: "Бістро стоїть за кілька кроків від пішохідної вулиці Євгена Доги, тож столик на терасі — це ще й місце, звідки добре спостерігати за містом. Рівень цін тут вищий за середній, тому заклад радше для неспішного сніданку чи побачення, ніж для кави на ходу. У вихідні зранку краще приходити раніше.",
    ru: "Бистро стоит в нескольких шагах от пешеходной улицы Евгения Доги, так что столик на террасе — это ещё и место, откуда хорошо наблюдать за городом. Уровень цен здесь выше среднего, поэтому заведение скорее для неспешного завтрака или свидания, чем для кофе на ходу. В выходные утром лучше приходить пораньше.",
    ro: "Bistroul e la câțiva pași de strada pietonală Eugen Doga, deci o masă pe terasă e și un loc bun de privit orașul. Prețurile sunt peste medie, așa că localul e mai degrabă pentru un mic dejun fără grabă sau o întâlnire decât pentru o cafea din mers. În weekend, dimineața, e mai bine să vii devreme.",
  },
  'coffee-molka-chisinau': {
    uk: "Кавʼярня називає себе маленьким музеєм кави: у залі стоять старовинні кавомолки, а рецепти відсилають до історії міста. Кава «по-пушкінськи» — купаж ефіопської та бразильської арабіки, до якого подають воду й пастилу. За даними закладу, у меню понад 40 напоїв; тут також проводять концерти, ярмарки й дитячі вистави.",
    ru: "Кофейня называет себя маленьким музеем кофе: в зале стоят старинные кофемолки, а рецепты отсылают к истории города. Кофе «по-пушкински» — купаж эфиопской и бразильской арабики, к которому подают воду и пастилу. По данным заведения, в меню более 40 напитков; здесь также проводят концерты, ярмарки и детские представления.",
    ro: "Cafeneaua se prezintă ca un mic muzeu al cafelei: în sală stau râșnițe vechi, iar rețetele trimit la istoria orașului. Cafeaua „à la Pușkin” e un amestec de arabica din Etiopia și Brazilia, servit cu apă și pastilă. Potrivit localului, meniul are peste 40 de băuturi; aici se țin și concerte, târguri și spectacole pentru copii.",
  },
  'rozmarin-urban-cafe': {
    uk: "Кафе на початку бульвару, далі від найлюднішої частини центру, тож тут спокійніше, ніж біля Соборного парку. Працює щодня з 09:00 до 22:00, є Wi-Fi — підходить і для бранчу, і для вечері без поспіху. Поруч сквер «Букурія» з новими лавками й велодоріжкою.",
    ru: "Кафе на бульваре, дальше от самой людной части центра, поэтому здесь спокойнее, чем у Соборного парка. Работает ежедневно с 09:00 до 22:00, есть Wi-Fi — подходит и для бранча, и для ужина без спешки. Рядом сквер «Букурия» с новыми лавками и велодорожкой.",
    ro: "O cafenea pe bulevard, mai departe de partea cea mai aglomerată a centrului, deci e mai liniște decât lângă Scuarul Catedralei. Lucrează zilnic între 09:00 și 22:00, are Wi-Fi — bună și pentru brunch, și pentru o cină fără grabă. În apropiere e scuarul „Bucuria”, cu bănci noi și pistă de biciclete.",
  },
  'la-placinte-chisinau': {
    uk: "Класичне перше знайомство з молдовською кухнею: плацинда з бринзою, зама (кислуватий курячий суп із локшиною) і мамалига. Страви в меню коштують від 60 до 300 леїв, сніданки теж є. Для родин тут працює дитяча кімната, влітку відкрита тераса, для великих компаній проводять бенкети. Їжу можна замовити й з доставкою.",
    ru: "Классическое первое знакомство с молдавской кухней: плацинда с брынзой, зама (кисловатый куриный суп с лапшой) и мамалыга. Блюда в меню стоят от 60 до 300 леев, завтраки тоже есть. Для семей работает детская комната, летом открыта терраса, для больших компаний проводят банкеты. Еду можно заказать и с доставкой.",
    ro: "Prima întâlnire clasică cu bucătăria moldovenească: plăcintă cu brânză, zeamă și mămăligă. Preparatele din meniu costă între 60 și 300 de lei, există și mic dejun. Pentru familii e cameră de joacă, vara se deschide terasa, iar pentru grupuri mari se organizează banchete. Se poate comanda și cu livrare.",
  },
  'fuior-gourmet-chisinau': {
    uk: "Тут зручно планувати особливий вечір: столик бронюють заздалегідь, а страви в меню коштують від 65 до 420 леїв. Поруч Російський драматичний театр імені Чехова й торговий центр Sun City, до Соборного парку — кілька хвилин пішки. Ресторан відчиняється об 11:00, тож підходить і для ділового обіду.",
    ru: "Здесь удобно планировать особенный вечер: столик бронируют заранее, а блюда в меню стоят от 65 до 420 леев. Рядом Русский драматический театр имени Чехова и торговый центр Sun City, до Соборного парка — несколько минут пешком. Ресторан открывается в 11:00, поэтому подходит и для делового обеда.",
    ro: "E un loc bun pentru o seară specială: masa se rezervă din timp, iar preparatele din meniu costă între 65 și 420 de lei. În apropiere sunt Teatrul Dramatic Rus „A. P. Cehov” și centrul comercial Sun City, iar Scuarul Catedralei e la câteva minute pe jos. Restaurantul se deschide la 11:00, deci merge și pentru un prânz de afaceri.",
  },
  'parcul-valea-morilor-chisinau': {
    uk: "Парк заснували 1950 року за проєктом під керівництвом архітектора Роберта Курца; спочатку він займав близько 114 гектарів, а озеро — 34. У парк ведуть чотири входи, найефектніший — згори, сходами. Коло біля озера підійде для бігу чи велосипеда, а на заході сонця сюди йдуть із фотоапаратом. Каву дорогою можна взяти у FILIN Espresso Bar.",
    ru: "Парк основали в 1950 году по проекту под руководством архитектора Роберта Курца; изначально он занимал около 114 гектаров, а озеро — 34. В парк ведут четыре входа, самый эффектный — сверху, по лестнице. Круг у озера подойдёт для бега или велосипеда, а на закате сюда идут с фотоаппаратом. Кофе по дороге можно взять в FILIN Espresso Bar.",
    ro: "Parcul a fost înființat în 1950, după un proiect elaborat sub conducerea arhitectului Robert Kurz; inițial avea circa 114 hectare, iar lacul — 34. Sunt patru intrări, cea mai spectaculoasă fiind de sus, pe scări. Turul lacului e bun pentru alergare sau bicicletă, iar la apus se vine cu aparatul foto. Cafeaua o poți lua pe drum de la FILIN Espresso Bar.",
  },
  'strada-eugen-doga-chisinau': {
    uk: "Вулиця сполучає Columna і Constantin Tănase. До 2015 року вона носила імʼя Александру Діордіце, а тепер названа на честь композитора Євгена Доги (1937–2025), автора вальсу з фільму «Мій ласкавий і ніжний звір». Шукайте скульптури просто на бруківці та ряд сувенірів під деревами. Поруч бістро Creme de la Creme і ресторан Tiflis.",
    ru: "Улица соединяет Columna и Constantin Tănase. До 2015 года она носила имя Александру Диордицэ, а теперь названа в честь композитора Евгения Доги (1937–2025), автора вальса из фильма «Мой ласковый и нежный зверь». Ищите скульптуры прямо на брусчатке и ряд сувениров под деревьями. Рядом бистро Creme de la Creme и ресторан Tiflis.",
    ro: "Strada leagă Columna de Constantin Tănase. Până în 2015 purta numele lui Alexandru Diordiță, iar acum pe cel al compozitorului Eugen Doga (1937–2025), autorul valsului din filmul „Gingașa și tandra mea fiară”. Caută sculpturile chiar pe pavaj și rândul de suveniruri sub copaci. Alături sunt bistroul Creme de la Creme și restaurantul Tiflis.",
  },
  'valea-trandafirilor-chisinau': {
    uk: "Парк облаштували 1968 року й відкрили наступного на пагорбі, де раніше вирощували троянди, — звідси й назва. Він займає 148 гектарів, із них 9 — вода. Є пляжі, дитячі та спортивні майданчики, тож місця вистачає і бігунам, і родинам. Поруч сад метеликів Befly Garden і ресторан Vatra Veche.",
    ru: "Парк обустроили в 1968 году и открыли в следующем на холме, где раньше выращивали розы, — отсюда и название. Он занимает 148 гектаров, из них 9 — вода. Есть пляжи, детские и спортивные площадки, так что места хватает и бегунам, и семьям. Рядом сад бабочек Befly Garden и ресторан Vatra Veche.",
    ro: "Parcul a fost amenajat în 1968 și inaugurat în anul următor, pe un deal cultivat cândva cu trandafiri — de aici și numele. Are 148 de hectare, dintre care 9 de apă. Sunt plaje, terenuri pentru copii și de sport, deci e loc și pentru alergători, și pentru familii. Alături sunt grădina cu fluturi Befly Garden și restaurantul Vatra Veche.",
  },
  'muzeul-national-de-istorie-chisinau': {
    uk: "Музей створили 1 грудня 1983 року, а перед входом стоїть Капітолійська вовчиця з Ромулом і Ремом — популярне місце для фото. Квиток коштує 50 леїв для дорослих, 20 для студентів і пенсіонерів, 10 для школярів. Крім постійної експозиції, тут регулярно відкривають тимчасові виставки. Улітку музей працює до 18:00, взимку до 17:00. На огляд закладіть півтори-дві години.",
    ru: "Музей создали 1 декабря 1983 года, а перед входом стоит Капитолийская волчица с Ромулом и Ремом — популярное место для фото. Билет стоит 50 леев для взрослых, 20 для студентов и пенсионеров, 10 для школьников. Кроме постоянной экспозиции, здесь регулярно открывают временные выставки. Летом музей работает до 18:00, зимой до 17:00. На осмотр заложите полтора-два часа.",
    ro: "Muzeul a fost creat la 1 decembrie 1983, iar la intrare stă Lupoaica cu Romulus și Remus, un loc popular pentru fotografii. Biletul costă 50 de lei pentru adulți, 20 pentru studenți și pensionari, 10 pentru elevi. Pe lângă expoziția permanentă, se deschid regulat expoziții temporare. Vara muzeul e deschis până la 18:00, iarna până la 17:00. Rezervă o oră și jumătate — două.",
  },
  'gradina-publica-stefan-cel-mare': {
    uk: "Парк займає близько 7 гектарів, тут росте пів сотні порід дерев, деяким акаціям і шовковицям понад 130 років. Біля входу стоїть памʼятник Штефану чел Маре роботи Александру Племеделе (1928). На Алеї класиків, відкритій 1958 року, 28 бюстів, а в її кінці — погруддя Пушкіна 1885 року. Місцеві звуть його «парком закоханих».",
    ru: "Парк занимает около 7 гектаров, здесь растёт полсотни пород деревьев, некоторым акациям и шелковицам больше 130 лет. У входа стоит памятник Штефану чел Маре работы Александру Плэмэдялэ (1928). На Аллее классиков, созданной в 1958 году, 28 бюстов, а в её конце — бюст Пушкина 1885 года. Местные зовут его «парком влюблённых».",
    ro: "Parcul are circa 7 hectare și 50 de specii de arbori, unii salcâmi și duzi având peste 130 de ani. La intrare e monumentul lui Ștefan cel Mare, operă a lui Alexandru Plămădeală (1928). Pe Aleea Clasicilor, creată în 1958, sunt 28 de busturi, iar la capătul ei — bustul lui Pușkin din 1885. Localnicii îl numesc „parcul îndrăgostiților”.",
  },
  'gradina-catedralei': {
    uk: "Парк заклали 1836 року разом із Кафедральним собором, тож це один із найстаріших куточків міста. Тут часто проводять ярмарки та міські події. Зручний початок маршруту: через бульвар — площа Великих національних зборів, а пішохідна вулиця Євгена Доги й центральний парк — за кілька хвилин.",
    ru: "Парк заложили в 1836 году вместе с Кафедральным собором, так что это один из старейших уголков города. Здесь часто проводят ярмарки и городские праздники. Удобное начало маршрута: через бульвар — площадь Великого национального собрания, а пешеходная улица Евгения Доги и центральный парк — в нескольких минутах.",
    ro: "Parcul a fost fondat în 1836, odată cu Catedrala Mitropolitană, fiind unul dintre cele mai vechi din oraș. Aici se organizează adesea târguri și evenimente. E un început comod de traseu: alături e Piața Marii Adunări Naționale, iar strada pietonală Eugen Doga și Grădina Publică sunt la câteva minute.",
  },
  'scuarul-mateevici': {
    uk: "Алексей Матеєвич — священник і поет, автор вірша «Limba noastră», який став гімном Молдови. Від скверу зручно продовжити маршрут: поруч музей етнографії, а далі — парк Валя Морілор з озером. Для любителів стріт-арту недалеко мурал Dolos на вулиці Сергія Лазо.",
    ru: "Алексей Матеевич — священник и поэт, автор стихотворения «Limba noastră», ставшего гимном Молдовы. От сквера удобно продолжить маршрут: рядом музей этнографии, а дальше — парк Валя Морилор с озером. Для любителей стрит-арта недалеко мурал Dolos на улице Серджиу Лазо.",
    ro: "Alexei Mateevici a fost preot și poet, autorul poeziei „Limba noastră”, devenită imnul Moldovei. Din scuar traseul se continuă ușor: aproape e Muzeul de Etnografie, iar mai departe — parcul Valea Morilor cu lacul. Pentru iubitorii de street art, nu departe e murala Dolos de pe strada Serghei Lazo.",
  },
  'parcul-la-izvor': {
    uk: "Назва означає «біля джерела». Озера йдуть одне за одним, тож можна пройти коротке коло біля першого або довгий маршрут уздовж усіх. У парку є стадіон для пляжного футболу, відкритий 2020 року Федерацією футболу Молдови за участі ФІФА. Перекусити можна недалеко, у McDonald's Zity.",
    ru: "Название означает «у родника». Озёра идут одно за другим, так что можно пройти короткий круг у первого или длинный маршрут вдоль всех. В парке есть стадион для пляжного футбола, открытый в 2020 году Федерацией футбола Молдовы при участии ФИФА. Перекусить можно недалеко, в McDonald's Zity.",
    ro: "Lacurile se înșiră unul după altul, deci poți face un tur scurt în jurul primului sau un traseu lung de-a lungul tuturor. În parc e un stadion de fotbal pe plajă, inaugurat în 2020 de Federația Moldovenească de Fotbal cu sprijinul FIFA. De gustat ceva găsești nu departe, la McDonald's Zity.",
  },
  'padurea-parc-riscani': {
    uk: "Сюди приходять по ліс, а не по атракціони. Узимку не виходьте на лід озера: ніхто не гарантує його міцності, особливо після відлиги. Улітку візьміть воду й засіб від комах. Найближчі місця поїсти — Torro Grill (у будні) та цілодобове Café Mon Ami.",
    ru: "Сюда приходят за лесом, а не за аттракционами. Зимой не выходите на лёд озера: никто не гарантирует его прочность, особенно после оттепели. Летом возьмите воду и средство от насекомых. Ближайшие места поесть — Torro Grill (в будни) и круглосуточное Café Mon Ami.",
    ro: "Aici se vine pentru pădure, nu pentru atracții. Iarna nu ieși pe gheața lacului: nimeni nu-i garantează rezistența, mai ales după dezgheț. Vara ia apă și un produs contra insectelor. Cele mai apropiate locuri unde poți mânca sunt Torro Grill (în zilele lucrătoare) și Café Mon Ami, non-stop.",
  },
  'dealul-riscanovca': {
    uk: "Найкращий час — за пів години до заходу сонця: спершу видно далечінь, потім загоряються вікна. Під ногами ґрунт, після дощу він слизький, тож взуття беріть зручне. Увечері краще приходити не самому і взяти ліхтарик. Повечеряти можна в Don Cezar на Думітру Ришкану: він працює до 03:00.",
    ru: "Лучшее время — за полчаса до захода солнца: сначала видно даль, потом зажигаются окна. Рассчитывайте на грунт под ногами, после дождя он скользкий, поэтому обувь берите удобную. Вечером лучше приходить не одному и взять фонарик. Поужинать можно в Don Cezar на Думитру Рышкану: он работает до 03:00.",
    ro: "Cel mai bun moment e cu jumătate de oră înainte de apus: întâi se vede departe, apoi se aprind ferestrele. Pe pământ, după ploaie, e alunecos, așa că ia încălțăminte comodă. Seara e mai bine să nu vii singur și să ai o lanternă. Cina o poți lua la Don Cezar de pe Dumitru Rîșcanu, deschis până la 03:00.",
  },
  'loc-romantic-telecentru': {
    uk: "Перевірте час заходу сонця й приходьте хвилин за тридцять: найгарніше світло саме перед ним. Назад іти доведеться в темряві, тож зарядіть телефон або візьміть ліхтарик. Кава недалеко — у цілодобовому FILIN Espresso Bar. Для довшого маршруту додайте лісопарк Скіноаса.",
    ru: "Проверьте время захода солнца и приходите минут за тридцать: самый красивый свет именно перед ним. Назад идти придётся в темноте, поэтому зарядите телефон или возьмите фонарик. Кофе недалеко — в круглосуточном FILIN Espresso Bar. Для более длинного маршрута добавьте лесопарк Скиноаса.",
    ro: "Verifică ora apusului și vino cu vreo treizeci de minute înainte: lumina cea mai frumoasă e chiar atunci. Înapoi vei merge pe întuneric, așa că încarcă telefonul sau ia o lanternă. Cafea găsești nu departe, la FILIN Espresso Bar, non-stop. Pentru un traseu mai lung adaugă pădurea-parc Schinoasa.",
  },
  'insulele-basmelor': {
    uk: "Парк зручний для короткої прогулянки з дитиною: казкові фігури тут працюють як маршрут, від однієї до іншої. Фотографувати краще зранку або ближче до вечора, коли світло мʼякше. Випічку на перекус можна взяти в DaviDan (у будні), а довшу прогулянку продовжити в парку Ла Ізвор.",
    ru: "Парк удобен для короткой прогулки с ребёнком: сказочные фигуры здесь работают как маршрут, от одной к другой. Фотографировать лучше утром или ближе к вечеру, когда свет мягче. Выпечку на перекус можно взять в DaviDan (в будни), а более длинную прогулку продолжить в парке Ла Извор.",
    ro: "Parcul e potrivit pentru o plimbare scurtă cu copilul: figurile din povești funcționează ca un traseu, de la una la alta. De fotografiat e mai bine dimineața sau spre seară, când lumina e mai blândă. Patiserie pentru gustare găsești la DaviDan (în zilele lucrătoare), iar o plimbare mai lungă poți face în parcul La Izvor.",
  },
  'padurea-parc-schinoasa': {
    uk: "Це саме ліс, а не доглянутий парк: приходьте вдень і в зручному взутті, воду беріть із собою. Після дощу ґрунтові доріжки розкисають. Недалеко «Loc Romantic»: логічно погуляти в тіні, а потім вийти на схил до заходу сонця.",
    ru: "Это именно лес, а не ухоженный парк: приходите днём и в удобной обуви, воду берите с собой. После дождя грунтовые дорожки раскисают. Недалеко «Loc Romantic»: логично погулять в тени, а потом выйти на склон к закату.",
    ro: "E chiar pădure, nu un parc îngrijit: vino ziua, cu încălțăminte comodă și apă la tine. După ploaie, potecile de pământ se înmoaie. Nu departe e „Loc Romantic”: firesc e să te plimbi la umbră, apoi să ieși pe pantă la apus.",
  },
  'biblioteca-hasdeu': {
    uk: "Бібліотеку відкрили 19 жовтня 1877 року як міську. Нині це ціла мережа філій: у нашому каталозі є ще «Onisifor Ghibu» й «Adam Mickiewicz». Крім читання, тут постійно проходять презентації книжок, лекції та зустрічі, є окремі послуги для людей від 60 років. Афіша — на сайті hasdeu.md.",
    ru: "Библиотеку открыли 19 октября 1877 года как городскую. Сейчас это целая сеть филиалов: в нашем каталоге есть ещё «Onisifor Ghibu» и «Adam Mickiewicz». Кроме чтения, здесь постоянно проходят презентации книг, лекции и встречи, есть отдельные программы для людей от 60 лет. Афиша — на сайте hasdeu.md.",
    ro: "Biblioteca a fost inaugurată la 19 octombrie 1877 ca bibliotecă orășenească. Azi e o rețea întreagă de filiale: în catalogul nostru mai sunt „Onisifor Ghibu” și „Adam Mickiewicz”. Pe lângă lectură, aici au loc constant lansări de carte, prelegeri și întâlniri, există servicii separate pentru adulții de 60+. Agenda e pe hasdeu.md.",
  },
  'biblioteca-adam-mickiewicz': {
    uk: "Бібліотека носить імʼя польського поета-романтика й стоїть на вулиці Леха Качинського, тож польський слід тут подвійний. Гарна адреса для тих, хто вчить польську або шукає книжки цією мовою. За перервою далеко йти не треба: поруч Café TRM, відчинене в будні до 18:00.",
    ru: "Библиотека носит имя польского поэта-романтика и стоит на улице Леха Качиньского, так что польский след здесь двойной. Хороший адрес для тех, кто учит польский или ищет книги на этом языке. За перерывом далеко идти не надо: рядом Café TRM, открытое в будни до 18:00.",
    ro: "Biblioteca poartă numele poetului romantic polonez și se află pe strada Lech Kaczyński, deci legătura cu Polonia e dublă. O adresă bună pentru cei care învață poloneza sau caută cărți în această limbă. Pentru pauză nu trebuie să mergi departe: alături e Café TRM, deschisă în zilele lucrătoare până la 18:00.",
  },
  'tucano-coffee-kenya': {
    uk: "Кавʼярні мережі носять назви країн; ця присвячена Кенії. Зерно, чізкейки й підхід ті самі, що в інших закладах Tucano: арабіка з власного обсмажування та десерти за власними рецептами. За тією самою адресою працює ресторан Oliva, тож ділову зустріч легко продовжити обідом.",
    ru: "Кофейни сети носят имена стран; эта посвящена Кении. Зерно, чизкейки и подход те же, что в других заведениях Tucano: арабика собственной обжарки и десерты по собственным рецептам. По тому же адресу работает ресторан Oliva, так что деловую встречу легко продолжить обедом.",
    ro: "Cafenelele rețelei poartă nume de țări; aceasta e dedicată Kenyei. Boabele, cheesecake-urile și abordarea sunt aceleași ca în celelalte localuri Tucano: arabica din prăjitoria proprie și deserturi după rețete proprii. La aceeași adresă e restaurantul Oliva, deci o întâlnire de lucru se poate continua cu un prânz.",
  },
  'cafe-mon-ami': {
    uk: "Заклад у глибині житлового масиву корисний передусім уночі: коли кавʼярні в центрі вже зачинені, тут можна сісти за столик, а не їсти в машині. Інші цілодобові адреси каталогу — Pause Café на Ботаніці та FILIN Espresso Bar на Буюканах.",
    ru: "Заведение в глубине жилого массива полезно прежде всего ночью: когда кофейни в центре уже закрыты, здесь можно сесть за столик, а не есть в машине. Другие круглосуточные адреса каталога — Pause Café на Ботанике и FILIN Espresso Bar на Буюканах.",
    ro: "Localul, aflat într-un cartier de locuințe, e util mai ales noaptea: când cafenelele din centru sunt deja închise, aici te poți așeza la masă, nu să mănânci în mașină. Alte adrese non-stop din catalog sunt Pause Café la Botanica și FILIN Espresso Bar la Buiucani.",
  },
  'la-mamuca-stefan-cel-mare': {
    uk: "У будні відчинено з 09:00 до 20:00, у суботу з 08:00 до 18:00, тож на недільний сніданок сюди не розраховуйте. Класичні начинки плацинди — бринза, картопля й капуста: вона ситна й цілком замінює обід. Якщо хочеться сісти з кавою, поруч Miro Café і Poetry Coffeeshop.",
    ru: "В будни открыто с 09:00 до 20:00, в субботу с 08:00 до 18:00, так что на воскресный завтрак сюда не рассчитывайте. Классические начинки плацинды — брынза, картофель и капуста: она сытная и вполне заменяет обед. Если хочется сесть с кофе, рядом Miro Café и Poetry Coffeeshop.",
    ro: "În zilele lucrătoare e deschis între 09:00 și 20:00, sâmbăta între 08:00 și 18:00, deci nu conta pe el pentru micul dejun de duminică. Umpluturile clasice ale plăcintei sunt brânza, cartofii și varza: e sățioasă și poate înlocui prânzul. Dacă vrei să stai la o cafea, alături sunt Miro Café și Poetry Coffeeshop.",
  },
  'granier-ion-creanga': {
    uk: "Відчиняється о 07:30 щодня, зокрема у вихідні. Зручно взяти круасан дорогою до парку Дендрарій: він на тій самій вулиці Іон Крянге. Увечері пекарня працює до 20:30, але за свіжою випічкою краще приходити зранку.",
    ru: "Открывается в 07:30 ежедневно, в том числе в выходные. Удобно взять круассан по дороге в парк Дендрарий: он на той же улице Ион Крянгэ. Вечером пекарня работает до 20:30, но за свежей выпечкой лучше приходить утром.",
    ro: "Se deschide la 07:30 în fiecare zi, inclusiv în weekend. E comod să iei un croissant în drum spre parcul Dendrariu, aflat pe aceeași stradă Ion Creangă. Seara lucrează până la 20:30, dar pentru patiserie proaspătă e mai bine să vii dimineața.",
  },
  'andys-pizza-moscova': {
    uk: "Крім піци, у меню є сніданки й дитячі страви, ціни — від 55 до 185 леїв. Для родин працює дитяча кімната, біля закладу є парковка й літня тераса. На бульварі Москова поруч кілька кавʼярень, тож по каву після обіду далеко йти не доведеться. Мережа приймає замовлення з доставкою.",
    ru: "Кроме пиццы, в меню есть завтраки и детские блюда, цены — от 55 до 185 леев. Для семей работает детская комната, у заведения есть парковка и летняя терраса. На бульваре Москова рядом несколько кофеен, так что за кофе после обеда далеко идти не придётся. Сеть принимает заказы с доставкой.",
    ro: "Pe lângă pizza, meniul include mic dejun și preparate pentru copii, cu prețuri între 55 și 185 de lei. Pentru familii e cameră de joacă, iar localul are parcare și terasă de vară. Pe bulevardul Moscova sunt câteva cafenele în apropiere pentru o cafea după masă. Rețeaua primește comenzi cu livrare.",
  },
  'citypizza-mircea-cel-batran': {
    uk: "У будні працює з 11:00 до 22:00, у вихідні відчиняється на годину раніше. Позиції в меню коштують від 110 до 400 леїв, є доставка — для спального району це головний формат. Поруч фітнес-клуб Global Fitness і кавʼярня Coffee Point.",
    ru: "В будни работает с 11:00 до 22:00, в выходные открывается на час раньше. Позиции в меню стоят от 110 до 400 леев, есть доставка — для спального района это главный формат. Рядом фитнес-клуб Global Fitness и кофейня Coffee Point.",
    ro: "În zilele lucrătoare e deschis între 11:00 și 22:00, iar în weekend deschide cu o oră mai devreme. Preparatele din meniu costă între 110 și 400 de lei și există livrare — formatul principal într-un cartier de locuințe. Alături sunt clubul Global Fitness și cafeneaua Coffee Point.",
  },
  'torro-burgers-puskin': {
    uk: "Заклад описує себе коротко: крафтове пиво й «брутальна» їжа. Страви в меню — від 54 до 179 леїв, є тераса, Wi-Fi і доставка. У мережі три адреси: крім Пушкіна, 12, на сайті вказані str. Miron Costin 13/1 і str. Trandafirilor 43. До Органного залу й театру Емінеску звідси недалеко, тож зручно повечеряти перед концертом.",
    ru: "Заведение описывает себя коротко: крафтовое пиво и «брутальная» еда. Блюда в меню — от 54 до 179 леев, есть терраса, Wi-Fi и доставка. У сети три адреса: кроме Пушкина, 12, на сайте указаны str. Miron Costin 13/1 и str. Trandafirilor 43. До Органного зала и театра Эминеску отсюда недалеко, удобно поужинать перед концертом.",
    ro: "Localul se descrie scurt: bere artizanală și mâncare „brutală”. Preparatele din meniu costă între 54 și 179 de lei, sunt terasă, Wi-Fi și livrare. Rețeaua are trei adrese: pe lângă Pușkin 12, pe site apar str. Miron Costin 13/1 și str. Trandafirilor 43. Sala cu Orgă și Teatrul Eminescu nu sunt departe, deci e comod pentru o cină înainte de concert.",
  },
  'esushi-dacia': {
    uk: "Мережа називає себе найбільшою в Кишиневі мережею ресторанів із доставкою суші. У меню класичні роли, темпура, запечені роли й великі сети на 24–38 шматочків; окремі позиції коштують від 75 до 330 леїв. Столик можна забронювати, а для корпоративів мережа влаштовує виїзний суші-бар.",
    ru: "Сеть называет себя крупнейшей в Кишинёве сетью ресторанов с доставкой суши. В меню классические роллы, темпура, запечённые роллы и большие сеты на 24–38 кусочков; отдельные позиции стоят от 75 до 330 леев. Столик можно забронировать, а для корпоративов сеть устраивает выездной суши-бар.",
    ro: "Rețeaua se prezintă drept cea mai mare din Chișinău cu livrare de sushi. În meniu sunt rulouri clasice, tempura, rulouri coapte și seturi mari de 24–38 de bucăți; pozițiile separate costă între 75 și 330 de lei. Masa se poate rezerva, iar pentru evenimente corporative rețeaua organizează sushi bar la fața locului.",
  },
  'carmelo-veronica-micle': {
    uk: "Вулиця Вероніки Мікле коротка й спокійна, хоча до бульвару Штефана чел Маре звідси кілька хвилин. Ресторан працює щодня з 10:00 до 23:00. Національний театр «Міхай Емінеску» недалеко, до нього легко дійти пішки, тож це зручний варіант для вечері перед виставою.",
    ru: "Улица Вероники Микле короткая и спокойная, хотя до бульвара Штефана чел Маре отсюда несколько минут. Ресторан работает ежедневно с 10:00 до 23:00. Национальный театр «Михай Эминеску» недалеко, до него легко дойти пешком, поэтому это удобный вариант для ужина перед спектаклем.",
    ro: "Strada Veronica Micle e scurtă și liniștită, deși bulevardul Ștefan cel Mare e la câteva minute. Restaurantul lucrează zilnic între 10:00 și 23:00. Teatrul Național „Mihai Eminescu” nu e departe și se ajunge ușor pe jos, deci e o variantă comodă pentru cină înainte de spectacol.",
  },
  'buffalo-steak-house': {
    uk: "Ресторан на тихішій вулиці Василе Александрі, осторонь головного бульвару. Працює щодня з 11:00 до 23:00, тож підходить і для обіду, і для довгої вечері. Якщо плануєте вино до стейка, приїжджайте на таксі або приходьте пішки з центру.",
    ru: "Ресторан на более тихой улице Василе Александри, в стороне от главного бульвара. Работает ежедневно с 11:00 до 23:00, подходит и для обеда, и для долгого ужина. Если планируете вино к стейку, приезжайте на такси или приходите пешком из центра.",
    ro: "Restaurantul e pe strada mai liniștită Vasile Alecsandri, departe de bulevardul principal. Lucrează zilnic între 11:00 și 23:00, deci merge și pentru prânz, și pentru o cină lungă. Dacă vrei vin la steak, vino cu taxiul sau pe jos din centru.",
  },
  'oliva-verde': {
    uk: "Не плутайте з рестораном Oliva на бульварі Москова: це окремий заклад із вегетаріанським профілем. У залі є кондиціонер і Wi-Fi, літньої тераси немає. Поруч ще одна адреса для тих, хто не їсть мʼяса, — BIOrganic Raw Café на str. Mihai Eminescu 39A.",
    ru: "Не путайте с рестораном Oliva на бульваре Москова: это отдельное заведение с вегетарианским профилем. В зале есть кондиционер и Wi-Fi, летней террасы нет. В центре есть ещё один адрес для тех, кто не ест мяса, — BIOrganic Raw Café на str. Mihai Eminescu 39A.",
    ro: "Nu îl confunda cu restaurantul Oliva de pe bulevardul Moscova: e un local separat, cu profil vegetarian. În sală sunt aer condiționat și Wi-Fi, terasă de vară nu este. În centru mai există o adresă pentru cei care nu mănâncă carne — BIOrganic Raw Café, str. Mihai Eminescu 39A.",
  },
  'the-box-tighina': {
    uk: "Працює щодня з 10:00 до 22:00, тож підійде і для обіду, і для легкої вечері. Основа меню — боули: крупа, овочі та білок в одній мисці, зручно взяти із собою. Поруч меморіальний комплекс «Eternitate» і кавʼярня NEST Specialty Coffee на тій самій вулиці.",
    ru: "Работает ежедневно с 10:00 до 22:00, подойдёт и для обеда, и для лёгкого ужина. Основа меню — боулы: крупа, овощи и белок в одной миске, удобно взять с собой. Рядом мемориальный комплекс «Eternitate» и кофейня NEST Specialty Coffee на той же улице.",
    ro: "Lucrează zilnic între 10:00 și 22:00, deci e bun și pentru prânz, și pentru o cină ușoară. Baza meniului sunt bolurile: cereale, legume și proteine într-un singur vas, comod de luat la pachet. În apropiere sunt complexul memorial „Eternitate” și cafeneaua NEST Specialty Coffee, pe aceeași stradă.",
  },
  'covrigo-zelinski': {
    uk: "Ковриг — це мʼякий бублик із маком, кунжутом або сіллю, у Молдові й Румунії його їдять на ходу замість сніданку. У будні точка працює з 07:30 до 20:00, у вихідні з 08:00 до 19:00. Ковриги найкращі одразу з печі, тож приходити варто в першій половині дня. У закладі є Wi-Fi.",
    ru: "Ковриг — это мягкий бублик с маком, кунжутом или солью, в Молдове и Румынии его едят на ходу вместо завтрака. В будни точка работает с 07:30 до 20:00, в выходные с 08:00 до 19:00. Ковриги лучше всего прямо из печи, поэтому приходить стоит в первой половине дня. В заведении есть Wi-Fi.",
    ro: "Covrigul — moale, cu mac, susan sau sare — se mănâncă în Moldova și România din mers, în loc de mic dejun. În zilele lucrătoare e deschis între 07:30 și 20:00, în weekend între 08:00 și 19:00. Covrigii sunt cei mai buni direct din cuptor, așa că merită să vii în prima jumătate a zilei. Localul are Wi-Fi.",
  },
  'vatra-veche-melestiu': {
    uk: "Назва перекладається як «старе вогнище». Ресторан стоїть недалеко від парку Валя Трандафірілор, тож вечерю легко поєднати з прогулянкою біля озер. Працює до півночі — довше за більшість ресторанів молдовської кухні з нашого каталогу. У залі є Wi-Fi.",
    ru: "Название переводится как «старый очаг». Ресторан стоит недалеко от парка Валя Трандафирилор, так что ужин легко совместить с прогулкой у озёр. Работает до полуночи — дольше большинства ресторанов молдавской кухни из нашего каталога. В зале есть Wi-Fi.",
    ro: "Restaurantul se află aproape de parcul Valea Trandafirilor, deci cina se combină ușor cu o plimbare pe lângă lacuri. Lucrează până la miezul nopții — mai mult decât majoritatea restaurantelor cu bucătărie moldovenească din catalogul nostru. În sală există Wi-Fi.",
  },
  'la-placinte-hincesti': {
    uk: "Меню й ціни ті самі, що в ресторані в центрі: страви від 60 до 300 леїв, є сніданки. Перевага цієї точки — власна парковка, тож сюди зручно їхати машиною, зокрема з дітьми: є дитяча кімната й тераса. Для свят проводять бенкети, додому можна замовити доставку.",
    ru: "Меню и цены те же, что в ресторане в центре: блюда от 60 до 300 леев, есть завтраки. Преимущество этой точки — собственная парковка, поэтому сюда удобно ехать на машине, в том числе с детьми: есть детская комната и терраса. Для праздников проводят банкеты, домой можно заказать доставку.",
    ro: "Meniul și prețurile sunt aceleași ca în restaurantul din centru: preparate între 60 și 300 de lei, există mic dejun. Avantajul acestui local e parcarea proprie, deci e comod cu mașina, inclusiv cu copiii: sunt cameră de joacă și terasă. Pentru sărbători se organizează banchete, iar acasă se poate comanda livrare.",
  },
  'teatrul-national-mihai-eminescu': {
    uk: "Неокласичну будівлю звели 1931 року, а імʼя Міхая Емінеску театр носить із 1988-го. Вечірні вистави зазвичай починаються о 18:00 або 18:30, і на популярні місця закінчуються заздалегідь. Квитки коштують приблизно 100–300 леїв, їх можна купити онлайн на tnme.md. Поруч сквер Емінеску й Органний зал.",
    ru: "Неоклассическое здание построили в 1931 году, а имя Михая Эминеску театр носит с 1988-го. Вечерние спектакли обычно начинаются в 18:00 или 18:30, и на популярные места заканчиваются заранее. Билеты стоят примерно 100–300 леев, их можно купить онлайн на tnme.md. Рядом сквер Эминеску и Органный зал.",
    ro: "Clădirea neoclasică datează din 1931, iar numele lui Mihai Eminescu teatrul îl poartă din 1988. Spectacolele de seară încep de obicei la 18:00 sau 18:30, iar la cele populare locurile se termină din timp. Biletele costă aproximativ 100–300 de lei și se pot cumpăra online pe tnme.md. Alături sunt scuarul Eminescu și Sala cu Orgă.",
  },
  'sala-cu-orga': {
    uk: "До 1974 року тут працював Державний банк, і це видно з фасаду: купол, монументальні форми, скульптурні групи. Нині будівля — памʼятка архітектури та Національний центр академічної музики. Концерти часто починаються о 17:00 або 18:00. Навіть якщо класика не ваш жанр, живий орган варто почути хоча б раз.",
    ru: "До 1974 года здесь работал Государственный банк, и это видно по фасаду: купол, монументальные формы, скульптурные группы. Сейчас здание — памятник архитектуры и Национальный центр академической музыки. Концерты часто начинаются в 17:00 или 18:00. Даже если классика не ваш жанр, живой орган стоит услышать хотя бы раз.",
    ro: "Până în 1974 aici a funcționat Banca de Stat, iar asta se vede în fațadă: cupolă, forme monumentale, grupuri sculpturale. Azi clădirea e monument de arhitectură și Centrul Național al Muzicii Academice. Concertele încep adesea la 17:00 sau 18:00. Chiar dacă muzica clasică nu e genul tău, orga pe viu merită auzită măcar o dată.",
  },
  'centrul-expozitional-brancusi': {
    uk: "Центр названо на честь скульптора Константина Бранкузі. До 10 січня 2027 року тут виставка Ірини Лавренте Філіп «Izvoare», а з 14 січня по 7 лютого — експозиція до Дня національної культури. Весняний салон заплановано на 25 березня – 18 квітня. Є велика й мала зали; програму на весь рік Спілка художників публікує на arta.md. Вихідний — понеділок.",
    ru: "Центр назван в честь скульптора Константина Бранкузи. До 10 января 2027 года здесь выставка Ирины Лавренте Филип «Izvoare», а с 14 января по 7 февраля — экспозиция ко Дню национальной культуры. Весенний салон запланирован на 25 марта – 18 апреля. Есть большой и малый залы; программу на весь год Союз художников публикует на arta.md. Выходной — понедельник.",
    ro: "Centrul poartă numele sculptorului Constantin Brâncuși. Până la 10 ianuarie 2027 găzduiește expoziția Irinei Lavrente Filip „Izvoare”, iar între 14 ianuarie și 7 februarie — expoziția de Ziua Națională a Culturii. Salonul de primăvară e planificat pentru 25 martie – 18 aprilie. Există o sală mare și una mică; programul anual e publicat de Uniunea Artiștilor Plastici pe arta.md. Lunea e zi liberă.",
  },
  'muzeul-etnografie-istorie-naturala': {
    uk: "Музей виник у жовтні 1889 року з експонатів першої сільськогосподарської виставки Бессарабії. Тепер у ньому близько 135 тисяч предметів, а експозиція займає понад 2000 м². Квиток коштує 50 леїв, для студентів 25, для школярів 10; остання пʼятниця місяця безкоштовна. Взимку відчинено до 17:00, з квітня по жовтень — до 18:00, вхід закривають за пів години. Остання середа місяця — санітарний день. Будівля 1905 року сама варта уваги.",
    ru: "Музей возник в октябре 1889 года из экспонатов первой сельскохозяйственной выставки Бессарабии. Сейчас в нём около 135 тысяч предметов, а экспозиция занимает более 2000 м². Билет стоит 50 леев, для студентов 25, для школьников 10; последняя пятница месяца бесплатная. Зимой открыто до 17:00, с апреля по октябрь — до 18:00, вход закрывают за полчаса. Последняя среда месяца — санитарный день. Здание 1905 года само стоит внимания.",
    ro: "Muzeul a apărut în octombrie 1889, din exponatele primei expoziții agrare din Basarabia. Azi are circa 135 de mii de piese, iar expoziția ocupă peste 2000 m². Biletul costă 50 de lei, pentru studenți 25, pentru elevi 10; ultima vineri a lunii e gratuită. Iarna e deschis până la 17:00, din aprilie până în octombrie până la 18:00, iar accesul se încheie cu jumătate de oră înainte. Ultima miercuri a lunii e zi sanitară. Clădirea din 1905 merită văzută și ea.",
  },
  'cineplex-arborilor': {
    uk: "Це колишня Patria на 4-му поверсі MallDova: 6 залів, і кінотеатр називає себе найбільшим у країні. З понеділка по четвер квиток коштує 80 леїв до 15:00 і 120 пізніше; на вихідних, у свята та на премʼєри — 120 і 160. Окуляри 3D — 25 леїв, їх можна залишити собі. Друга адреса мережі — Cineplex Loteanu на бульварі Штефана чел Маре, 103: перевіряйте, у якому саме кінотеатрі ваш сеанс, щоб не приїхати не туди.",
    ru: "Это бывшая Patria на 4-м этаже MallDova: 6 залов, и кинотеатр называет себя крупнейшим в стране. С понедельника по четверг билет стоит 80 леев до 15:00 и 120 позже; в выходные, праздники и на премьеры — 120 и 160. Очки 3D — 25 леев, их можно оставить себе. Второй адрес сети — Cineplex Loteanu на бульваре Штефана чел Маре, 103: проверяйте, в каком именно кинотеатре ваш сеанс, чтобы не приехать не туда.",
    ro: "E fosta Patria, la etajul 4 al MallDova: 6 săli, iar cinematograful spune că e cel mai mare din țară. De luni până joi biletul costă 80 de lei până la 15:00 și 120 mai târziu; în weekend, de sărbători și la premiere — 120 și 160. Ochelarii 3D costă 25 de lei și îi poți păstra. A doua adresă a rețelei e Cineplex Loteanu, pe bd. Ștefan cel Mare 103: verifică la care cinematograf e filmul tău, ca să nu ajungi în alt loc.",
  },
  'happy-cinema-ciocana': {
    uk: "Кінотеатр займає частину 4-го поверху Port Mall, поруч фудкорт і дитячий центр Adventica, тож для родини це готовий план на вечір. Є окремий VIP-зал. До торгового центру їздять безкоштовні маршрутки з Чокани та від Старої Пошти, а біля будівлі великий паркінг.",
    ru: "Кинотеатр занимает часть 4-го этажа Port Mall, рядом фудкорт и детский центр Adventica, так что для семьи это готовый план на вечер. Есть отдельный VIP-зал. К торговому центру ходят бесплатные маршрутки с Чекан и от Старой Почты, а возле здания большая парковка.",
    ro: "Cinematograful ocupă o parte din etajul 4 al Port Mall, alături de food court și centrul pentru copii Adventica, deci pentru o familie e un plan gata făcut de seară. Are și o sală VIP. Spre centrul comercial circulă microbuze gratuite din Ciocana și de la Poșta Veche, iar lângă clădire e o parcare mare.",
  },
  'body-boom-gym': {
    uk: "Крім тренажерної зали, тут є групові заняття, розтяжка й pole dance, а для дітей від 4 до 14 років — окремі групи. На пробне тренування з тренером можна безкоштовно записатися на сайті. Абонементи коштують від 650 до 4800 леїв залежно від терміну; річний дозволяють оплатити частинами. Другий зал клубу — str. Igor Vieru 2/3.",
    ru: "Кроме тренажёрного зала, здесь есть групповые занятия, растяжка и pole dance, а для детей от 4 до 14 лет — отдельные группы. На пробную тренировку с тренером можно бесплатно записаться на сайте. Абонементы стоят от 650 до 4800 леев в зависимости от срока; годовой разрешают оплатить частями. Второй зал клуба — str. Igor Vieru 2/3.",
    ro: "Pe lângă sala de forță, sunt antrenamente de grup, stretching și pole dance, iar pentru copiii de 4–14 ani — grupe separate. La un antrenament de probă cu antrenor te poți înscrie gratuit pe site. Abonamentele costă între 650 și 4800 de lei, în funcție de durată; cel anual se poate achita în rate. A doua sală a clubului e pe str. Igor Vieru 2/3.",
  },
  'alexia-fitness-wellness': {
    uk: "Клубу 20 років; за його даними, тут понад 25 тренерів і більш як 2300 групових занять на рік. Абонемент на фітнес коштує 600 леїв на місяць, групові заняття в нього не входять. Окрема принада — велнес-зона: басейн, хамам і сауна з хромотерапією та гімалайською сіллю. Поруч коворкінг Community Business Center, зручно поєднати з роботою.",
    ru: "Клубу 20 лет; по его данным, здесь более 25 тренеров и свыше 2300 групповых занятий в год. Абонемент на фитнес стоит 600 леев в месяц, групповые занятия в него не входят. Отдельная приманка — велнес-зона: бассейн, хамам и сауна с хромотерапией и гималайской солью. Рядом коворкинг Community Business Center, удобно совместить с работой.",
    ro: "Clubul are 20 de ani; potrivit datelor sale, aici sunt peste 25 de antrenori și mai mult de 2300 de antrenamente de grup pe an. Abonamentul de fitness costă 600 de lei pe lună, fără antrenamentele de grup. Atracția separată e zona wellness: piscină, hammam și saună cu cromoterapie și sare de Himalaya. Alături e coworkingul Community Business Center.",
  },
  'befly-garden': {
    uk: "Тут літають понад тисячу метеликів 15–20 видів із Філіппін, Коста-Рики та Африки; їх можна погодувати фруктами. Ціни сезону 2026: дорослі 100 леїв, діти 3–11 років 70, до 3 років безкоштовно. Приходьте до 16:00: потім метелики майже не літають. У дощ і похмуру погоду сад не працює. На вихідних візит обмежено 30 хвилинами. Торкатися крил і знімати зі спалахом не можна. Улітку 2026-го був ще один сад у парку Валя Морілор.",
    ru: "Здесь летают больше тысячи бабочек 15–20 видов из Филиппин, Коста-Рики и Африки; их можно покормить фруктами. Цены сезона 2026: взрослые 100 леев, дети 3–11 лет 70, до 3 лет бесплатно. Приходите до 16:00: потом бабочки почти не летают. В дождь и пасмурную погоду сад не работает. В выходные визит ограничен 30 минутами. Трогать крылья и снимать со вспышкой нельзя. Летом 2026-го был ещё один сад в парке Валя Морилор.",
    ro: "Aici zboară peste o mie de fluturi din 15–20 de specii, aduși din Filipine, Costa Rica și Africa; îi poți hrăni cu fructe. Prețurile sezonului 2026: adulți 100 de lei, copii de 3–11 ani 70, sub 3 ani gratuit. Vino înainte de 16:00: după aceea fluturii aproape nu mai zboară. Pe ploaie și vreme înnorată grădina nu funcționează. În weekend vizita e limitată la 30 de minute. Nu atinge aripile și nu folosi blițul. În vara lui 2026 a existat și o grădină în parcul Valea Morilor.",
  },
  'dulcinella-grigore-vieru': {
    uk: "Окрім тортів на замовлення, тут є макаруни, печиво, традиційні калачі й плацинди, бельгійський шоколад, а також raw- і веганські десерти. Торти й набори коштують приблизно від 189 до 899 леїв. Доставляють по всій Молдові. Якщо торт потрібен до дати, замовляйте заздалегідь.",
    ru: "Кроме тортов на заказ, здесь есть макаруны, печенье, традиционные калачи и плацинды, бельгийский шоколад, а также raw- и веганские десерты. Торты и наборы стоят примерно от 189 до 899 леев. Доставляют по всей Молдове. Если торт нужен к дате, заказывайте заранее.",
    ro: "Pe lângă torturi la comandă, aici găsești macarons, biscuiți, colaci și plăcinte tradiționale, ciocolată belgiană, precum și deserturi raw și vegane. Torturile și seturile costă aproximativ între 189 și 899 de lei. Se livrează în toată Moldova. Dacă tortul e pentru o dată anume, comandă din timp.",
  },
  'davidan-calea-iesilor': {
    uk: "Ще одна пекарня під назвою DaviDan, але в іншому кінці міста від Хинчештського шосе. У будні працює з 07:00 до 21:00, у вихідні відчиняється о 08:00. Зранку це зручна зупинка перед роботою. Недалеко парк «Insulele Basmelor».",
    ru: "Ещё одна пекарня под названием DaviDan, но в другом конце города от Хынчештского шоссе. В будни работает с 07:00 до 21:00, в выходные открывается в 08:00. Утром это удобная остановка перед работой. Недалеко парк «Insulele Basmelor».",
    ro: "Încă o brutărie cu numele DaviDan, dar în alt capăt al orașului față de șoseaua Hâncești. În zilele lucrătoare e deschis între 07:00 și 21:00, în weekend deschide la 08:00. Dimineața e o oprire comodă înainte de serviciu. Nu departe e parcul „Insulele Basmelor”.",
  },
  'naringi-banulescu-bodoni': {
    uk: "У будні працює з 07:30 до 19:30, у суботу з 08:00 до 17:00, у неділю зачинено. Стоїть недалеко від економічної академії АСЕМ і пішохідної вулиці Євгена Доги. Якщо потрібне робоче місце на цілий день, сусідній Fintech Hub пропонує їх як коворкінг.",
    ru: "В будни работает с 07:30 до 19:30, в субботу с 08:00 до 17:00, в воскресенье закрыто. Стоит недалеко от экономической академии АСЕМ и пешеходной улицы Евгения Доги. Если нужно рабочее место на целый день, соседний Fintech Hub предлагает их как коворкинг.",
    ro: "În zilele lucrătoare e deschis între 07:30 și 19:30, sâmbăta între 08:00 și 17:00, duminica e închis. Se află aproape de ASEM și de strada pietonală Eugen Doga. Dacă ai nevoie de un loc de muncă pentru toată ziua, Fintech Hub de alături le oferă în regim de coworking.",
  },
  'coffee-varka-moscova': {
    uk: "На бульварі Москова за кілька сотень метрів одна від одної стоять одразу три кавʼярні каталогу: Coffee Varka, Stăpînul Mesei і Tucano Coffee Kenya. Ця відчиняється найраніше, о 07:00, тож саме вона підійде для кави перед роботою. Поїсти можна поруч, в Andy's Pizza.",
    ru: "На бульваре Москова в нескольких сотнях метров друг от друга стоят сразу три кофейни каталога: Coffee Varka, Stăpînul Mesei и Tucano Coffee Kenya. Эта открывается раньше всех, в 07:00, поэтому именно она подойдёт для кофе перед работой. Поесть можно рядом, в Andy's Pizza.",
    ro: "Pe bulevardul Moscova, la câteva sute de metri una de alta, sunt trei cafenele din catalog: Coffee Varka, Stăpînul Mesei și Tucano Coffee Kenya. Aceasta se deschide prima, la 07:00, deci e potrivită pentru cafeaua de dinainte de lucru. De mâncat se poate alături, la Andy's Pizza.",
  },
  'pause-cafe-dacia': {
    uk: "Удень це кавʼярня, а ввечері — бар із коктейлями: у меню Aperol Spritz, мохіто й Tequila Sunrise. Позиції коштують від 30 до 100 леїв. За сайтом закладу, тут влаштовують ігри й шоу-програми, святкують дні народження; столик можна забронювати. Якщо плануєте працювати вночі, врахуйте, що під час програм буває галасливо.",
    ru: "Днём это кофейня, а вечером — бар с коктейлями: в меню Aperol Spritz, мохито и Tequila Sunrise. Позиции стоят от 30 до 100 леев. По данным сайта, здесь устраивают игры и шоу-программы, празднуют дни рождения; столик можно забронировать. Если планируете работать ночью, учтите, что из-за программ бывает шумно.",
    ro: "Ziua e cafenea, iar seara bar cu cocktailuri: în meniu sunt Aperol Spritz, mojito și Tequila Sunrise. Pozițiile costă între 30 și 100 de lei. Potrivit site-ului, aici se organizează jocuri și programe de show, se sărbătoresc zile de naștere; masa se poate rezerva. Dacă vrei să lucrezi noaptea, ține cont că în timpul programelor poate fi gălăgie.",
  },
  'filin-espresso-bar': {
    uk: "Цілодобовий графік робить бар зручним для тих, хто їде рано-вранці або повертається пізно. Парк Валя Морілор менш ніж за кілометр, тож каву легко взяти із собою на прогулянку біля озера. Інший цілодобовий варіант — кавʼярня Pause Café на Ботаніці, bd. Dacia 27.",
    ru: "Круглосуточный график делает бар удобным для тех, кто едет рано утром или возвращается поздно. Парк Валя Морилор меньше чем в километре, так что кофе легко взять с собой на прогулку у озера. Другой круглосуточный вариант — кофейня Pause Café на Ботанике, bd. Dacia 27.",
    ro: "Programul non-stop face barul comod pentru cei care pleacă dis-de-dimineață sau se întorc târziu. Parcul Valea Morilor e la mai puțin de un kilometru, deci cafeaua se poate lua la o plimbare pe malul lacului. O altă variantă non-stop e cafeneaua Pause Café de la Botanica, bd. Dacia 27.",
  },
  'coffee-point-mircea-cel-batran': {
    uk: "Кавʼярня відчиняється о 07:00 і працює щодня до 22:00. На тому самому бульварі — McDonald's Ciocana, піцерія CityPizza та фітнес-клуб Global Fitness, тож тут можна закрити одразу кілька справ. Wi-Fi є, але кількість розеток ми не перевіряли.",
    ru: "Кофейня открывается в 07:00 и работает ежедневно до 22:00. На том же бульваре — McDonald's Ciocana, пиццерия CityPizza и фитнес-клуб Global Fitness, так что здесь можно закрыть сразу несколько дел. Wi-Fi есть, но количество розеток мы не проверяли.",
    ro: "Cafeneaua se deschide la 07:00 și lucrează zilnic până la 22:00. Pe același bulevard sunt McDonald's Ciocana, pizzeria CityPizza și clubul Global Fitness, deci poți rezolva mai multe treburi deodată. Wi-Fi există, dar numărul de prize nu l-am verificat.",
  },
  'cafe-trm-hincesti': {
    uk: "Це кафе при телерадіокомпанії. Графік будній, з 10:00 до 18:00, тому на ранкову каву краще обрати інше місце. Поруч тиха бібліотека «Adam Mickiewicz» — удвох ці адреси закривають цілий робочий день на Телецентрі.",
    ru: "Это кафе при телерадиокомпании. График будний, с 10:00 до 18:00, поэтому для раннего кофе лучше выбрать другое место. Рядом тихая библиотека «Adam Mickiewicz» — вдвоём эти адреса закрывают целый рабочий день на Телецентре.",
    ro: "E cafeneaua de pe lângă compania de radio și televiziune. Programul e doar în zilele lucrătoare, între 10:00 și 18:00, deci pentru o cafea matinală e mai bine să alegi alt loc. Alături e biblioteca liniștită „Adam Mickiewicz” — împreună, cele două adrese acoperă o zi întreagă de lucru la Telecentru.",
  },
  'pizza-mania-banulescu': {
    uk: "Довгий графік — головний аргумент: піцу в центрі тут печуть до півночі, а відчиняються вже о восьмій ранку. Є сніданки, бізнес-ланч і доставка. Поруч Соборний парк і ресторан La Plăcinte, тож заклад легко вписати в прогулянку центром.",
    ru: "Длинный график — главный аргумент: пиццу в центре здесь пекут до полуночи, а открываются уже в восемь утра. Есть завтраки, бизнес-ланч и доставка. Рядом Соборный парк и ресторан La Plăcinte, так что заведение легко вписать в прогулку по центру.",
    ro: "Programul lung e argumentul principal: aici se face pizza în centru până la miezul nopții, iar localul se deschide deja la opt dimineața. Sunt mic dejun, business lunch și livrare. În apropiere sunt Scuarul Catedralei și restaurantul La Plăcinte, deci localul se încadrează ușor într-o plimbare prin centru.",
  },
  'mcdonalds-stefan-cel-mare': {
    uk: "Це один із двох McDonald's на центральному бульварі; другий — біля універмагу UNIC. На цій точці є тераса, дитяча кімната й дитяче меню, працюють Wi-Fi та доставка. Поруч Органний зал і Національний театр «Міхай Емінеску», тож сюди зручно зайти до або після вистави. Цілодобового вікна тут немає: якщо зал уже зачинено, вночі в центрі працює McExpress у McDonald's Unic.",
    ru: "Это один из двух McDonald's на центральном бульваре; второй — возле универмага UNIC. На этой точке есть терраса, детская комната и детское меню, работают Wi-Fi и доставка. Рядом Органный зал и Национальный театр «Михай Эминеску», поэтому сюда удобно зайти до или после спектакля. Круглосуточного окна здесь нет: если зал уже закрыт, ночью в центре работает McExpress в McDonald's Unic.",
    ro: "Este unul dintre cele două restaurante McDonald's de pe bulevardul central; celălalt se află lângă magazinul UNIC. Aici sunt terasă, cameră pentru copii și meniu pentru copii, Wi-Fi și livrare. În apropiere sunt Sala cu Orgă și Teatrul Național „Mihai Eminescu”, deci e comod înainte sau după spectacol. Nu există ghișeu non-stop: după închiderea sălii, noaptea în centru lucrează McExpress de la McDonald's Unic.",
  },
  'mcdonalds-unic': {
    uk: "McExpress — це вікно для пішоходів, і вночі воно виручає тих, хто повертається з центру без авто: решта цілодобових точок мережі — це McDrive у спальних районах. Удень ресторан зручний як зупинка під час покупок в UNIC. Зал зачиняється о 22:30, тож довше посидіти в центрі можна в McDonald's Centru, bd. Ștefan cel Mare 134/1.",
    ru: "McExpress — это окно для пешеходов, и ночью оно выручает тех, кто возвращается из центра без машины: остальные круглосуточные точки сети — это McDrive в спальных районах. Днём ресторан удобен как остановка во время покупок в UNIC. Зал закрывается в 22:30, поэтому дольше посидеть в центре можно в McDonald's Centru, bd. Ștefan cel Mare 134/1.",
    ro: "McExpress este ghișeul pentru pietoni și noaptea îi salvează pe cei care se întorc din centru fără mașină: celelalte puncte non-stop ale rețelei sunt McDrive, în cartiere. Ziua, restaurantul e o oprire comodă în timpul cumpărăturilor la UNIC. Sala se închide la 22:30; mai mult poți sta în centru la McDonald's Centru, bd. Ștefan cel Mare 134/1.",
  },
  'mcdonalds-malldova': {
    uk: "Ресторан усередині торгового центру, тому живе за його графіком: до 10:00 і після 22:00 сюди не потрапити, McDrive теж немає. Зручно поєднати з магазинами MallDova або сеансом у Cineplex у тій самій будівлі. Якщо потрібен пізній варіант на Ботаніці, McDonald's Botanica на bd. Dacia 21/1 тримає зал відкритим до 01:00, а McDrive — цілодобово.",
    ru: "Ресторан внутри торгового центра, поэтому живёт по его графику: до 10:00 и после 22:00 сюда не попасть, McDrive тоже нет. Удобно совместить с магазинами MallDova или сеансом в Cineplex в том же здании. Если нужен поздний вариант на Ботанике, McDonald's Botanica на bd. Dacia 21/1 держит зал открытым до 01:00, а McDrive — круглосуточно.",
    ro: "Restaurantul e în interiorul centrului comercial și urmează programul acestuia: înainte de 10:00 și după 22:00 nu se poate intra, iar McDrive nu există. Se combină ușor cu magazinele MallDova sau cu un film la Cineplex, în aceeași clădire. Pentru o oră târzie la Botanica, McDonald's Botanica de pe bd. Dacia 21/1 ține sala deschisă până la 01:00, iar McDrive non-stop.",
  },
  'mcdonalds-riscani': {
    uk: "Один із шести ресторанів мережі з цілодобовим McDrive: після 01:00 замовити можна лише з машини. Зал відчиняється о 07:00 — серед найраніших у мережі, тож підійде й для сніданку дорогою. Поруч, на бульварі Москова, ще кілька закладів із нашого каталогу: Oliva, Andy's Pizza і Tucano Coffee Kenya.",
    ru: "Один из шести ресторанов сети с круглосуточным McDrive: после 01:00 заказать можно только из машины. Зал открывается в 07:00 — среди самых ранних в сети, так что подойдёт и для завтрака по дороге. Рядом, на бульваре Москова, ещё несколько заведений из нашего каталога: Oliva, Andy's Pizza и Tucano Coffee Kenya.",
    ro: "Unul dintre cele șase restaurante ale rețelei cu McDrive non-stop: după 01:00 se poate comanda doar din mașină. Sala se deschide la 07:00, printre primele din rețea, deci merge și pentru micul dejun din drum. Alături, pe bulevardul Moscova, sunt și alte localuri din catalogul nostru: Oliva, Andy's Pizza și Tucano Coffee Kenya.",
  },
  'mcdonalds-botanica': {
    uk: "Головна нічна точка мережі на Ботаніці: зал працює до 01:00, далі замовлення приймає McDrive. На відміну від McDonald's у MallDova, цей ресторан не залежить від графіка торгового центру. Якщо вночі хочеться саме посидіти, за кілька хвилин пішки є цілодобова кавʼярня Pause Café на bd. Dacia 27.",
    ru: "Главная ночная точка сети на Ботанике: зал работает до 01:00, дальше заказы принимает McDrive. В отличие от McDonald's в MallDova, этот ресторан не зависит от графика торгового центра. Если ночью хочется именно посидеть, в нескольких минутах пешком есть круглосуточная кофейня Pause Café на bd. Dacia 27.",
    ro: "Principalul punct de noapte al rețelei la Botanica: sala lucrează până la 01:00, apoi comenzile se fac la McDrive. Spre deosebire de McDonald's din MallDova, nu depinde de programul centrului comercial. Dacă noaptea vrei să stai la masă, la câteva minute pe jos e cafeneaua non-stop Pause Café, bd. Dacia 27.",
  },
  'mcdonalds-zity': {
    uk: "Один із двох ресторанів мережі на Буюканах; другий — на str. Alba Iulia 194/A, і графік у них однаковий. Після закриття залу о 01:00 працює тільки McDrive. Поруч парк Алунелул із фонтаном і лавками: влітку їжу легко взяти із собою й посидіти там.",
    ru: "Один из двух ресторанов сети на Буюканах; второй — на str. Alba Iulia 194/A, и график у них одинаковый. После закрытия зала в 01:00 работает только McDrive. Рядом парк Алунелул с фонтаном и лавками: летом еду легко взять с собой и посидеть там.",
    ro: "Unul dintre cele două restaurante ale rețelei la Buiucani; celălalt e pe str. Alba Iulia 194/A, cu același program. După închiderea sălii la 01:00 lucrează doar McDrive. În apropiere e parcul Alunelul, cu fântână și bănci: vara poți lua mâncarea la pachet și sta acolo.",
  },
  'mcdonalds-buiucani': {
    uk: "Ресторан у глибині Буюкан, на вулиці Alba Iulia, далі від центру, ніж McDonald's Zity на Calea Ieșilor. Зал відчиняється о 07:00, McDrive не зачиняється взагалі. Зручний для тих, хто живе в районі або їде через нього машиною; пішки з центру сюди далеко.",
    ru: "Ресторан в глубине Буюкан, на улице Alba Iulia, дальше от центра, чем McDonald's Zity на Calea Ieșilor. Зал открывается в 07:00, McDrive не закрывается вообще. Удобен для тех, кто живёт в районе или едет через него на машине; пешком из центра сюда далеко.",
    ro: "Restaurant în interiorul sectorului Buiucani, pe strada Alba Iulia, mai departe de centru decât McDonald's Zity de pe Calea Ieșilor. Sala se deschide la 07:00, iar McDrive nu se închide deloc. E comod pentru cei care locuiesc în sector sau îl traversează cu mașina; pe jos din centru e departe.",
  },
  'mcdonalds-ciocana': {
    uk: "На Чокані два McDonald's: цей окремий ресторан на бульварі Мірча чел Бетрин і точка в Port Mall. Раннім ранком і пізно ввечері обирайте саме цей: зал працює з 07:00 до 01:00, а Port Mall відкритий лише з 10:00 до 22:00. Вночі замовлення приймає McDrive.",
    ru: "На Чеканах два McDonald's: этот отдельный ресторан на бульваре Мирча чел Бэтрын и точка в Port Mall. Рано утром и поздно вечером выбирайте именно этот: зал работает с 07:00 до 01:00, а Port Mall открыт только с 10:00 до 22:00. Ночью заказы принимает McDrive.",
    ro: "La Ciocana sunt două restaurante McDonald's: acesta, separat, pe bulevardul Mircea cel Bătrân, și punctul din Port Mall. Dimineața devreme și seara târziu alege-l pe acesta: sala lucrează între 07:00 și 01:00, iar Port Mall doar între 10:00 și 22:00. Noaptea comenzile se fac la McDrive.",
  },
  'mcdonalds-port-mall': {
    uk: "Ресторан розташований на 4-му поверсі торгового центру, у зоні фудкорту. Поруч Andy's Express, CHIN CHIN, PARMIGIANO й Takumi, тож компанія з різними смаками легко домовиться. На тому самому поверсі — кінотеатр Happy Cinema і дитячий центр Adventica. McDrive тут немає; пізно ввечері на Чокані працює McDonald's Ciocana на bd. Mircea cel Bătrân 25/A.",
    ru: "Ресторан находится на 4-м этаже торгового центра, в зоне фудкорта. Рядом Andy's Express, CHIN CHIN, PARMIGIANO и Takumi, так что компания с разными вкусами легко договорится. На том же этаже — кинотеатр Happy Cinema и детский центр Adventica. McDrive здесь нет; поздно вечером на Чеканах работает McDonald's Ciocana на bd. Mircea cel Bătrân 25/A.",
    ro: "Restaurantul se află la etajul 4 al centrului comercial, în zona de food court. Alături sunt Andy's Express, CHIN CHIN, PARMIGIANO și Takumi, deci e ușor de ales pentru un grup cu gusturi diferite. La același etaj sunt cinematograful Happy Cinema și centrul pentru copii Adventica. McDrive nu există; seara târziu, la Ciocana lucrează McDonald's de pe bd. Mircea cel Bătrân 25/A.",
  },
  'mcdonalds-telecentru': {
    uk: "Єдиний ресторан мережі в секторі Телецентр. Відчиняється о 07:00, серед найраніших, але зачиняється раніше за ресторани з McDrive — о 23:00. Дорогою можна зайти до меморіального комплексу «Eternitate»: він приблизно за пів кілометра.",
    ru: "Единственный ресторан сети в секторе Телецентр. Открывается в 07:00, среди самых ранних, но закрывается раньше ресторанов с McDrive — в 23:00. По пути можно зайти в мемориальный комплекс «Eternitate»: он примерно в полукилометре.",
    ro: "Singurul restaurant al rețelei în sectorul Telecentru. Se deschide la 07:00, printre primele, dar se închide mai devreme decât restaurantele cu McDrive — la 23:00. În drum poți vizita complexul memorial „Eternitate”, aflat la circa jumătate de kilometru.",
  },
  'mcdonalds-codru': {
    uk: "Єдиний ресторан мережі за межами самого Кишинева, але в межах його околиць: місто Кодру починається одразу за Телецентром. Зручна зупинка для тих, хто виїжджає з міста машиною. Зал відчиняється о 08:00, пізніше за більшість, зате McDrive працює всю ніч.",
    ru: "Единственный ресторан сети за пределами самого Кишинёва, но в его пригороде: город Кодру начинается сразу за Телецентром. Удобная остановка для тех, кто выезжает из города на машине. Зал открывается в 08:00, позже большинства, зато McDrive работает всю ночь.",
    ro: "Singurul restaurant al rețelei din afara Chișinăului propriu-zis, dar în suburbia lui: orașul Codru începe imediat după Telecentru. O oprire comodă pentru cei care ies din oraș cu mașina. Sala se deschide la 08:00, mai târziu decât majoritatea, în schimb McDrive lucrează toată noaptea.",
  },
  'uptown-cafe-puskin': {
    uk: "Заклад стоїть на початку вулиці Пушкіна, за кілька будинків від Torro Burgers, тож якщо тут немає місць, запасний варіант поруч. Тераса робить його зручним у теплу пору. Графік і ціни ми поки не підтвердили, тому перед візитом краще зателефонувати.",
    ru: "Заведение стоит в начале улицы Пушкина, в нескольких домах от Torro Burgers, так что если здесь нет мест, запасной вариант рядом. Терраса делает его удобным в тёплое время года. График и цены мы пока не подтвердили, поэтому перед визитом лучше позвонить.",
    ro: "Localul e la începutul străzii Pușkin, la câteva case de Torro Burgers, deci dacă nu sunt locuri, varianta de rezervă e alături. Terasa îl face comod în sezonul cald. Programul și prețurile nu le-am confirmat încă, așa că e bine să suni înainte.",
  },
  'maguro-sushi-miron-costin': {
    uk: "У меню на сайті понад 40 ролів і 7 сетів, а також нігірі, гункани й сашимі. Є й гаряче: рис по-тайськи, фунчоза, 17 гарячих страв і навіть суші-бургери, тож сюди можна йти й з тими, хто суші не їсть. Позиції коштують від 160 до 350 леїв, працює доставка.",
    ru: "В меню на сайте более 40 роллов и 7 сетов, а также нигири, гунканы и сашими. Есть и горячее: рис по-тайски, фунчоза, 17 горячих блюд и даже суши-бургеры, так что сюда можно идти и с теми, кто суши не ест. Позиции стоят от 160 до 350 леев, работает доставка.",
    ro: "Pe site, meniul are peste 40 de rulouri și 7 seturi, plus nigiri, gunkan și sashimi. Sunt și preparate calde: orez thai, funchoza, 17 feluri calde și chiar sushi burger, deci poți veni și cu cineva care nu mănâncă sushi. Pozițiile costă între 160 și 350 de lei, există livrare.",
  },
  'tiflis-studentilor': {
    uk: "Назви страв тут читаються як подорож: аджапсандал, шкмерулі, чашушулі, пхалі, саціві. Окремі позиції коштують від 59 до 360 леїв. Є великий стіл для компанії, а грузинську кухню найкраще куштувати саме так — кілька страв на всіх. Поруч ІТ-хаб Tekwill і Технічний університет.",
    ru: "Названия блюд здесь читаются как путешествие: аджапсандал, шкмерули, чашушули, пхали, сациви. Отдельные позиции стоят от 59 до 360 леев. Есть большой стол для компании, а грузинскую кухню лучше всего пробовать именно так — несколько блюд на всех. Рядом ИТ-хаб Tekwill и Технический университет.",
    ro: "Numele preparatelor sună ca o călătorie: ajapsandal, șkmeruli, ceașușuli, pkhali, satsivi. Pozițiile separate costă între 59 și 360 de lei. Există o masă mare pentru grup, iar bucătăria georgiană exact așa se gustă cel mai bine — câteva feluri pentru toți. Alături sunt hub-ul IT Tekwill și Universitatea Tehnică.",
  },
  'tiflis-columna': {
    uk: "Зручніша для туристів локація мережі: до пішохідної вулиці Євгена Доги та Соборного парку звідси кілька хвилин. Ціни в меню — від 59 до 360 леїв. Є великий стіл, тож можна прийти компанією й замовити кілька страв на всіх: пхалі, шкмерулі, хачапурі та хінкалі.",
    ru: "Более удобная для туристов локация сети: до пешеходной улицы Евгения Доги и Соборного парка отсюда несколько минут. Цены в меню — от 59 до 360 леев. Есть большой стол, так что можно прийти компанией и заказать несколько блюд на всех: пхали, шкмерули, хачапури и хинкали.",
    ro: "Localul rețelei mai comod pentru turiști: strada pietonală Eugen Doga și Scuarul Catedralei sunt la câteva minute. Prețurile din meniu sunt între 59 și 360 de lei. Există o masă mare, deci poți veni în grup și comanda câteva feluri pentru toți: pkhali, șkmeruli, khachapuri și khinkali.",
  },
  'nori-alba-iulia': {
    uk: "Орієнтуйтеся на сети: ціни в меню починаються від 405 леїв і сягають 678, тобто це радше вечеря на двох чи на компанію, ніж швидкий перекус. Столик можна забронювати, є доставка. Найближчий великий орієнтир на цій вулиці — McDonald's Buiucani.",
    ru: "Ориентируйтесь на сеты: цены в меню начинаются от 405 леев и доходят до 678, то есть это скорее ужин на двоих или компанию, чем быстрый перекус. Столик можно забронировать, есть доставка. Ближайший крупный ориентир на этой улице — McDonald's Buiucani.",
    ro: "Gândește-te la seturi: prețurile din meniu pornesc de la 405 lei și ajung la 678, deci e mai degrabă o cină în doi sau în grup decât o gustare rapidă. Masa se poate rezerva, există livrare. Cel mai apropiat reper mare de pe această stradă este McDonald's Buiucani.",
  },
  'oliva-moscova': {
    uk: "Ресторан підходить для всіх випадків: сніданки зранку, бізнес-ланч удень, вечеря за бронюванням. Страви в меню — від 90 до 320 леїв. Для дітей є окреме меню й ігрова кімната, для свят — бенкети, а додому замовляють доставку. За тією самою адресою — кавʼярня Tucano Coffee Kenya.",
    ru: "Ресторан подходит для всех случаев: завтраки утром, бизнес-ланч днём, ужин по брони. Блюда в меню — от 90 до 320 леев. Для детей есть отдельное меню и игровая комната, для праздников — банкеты, а домой заказывают доставку. По тому же адресу — кофейня Tucano Coffee Kenya.",
    ro: "Restaurantul e potrivit pentru orice moment: mic dejun dimineața, business lunch la prânz, cină cu rezervare. Preparatele din meniu costă între 90 și 320 de lei. Pentru copii sunt meniu separat și cameră de joacă, pentru sărbători — banchete, iar acasă se poate comanda livrare. La aceeași adresă e cafeneaua Tucano Coffee Kenya.",
  },
  'trattoria-della-nonna-dacia': {
    uk: "Рідкісний для Кишинева ресторан, де повечеряти можна о будь-якій годині. Навесні 2026 року в меню додали 34 новинки: сицилійського восьминога, форель, запечену в морській солі, три нові пасти й поленту з пармезаном. Серед фірмових страв — теляча котлета «Слонове вухо» в паніровці панко. Столик можна забронювати, є доставка й бенкети.",
    ru: "Редкий для Кишинёва ресторан, где поужинать можно в любой час. Весной 2026 года в меню добавили 34 новинки: сицилийского осьминога, форель, запечённую в морской соли, три новые пасты и поленту с пармезаном. Среди фирменных блюд — телячья котлета «Слоновье ухо» в панировке панко. Столик можно забронировать, есть доставка и банкеты.",
    ro: "Un restaurant rar pentru Chișinău, unde poți cina la orice oră. În primăvara lui 2026 meniul a primit 34 de noutăți: caracatiță în stil sicilian, păstrăv copt în sare de mare, trei paste noi și polenta cu parmezan. Printre specialități e cotoletta „Ureche de elefant” din vită, în crustă de panko. Masa se poate rezerva, există livrare și banchete.",
  },
  'torro-grill-nicolae-dimo': {
    uk: "Сімейний стейкхаус під тим самим брендом Torro, що й бургерна на Пушкіна. Головне в меню — стейки з витриманого мʼяса, є також риба й інші страви. Столик можна забронювати телефоном, замовлення привозять додому. На сайті окремо вказана точка на виніс: str. Miron Costin 25.",
    ru: "Семейный стейкхаус под тем же брендом Torro, что и бургерная на Пушкина. Главное в меню — стейки из выдержанного мяса, есть также рыба и другие блюда. Столик можно забронировать по телефону, заказы привозят домой. На сайте отдельно указана точка навынос: str. Miron Costin 25.",
    ro: "Un steak house de familie sub același brand Torro ca burgeria de pe Pușkin. În centrul meniului sunt steak-urile maturate, dar există și pește și alte preparate. Masa se poate rezerva telefonic, iar comenzile se livrează acasă. Pe site e indicat separat un punct to-go: str. Miron Costin 25.",
  },
  'biorganic-raw-cafe': {
    uk: "Це одразу кафе й магазин біопродуктів: поїсти можна на місці, а додому взяти суперфуди, органічне просеко чи косметику Weleda. У меню десерти без термічної обробки, крем-супи, бананові панкейки й фунчоза; страви коштують приблизно від 72 до 145 леїв. Є тераса, Wi-Fi і доставка.",
    ru: "Это сразу кафе и магазин биопродуктов: поесть можно на месте, а домой взять суперфуды, органическое просекко или косметику Weleda. В меню десерты без термической обработки, крем-супы, банановые панкейки и фунчоза; блюда стоят примерно от 72 до 145 леев. Есть терраса, Wi-Fi и доставка.",
    ro: "E în același timp cafenea și magazin de produse bio: mănânci pe loc, iar acasă iei superalimente, prosecco organic sau cosmetice Weleda. În meniu sunt deserturi raw, supe-cremă, pancakes cu banane și funchoza; preparatele costă aproximativ între 72 și 145 de lei. Sunt terasă, Wi-Fi și livrare.",
  },
  'davidan-bakery-hincesti': {
    uk: "Асортимент широкий: слойки «Данія» з ягодами й ваніллю, круасани, солона випічка з куркою та сиром, а також десерти від власних кондитерів. Більшість випічки коштує від 18 до 49 леїв, є доставка. На сайті мережі для Хинчештського шосе вказано будинок 364, тож перед поїздкою уточніть адресу за телефоном.",
    ru: "Ассортимент широкий: слойки «Дания» с ягодами и ванилью, круассаны, солёная выпечка с курицей и сыром, а также десерты от собственных кондитеров. Большинство выпечки стоит от 18 до 49 леев, есть доставка. На сайте сети для Хынчештского шоссе указан дом 364, поэтому перед поездкой уточните адрес по телефону.",
    ro: "Sortimentul e larg: danish cu fructe de pădure și vanilie, croissante, patiserie sărată cu pui și brânză, plus deserturi ale cofetarilor proprii. Majoritatea produselor costă între 18 și 49 de lei, există livrare. Pe site-ul rețelei, pentru șos. Hâncești e indicat numărul 364, așa că verifică adresa telefonic înainte de drum.",
  },
  'rifero-stefan-cel-mare': {
    uk: "Фірмовий магазин молдовського виробника, який із 2012 року поєднує місцеві фрукти й горіхи із шоколадом. Саме тут шукайте чорнослив у шоколаді, вишню, журавлину з горіхом і халвіцу — вдалий їстівний сувенір. Продукти коштують приблизно від 30 до 90 леїв. Цукерки Rifero продаються й у супермаркетах Nr.1 та Linella.",
    ru: "Фирменный магазин молдавского производителя, который с 2012 года соединяет местные фрукты и орехи с шоколадом. Здесь ищите чернослив в шоколаде, вишню, клюкву с орехом и халвицу — удачный съедобный сувенир. Продукты стоят примерно от 30 до 90 леев. Конфеты Rifero продаются и в супермаркетах Nr.1 и Linella.",
    ro: "Magazinul de firmă al unui producător moldovean care din 2012 îmbină fructele și nucile locale cu ciocolata. Aici găsești prune în ciocolată, vișine, răchițele cu nucă și halviță — un suvenir comestibil reușit. Produsele costă aproximativ între 30 și 90 de lei. Dulciurile Rifero se vând și în supermarketurile Nr.1 și Linella.",
  },
  'star-kebab-grigore-vieru': {
    uk: "Молдовська мережа фастфуду з ресторанами в Кишиневі, Бельцях і Унгенах. Кебаб тут коштує 85–95 леїв, є сніданки й дитяче меню, у залі — Wi-Fi. Доставка, за сайтом мережі, працює цілодобово, хоча сам заклад відчинений з 08:00 до 21:00. Замовити можна через мобільний застосунок.",
    ru: "Молдавская сеть фастфуда с ресторанами в Кишинёве, Бельцах и Унгенах. Кебаб здесь стоит 85–95 леев, есть завтраки и детское меню, в зале — Wi-Fi. Доставка, по данным сайта сети, работает круглосуточно, хотя само заведение открыто с 08:00 до 21:00. Заказать можно через мобильное приложение.",
    ro: "O rețea moldovenească de fast-food cu restaurante în Chișinău, Bălți și Ungheni. Kebabul costă aici 85–95 de lei, sunt mic dejun și meniu pentru copii, iar în sală — Wi-Fi. Livrarea, potrivit site-ului rețelei, funcționează non-stop, deși localul e deschis între 08:00 și 21:00. Se poate comanda prin aplicația mobilă.",
  },
  'amor-amar-eminescu': {
    uk: "Візитівка закладу — авторські еклери: класичні, міні й навіть солоні, «вечірні». Їх продають і наборами: на сайті вони коштують від 329 до 499 леїв — гарний подарунок або десерт до свята. У тій самій частині вулиці — театр «Сатирікус» і кінотеатр Odeon.",
    ru: "Визитная карточка заведения — авторские эклеры: классические, мини и даже солёные «ужинные». Их продают и наборами: на сайте они стоят от 329 до 499 леев — хороший подарок или десерт к празднику. В той же части улицы — театр «Сатирикус» и кинотеатр Odeon.",
    ro: "Cartea de vizită a localului sunt eclerele de autor: clasice, mini și chiar sărate, „de cină”. Se vând și în seturi: pe site costă între 329 și 499 de lei — un cadou bun sau un desert de sărbătoare. Pe aceeași porțiune a străzii sunt Teatrul „Satiricus” și cinematograful Odeon.",
  },
  'muzeul-national-arta': {
    uk: "Музей 1939 року заснували скульптор Александру Племеделе й художник Огюст Байєр; тепер у ньому понад 39 000 творів. Будівлю 1901 року спроєктував Александр Бернардацці, а гроші на гімназію дала княгиня Наталія Дадіані. Квиток коштує 50 леїв, для студентів і пенсіонерів 25, для школярів 10. В останню середу місяця вхід безкоштовний. Музей історії недалеко, тож за день можна встигнути обидва.",
    ru: "Музей в 1939 году основали скульптор Александру Плэмэдялэ и художник Огюст Байер; сейчас в нём более 39 000 произведений. Здание 1901 года спроектировал Александр Бернардацци, а деньги на гимназию дала княгиня Наталья Дадиани. Билет стоит 50 леев, для студентов и пенсионеров 25, для школьников 10. В последнюю среду месяца вход бесплатный. Музей истории недалеко, так что за день можно успеть оба.",
    ro: "Muzeul a fost fondat în 1939 de sculptorul Alexandru Plămădeală și pictorul Auguste Baillayre; azi are peste 39.000 de opere. Clădirea din 1901 a fost proiectată de Alexandru Bernardazzi, iar gimnaziul a fost finanțat de principesa Natalia Dadiani. Biletul costă 50 de lei, pentru studenți și pensionari 25, pentru elevi 10. În ultima miercuri a lunii intrarea e gratuită. Muzeul de istorie e aproape, deci le poți vedea pe ambele într-o zi.",
  },
  'zpatiu-sciusev': {
    uk: "Це радше спільнота, ніж класична галерея: незалежна платформа сучасного мистецтва збирає виставки, розмови з художниками та мультимедійні проєкти. Частину подій проводять в інших місцях: у 2026 році, наприклад, у будівлі Moldova Film на Хинчештському шосе. Тому спершу дивіться анонси на zpatiu.wordpress.com, а потім плануйте візит.",
    ru: "Это скорее сообщество, чем классическая галерея: независимая платформа современного искусства собирает выставки, разговоры с художниками и мультимедийные проекты. Часть событий проводят в других местах: в 2026 году, например, в здании Moldova Film на Хынчештском шоссе. Поэтому сначала смотрите анонсы на zpatiu.wordpress.com, а потом планируйте визит.",
    ro: "E mai degrabă o comunitate decât o galerie clasică: platforma independentă de artă contemporană adună expoziții, discuții cu artiști și proiecte multimedia. O parte din evenimente au loc în alte spații: în 2026, de exemplu, în clădirea Moldova Film de pe șos. Hâncești. De aceea verifică întâi anunțurile pe zpatiu.wordpress.com.",
  },
  'art-labyrinth-sciusev': {
    uk: "Каталоги позначають цю адресу як зачинену, тож спеціально сюди не їдьте. Сам будинок відомий як «Музей Земства»: це комплекс із чотирьох споруд, памʼятка національного значення, хоча музею тут тепер немає. За тією самою адресою ми маємо в каталозі платформу сучасного мистецтва Zpațiu. Поруч — Музей етнографії та природи.",
    ru: "Каталоги отмечают этот адрес как закрытый, поэтому специально сюда не поезжайте. Сам дом известен как «Музей Земства»: это комплекс из четырёх строений, памятник национального значения, хотя музея здесь сейчас нет. По тому же адресу у нас в каталоге есть платформа современного искусства Zpațiu. Рядом — Музей этнографии и природы.",
    ro: "Cataloagele marchează această adresă ca închisă, așa că nu veni special aici. Casa e cunoscută drept „Muzeul Zemstvei”: un complex din patru clădiri, monument de însemnătate națională, deși acum nu funcționează ca muzeu. La aceeași adresă avem în catalog platforma de artă contemporană Zpațiu. Alături e Muzeul de Etnografie și Istorie Naturală.",
  },
  'odeon-eminescu': {
    uk: "Кінотеатр у самому центрі, за тією самою адресою, що й театр «Сатирікус»: зручно для тих, хто не хоче їхати до торгових центрів. Розклад перевіряйте в день сеансу. Якщо фільму, який ви шукаєте, тут немає, гляньте афішу Cineplex: один із його кінотеатрів теж у центрі, на бульварі Штефана чел Маре, 103.",
    ru: "Кинотеатр в самом центре, по тому же адресу, что и театр «Сатирикус»: удобно для тех, кто не хочет ехать в торговые центры. Расписание проверяйте в день сеанса. Если фильма, который вы ищете, здесь нет, посмотрите афишу Cineplex: один из его кинотеатров тоже в центре, на бульваре Штефана чел Маре, 103.",
    ro: "Un cinematograf chiar în centru, la aceeași adresă cu Teatrul „Satiricus”: comod pentru cei care nu vor să meargă în centrele comerciale. Verifică programul în ziua filmului. Dacă filmul căutat nu rulează aici, vezi oferta Cineplex: unul dintre cinematografele rețelei e tot în centru, pe bd. Ștefan cel Mare 103.",
  },
  'teatrul-cehov': {
    uk: "Театр заснували 5 листопада 1934 року в Тирасполі, а 1940-го він переїхав до Кишинева. З 1945 року трупа грає в будівлі колишньої хоральної синагоги, колись головної в місті. Дитячі казки зазвичай починаються об 11:00, вечірні вистави — о 18:00 або 19:00; квитки є онлайн. Каса також відповідає у Viber і Telegram: +373 610 03 310. Поруч торговий центр Sun City і ресторан Fuior Gourmet.",
    ru: "Театр основали 5 ноября 1934 года в Тирасполе, а в 1940-м он переехал в Кишинёв. С 1945 года труппа играет в здании бывшей хоральной синагоги, когда-то главной в городе. Детские сказки обычно начинаются в 11:00, вечерние спектакли — в 18:00 или 19:00; билеты есть онлайн. Касса также отвечает в Viber и Telegram: +373 610 03 310. Рядом торговый центр Sun City и ресторан Fuior Gourmet.",
    ro: "Teatrul a fost fondat la 5 noiembrie 1934 la Tiraspol, iar în 1940 s-a mutat la Chișinău. Din 1945 trupa joacă în clădirea fostei sinagogi corale, cândva cea mai importantă din oraș. Poveștile pentru copii încep de obicei la 11:00, spectacolele de seară la 18:00 sau 19:00; biletele se găsesc online. Casa răspunde și pe Viber sau Telegram: +373 610 03 310. Alături sunt centrul comercial Sun City și restaurantul Fuior Gourmet.",
  },
  'teatrul-satiricus': {
    uk: "Повна назва — Національний театр «Satiricus I. L. Caragiale». У трупі понад 30 акторів, і грають вони не лише сатиру: восени 2026 року відбулася премʼєра «Приборкання норовливої», а в грудні театр возив «Макбета» до Японії. Телефоном театр відповідає з 09:00 до 18:00. Поруч кінотеатр Odeon і кафе Amor Amar.",
    ru: "Полное название — Национальный театр «Satiricus I. L. Caragiale». В труппе более 30 актёров, и играют они не только сатиру: осенью 2026 года состоялась премьера «Укрощения строптивой», а в декабре театр возил «Макбета» в Японию. По телефону театр отвечает с 09:00 до 18:00. Рядом кинотеатр Odeon и кафе Amor Amar.",
    ro: "Numele complet e Teatrul Național „Satiricus I. L. Caragiale”. Trupa are peste 30 de actori și nu joacă doar satiră: în toamna lui 2026 a avut loc premiera „Îmblânzirea scorpiei”, iar în decembrie teatrul a dus „Macbeth” în Japonia. La telefon teatrul răspunde între 09:00 și 18:00. Alături sunt cinematograful Odeon și cafeneaua Amor Amar.",
  },
  'teatrul-opera-balet': {
    uk: "Театр заснували 1957 року, а названий він на честь Марії Бієшу, славетної молдовської сопрано. У репертуарі опери, балети й гала-концерти, взимку — новорічні програми. Квитки коштують здебільшого 200–500 леїв. Дітей до 7 років на вистави не пускають, каса має перерву з 13:00 до 14:00. Точний час початку дивіться в розкладі на tnob.md: у різні дні він відрізняється. Недалеко кавʼярня KIVÉ, зручна для кави перед виставою.",
    ru: "Театр основали в 1957 году, а назван он в честь Марии Биешу, знаменитой молдавской сопрано. В репертуаре оперы, балеты и гала-концерты, зимой — новогодние программы. Билеты стоят в основном 200–500 леев. Детей до 7 лет на спектакли не пускают, у кассы перерыв с 13:00 до 14:00. Точное время начала смотрите в расписании на tnob.md: в разные дни оно отличается. Недалеко кофейня KIVÉ, удобная для кофе перед спектаклем.",
    ro: "Teatrul a fost fondat în 1957 și poartă numele Mariei Bieșu, celebra soprană moldoveancă. În repertoriu sunt opere, balete și concerte de gală, iar iarna — programe de sărbători. Biletele costă de regulă 200–500 de lei. Copiii sub 7 ani nu sunt admiși la spectacole, iar casa are pauză între 13:00 și 14:00. Ora exactă verific-o în programul de pe tnob.md: diferă de la o zi la alta. Aproape e cafeneaua KIVÉ, bună înainte de spectacol.",
  },
  'global-fitness-mircea': {
    uk: "Невеликий клуб на 300 м², де тренуються без натовпу. Є тренажери Inpulse, комплекс Kinesis, йога, сауна, солярій і масажний кабінет, а для підлітків 12–18 років — секція карате. Почати можна з пробного тренування.",
    ru: "Небольшой клуб на 300 м², где тренируются без толпы. Есть тренажёры Inpulse, комплекс Kinesis, йога, сауна, солярий и массажный кабинет, а для подростков 12–18 лет — секция каратэ. Начать можно с пробной тренировки.",
    ro: "Un club mic, de 300 m², unde te antrenezi fără aglomerație. Are aparate Inpulse, complexul Kinesis, yoga, saună, solar și cabinet de masaj, iar pentru adolescenții de 12–18 ani — secție de karate. Poți începe cu un antrenament de probă.",
  },
  'energy-fitness-dacia': {
    uk: "Мережа працює з 1 квітня 2009 року й пропонує понад 30 групових програм, зокрема Les Mills. У клубах є кардіозона, вільні ваги, сайкл-студія, зали єдиноборств, сауни та басейн; що саме доступне на Дачії, уточніть на рецепції. Поруч цілодобова кавʼярня Pause Café.",
    ru: "Сеть работает с 1 апреля 2009 года и предлагает более 30 групповых программ, в том числе Les Mills. В клубах есть кардиозона, свободные веса, сайкл-студия, залы единоборств, сауны и бассейн; что именно доступно на Дачии, уточните на рецепции. Рядом круглосуточная кофейня Pause Café.",
    ro: "Rețeaua activează din 1 aprilie 2009 și oferă peste 30 de programe de grup, inclusiv Les Mills. În cluburi sunt zonă cardio, greutăți libere, studio de cycling, săli de arte marțiale, saune și piscină; ce anume e disponibil pe Dacia, întreabă la recepție. Alături e cafeneaua non-stop Pause Café.",
  },
  'spa-roxen-cojocarilor': {
    uk: "Спа розташоване в невеликому готелі на 19 номерів. Тут є критий басейн із зоною відпочинку, сауна з дубового дерева з панеллю з гімалайської солі та хамам; працюють душові, роздягальні й окреме меню для гостей спа. У будні відчиняються аж опівдні, тож для ранкового плавання краще вихідні, з 10:00. Цін на сайті немає: зателефонуйте й спитайте про вартість, тривалість візиту та чи приймають гостей, які не живуть у готелі.",
    ru: "Спа находится в небольшом отеле на 19 номеров. Здесь есть крытый бассейн с зоной отдыха, сауна из дубового дерева с панелью из гималайской соли и хамам; работают душевые, раздевалки и отдельное меню для гостей спа. В будни открываются только в полдень, поэтому для утреннего плавания лучше выходные, с 10:00. Цен на сайте нет: позвоните и спросите о стоимости, длительности визита и о том, принимают ли гостей, которые не живут в отеле.",
    ro: "Spa-ul se află într-un hotel mic, cu 19 camere. Are piscină acoperită cu zonă de relaxare, saună din lemn de stejar cu panou de sare de Himalaya și hammam, plus dușuri, vestiare și un meniu separat pentru oaspeții spa-ului. În zilele lucrătoare se deschide abia la prânz, așa că pentru înot dimineața alege weekendul, de la 10:00. Prețurile nu sunt pe site: sună și întreabă cât costă, cât durează vizita și dacă sunt primiți și cei care nu stau la hotel.",
  },
  'gradina-zoologica-chisinau': {
    uk: "Зоопарк відкрили 1978 року. На 25 гектарах живе близько 120 видів, серед них є занесені до Червоної книги Молдови та списку МСОП: хижаки, копитні, примати, птахи. На неспішний огляд з дитиною закладіть дві-три години. Ціни з 1 січня 2027 року: дорослий квиток 80 леїв у касі або 70 онлайн, для студентів і пенсіонерів 45 або 40, для школярів 7–18 років 25 або 20, до 7 років безкоштовно. Екскурсія для групи до 10 людей — 300 леїв. Улітку каси працюють довше, ніж узимку.",
    ru: "Зоопарк открыли в 1978 году. На 25 гектарах живёт около 120 видов, среди них есть занесённые в Красную книгу Молдовы и список МСОП: хищники, копытные, приматы, птицы. На неспешный осмотр с ребёнком заложите два-три часа. Цены с 1 января 2027 года: взрослый билет 80 леев в кассе или 70 онлайн, для студентов и пенсионеров 45 или 40, для школьников 7–18 лет 25 или 20, до 7 лет бесплатно. Экскурсия для группы до 10 человек — 300 леев. Летом кассы работают дольше, чем зимой.",
    ro: "Grădina Zoologică a fost inaugurată în 1978. Pe 25 de hectare trăiesc circa 120 de specii, unele incluse în Cartea Roșie a Moldovei și în lista IUCN: prădători, copitate, primate, păsări. Pentru o vizită fără grabă cu copilul rezervă două-trei ore. Prețuri de la 1 ianuarie 2027: biletul pentru adulți costă 80 de lei la casă sau 70 online, pentru studenți și pensionari 45 sau 40, pentru elevii de 7–18 ani 25 sau 20, sub 7 ani gratuit. Excursia pentru un grup de până la 10 persoane costă 300 de lei. Vara casele lucrează mai mult decât iarna.",
  },
  'scuarul-george-cosbuc': {
    uk: "Джордже Кошбук — румунський поет, відомий віршами про село й перекладом «Божественної комедії» Данте. Сквер зручний як коротка зупинка: по кебаб до Star Kebab чи десерт до Dulcinella звідси кілька хвилин. Територія відкрита цілодобово, вхід вільний.",
    ru: "Джордже Кошбук — румынский поэт, известный стихами о селе и переводом «Божественной комедии» Данте. Сквер удобен как короткая остановка: за кебабом в Star Kebab или десертом в Dulcinella отсюда несколько минут. Территория открыта круглосуточно, вход свободный.",
    ro: "George Coșbuc a fost un poet român, cunoscut pentru versurile despre sat și traducerea „Divinei Comedii” a lui Dante. Scuarul e bun ca oprire scurtă: până la Star Kebab sau desertul de la Dulcinella sunt câteva minute. E deschis non-stop, intrarea e liberă.",
  },
  'scuarul-aldea-teodorovici': {
    uk: "Дойна й Іон Алдя-Теодорович — подружжя співаків, чиї пісні стали голосом національного відродження кінця 1980-х; обоє загинули в автокатастрофі 1992 року. Сквер — місце памʼяті про них. Поруч кавʼярні Bănulescu та Bellucci, де можна посидіти після прогулянки.",
    ru: "Дойна и Ион Алдя-Теодорович — супруги-певцы, чьи песни стали голосом национального возрождения конца 1980-х; оба погибли в автокатастрофе в 1992 году. Сквер — место памяти о них. Рядом кофейни Bănulescu и Bellucci, где можно посидеть после прогулки.",
    ro: "Doina și Ion Aldea-Teodorovici au fost soți și cântăreți ale căror cântece au devenit vocea renașterii naționale de la sfârșitul anilor 1980; ambii au murit într-un accident de mașină în 1992. Scuarul e un loc de memorie. Alături sunt cafenelele Bănulescu și Bellucci, bune după plimbare.",
  },
  'strada-valea-trandafirilor': {
    uk: "Алея лежить біля однойменного парку, тож прогулянку легко продовжити до озер. Це спокійний варіант для короткого виходу, коли на весь парк немає часу. По дорозі — сад метеликів Befly Garden і ресторан Vatra Veche, відкритий до півночі.",
    ru: "Аллея находится у одноимённого парка, так что прогулку легко продолжить к озёрам. Это спокойный вариант для короткого выхода, когда на весь парк нет времени. По дороге — сад бабочек Befly Garden и ресторан Vatra Veche, открытый до полуночи.",
    ro: "Aleea se află lângă parcul cu același nume, deci plimbarea se continuă ușor spre lacuri. E o variantă liniștită pentru o ieșire scurtă, când nu ai timp de tot parcul. Pe drum sunt grădina cu fluturi Befly Garden și restaurantul Vatra Veche, deschis până la miezul nopții.",
  },
  'padure-parc-buiucani': {
    uk: "Зелена зона біля Calea Ieșilor для пробіжок і неспішних прогулянок. Це природна ділянка, а не парк з інфраструктурою, тож воду й перекус беріть із собою. У тому самому районі — казковий парк «Insulele Basmelor» і каскад озер Ла Ізвор: разом вийде довгий маршрут Буюканами.",
    ru: "Зелёная зона у Calea Ieșilor для пробежек и неспешных прогулок. Это природный участок, а не парк с инфраструктурой, поэтому воду и перекус берите с собой. В том же районе — сказочный парк «Insulele Basmelor» и каскад озёр Ла Извор: вместе выйдет длинный маршрут по Буюканам.",
    ro: "O zonă verde lângă Calea Ieșilor, bună pentru alergare și plimbări fără grabă. E un teren natural, nu un parc cu infrastructură, așa că ia cu tine apă și o gustare. În aceeași zonă sunt parcul „Insulele Basmelor” și lacurile din La Izvor: împreună fac un traseu lung prin Buiucani.",
  },
  'gradina-sarmizegetusa': {
    uk: "Сармізеджетуса — столиця давньої Дакії, звідси й назва скверу. Місце спокійне й сусідське: посидіти на лавці, погуляти з дитиною, перепочити між справами на бульварі Куза Воде. Ковриг можна взяти в Covrigo неподалік, а каву — у цілодобовому Pause Café на Дачії.",
    ru: "Сармизегетуза — столица древней Дакии, отсюда и название сквера. Место спокойное и соседское: посидеть на лавке, погулять с ребёнком, передохнуть между делами на бульваре Куза Водэ. Ковриг можно взять в Covrigo неподалёку, а кофе — в круглосуточном Pause Café на Дачии.",
    ro: "Sarmizegetusa a fost capitala Daciei antice, de aici și numele scuarului. E un loc liniștit, de cartier: stai pe o bancă, te plimbi cu copilul, faci o pauză între treburi pe bulevardul Cuza Vodă. Un covrig găsești la Covrigo, în apropiere, iar cafea — la Pause Café, non-stop, pe Dacia.",
  },
  'palatul-republicii': {
    uk: "Палац приймає офіційні події з 1984 року; тоді він називався «Зала дружби», а теперішню назву отримав у 1990-х. Усередині просторі фоє, зали для заходів і власна кухня. Потрапити туди найпростіше на подію, а от фасад можна роздивитися будь-якого дня. Поруч сквер Миколи Гоголя.",
    ru: "Дворец принимает официальные события с 1984 года; тогда он назывался «Зал дружбы», а нынешнее название получил в 1990-х. Внутри просторные фойе, залы для мероприятий и собственная кухня. Попасть туда проще всего на событие, а вот фасад можно рассмотреть в любой день. Рядом сквер Николая Гоголя.",
    ro: "Palatul găzduiește evenimente oficiale din 1984; atunci se numea „Sala Prieteniei”, iar denumirea actuală a primit-o în anii 1990. Înăuntru sunt holuri spațioase, săli pentru evenimente și bucătărie proprie. Cel mai simplu ajungi acolo la un eveniment, dar fațada o poți admira în orice zi. Alături e scuarul Nikolai Gogol.",
  },
  'belvedere-maria-dragan': {
    uk: "Марія Дреган — відома молдовська виконавиця народних пісень. Майданчик далеко від центру й інших місць каталогу, тож їдьте сюди спеціально — машиною чи таксі, найкраще до заходу сонця. Візьміть воду й теплий одяг: на відкритому місці буває вітряно.",
    ru: "Мария Дрэган — известная молдавская исполнительница народных песен. Площадка далеко от центра и других мест каталога, поэтому поезжайте сюда специально — на машине или такси, лучше всего к закату. Возьмите воду и тёплую одежду: на открытом месте бывает ветрено.",
    ro: "Maria Drăgan a fost o cunoscută interpretă moldoveancă de muzică populară. Punctul e departe de centru și de alte locuri din catalog, așa că vino special — cu mașina sau taxiul, cel mai bine la apus. Ia apă și haine mai groase: în loc deschis poate bate vântul.",
  },
  'pictura-murala-dolos': {
    uk: "Мурал — частина проєкту #UnArtOraș із роботами вуличних художників. Його легко додати до прогулянки між музеєм етнографії та сквером Матеєвича. Щоб стіна помістилася в кадр повністю, відійдіть на протилежний бік вулиці; зручніше знімати в похмурий день, без різких тіней.",
    ru: "Мурал — часть проекта #UnArtOraș с работами уличных художников. Его легко добавить к прогулке между музеем этнографии и сквером Матеевича. Чтобы стена поместилась в кадр целиком, отойдите на противоположную сторону улицы; удобнее снимать в пасмурный день, без резких теней.",
    ro: "Murala face parte din proiectul de artă stradală #UnArtOraș. E ușor de inclus într-o plimbare între Muzeul de Etnografie și scuarul Mateevici. Ca să încapă tot peretele în cadru, treci pe partea opusă a străzii; cel mai comod se fotografiază într-o zi noroasă, fără umbre dure.",
  },
  'biblioteca-publica-drept': {
    uk: "Спеціалізована бібліотека для студентів-юристів і тих, хто сам розбирається у своїй справі: щороку надходять нові книжки з права, є юридична періодика та цифрова колекція. Тут навчають цифрових навичок і презентують видання. Працює в будні з 09:00 до 19:00, у неділю з 10:00 до 17:00.",
    ru: "Специализированная библиотека для студентов-юристов и тех, кто сам разбирается в своём деле: каждый год поступают новые книги по праву, есть юридическая периодика и цифровая коллекция. Здесь проводят обучение цифровым навыкам и презентации изданий. Работает в будни с 09:00 до 19:00, в воскресенье с 10:00 до 17:00.",
    ro: "O bibliotecă specializată pentru studenții la drept și pentru cei care își studiază singuri cazul: în fiecare an intră cărți juridice noi, există periodice de profil și o colecție digitală. Aici au loc instruiri digitale și lansări de carte. Lucrează în zilele lucrătoare între 09:00 și 19:00, duminica între 10:00 și 17:00.",
  },
  'biblioteca-ion-creanga': {
    uk: "Національна бібліотека для дітей: крім абонемента, тут працюють гуртки, проходять конкурси, виставки та зустрічі з письменниками. Обирають «Книгу року», а кампанія «Să citim împreună!» заохочує читати разом. Є матеріали й російською мовою. Зручно зайти з дитиною після школи: у будні відчинено до 17:00.",
    ru: "Национальная библиотека для детей: кроме абонемента, здесь работают кружки, проходят конкурсы, выставки и встречи с писателями. Выбирают «Книгу года», а кампания «Să citim împreună!» поощряет читать вместе. Есть материалы и на русском языке. Удобно зайти с ребёнком после школы: в будни открыто до 17:00.",
    ro: "Biblioteca Națională pentru Copii: pe lângă împrumutul de cărți, aici sunt cluburi, concursuri, expoziții și întâlniri cu scriitori. Se alege „Cartea anului”, iar campania „Să citim împreună!” încurajează lectura. Există și materiale în limba rusă. E comod de intrat cu copilul după școală: în zilele lucrătoare e deschis până la 17:00.",
  },
  'zard-art-lab': {
    uk: "Студія називає себе простором для експериментів і відкриттів: дитина не перемальовує зразок, а шукає власне рішення, зокрема в кераміці. Це заняття для дітей, а не вечір для дорослої компанії. Ціни та вік груп у відкритих джерелах не вказано, тож спитайте перед записом. Недалеко бібліотека «Adam Mickiewicz» і ресторан La Plăcinte.",
    ru: "Студия называет себя пространством для экспериментов и открытий: ребёнок не перерисовывает образец, а ищет собственное решение, в том числе в керамике. Это занятия для детей, а не вечер для взрослой компании. Цены и возраст групп в открытых источниках не указаны, поэтому спросите перед записью. Недалеко библиотека «Adam Mickiewicz» и ресторан La Plăcinte.",
    ro: "Atelierul se descrie ca un spațiu pentru experimente și descoperiri: copilul nu copiază un model, ci caută propria soluție, inclusiv în ceramică. Sunt activități pentru copii, nu o seară pentru un grup de adulți. Prețurile și vârsta grupelor nu apar în surse publice, așa că întreabă înainte de înscriere. Nu departe sunt biblioteca „Adam Mickiewicz” și restaurantul La Plăcinte.",
  },
  'casa-de-creatie-eminescu': {
    uk: "Центр носить імена Петра Алія та Крістіни Мірон. Будинок внесено до реєстру памʼяток національного значення, тож на фасад варто подивитися, навіть якщо двері зачинені. Афіші в інтернеті немає: про виставки й заняття питайте телефоном. Поруч можна повечеряти в Buffalo Steak House або взяти бургер в Uptown Café.",
    ru: "Центр носит имена Петра Алия и Кристины Мирон. Дом внесён в реестр памятников национального значения, поэтому на фасад стоит посмотреть, даже если двери закрыты. Афиши в интернете нет: о выставках и занятиях спрашивайте по телефону. Рядом можно поужинать в Buffalo Steak House или взять бургер в Uptown Café.",
    ro: "Centrul poartă numele lui Piotr Alii și al Cristinei Miron. Casa e inclusă în registrul monumentelor de însemnătate națională, așa că fațada merită privită chiar dacă ușa e închisă. Nu există un program online: despre expoziții și activități întreabă la telefon. În apropiere poți lua cina la Buffalo Steak House sau un burger la Uptown Café.",
  },
  'ansamblul-joc': {
    uk: "«Жок» працює із серпня 1945 року, а назва походить від латинського jocus — радість, веселощі. Шістдесят років, з 1957-го до 2017-го, ансамбль вів Володимир Курбет: він їздив селами й збирав рухи, мелодії та деталі строїв. За даними ансамблю, він виступав у понад 70 країнах. Для дітей 6–18 років працює студія, запис за телефоном +373 681 35 207. На вулиці Mesager — база колективу, а великі концерти зазвичай в Опері: дати дивіться на bnjoc.md.",
    ru: "«Жок» работает с августа 1945 года, а название происходит от латинского jocus — радость, веселье. Шестьдесят лет, с 1957-го по 2017-й, ансамбль вёл Владимир Курбет: он ездил по сёлам и собирал движения, мелодии и детали костюмов. По данным ансамбля, он выступал более чем в 70 странах. Для детей 6–18 лет работает студия, запись по телефону +373 681 35 207. На улице Mesager — база коллектива, а большие концерты обычно в Опере: даты смотрите на bnjoc.md.",
    ro: "JOC activează din august 1945, iar numele vine din latinescul jocus — bucurie, veselie. Timp de șaizeci de ani, din 1957 până în 2017, ansamblul a fost condus de Vladimir Curbet, care a cutreierat satele și a adunat mișcări, melodii și detalii de port. Potrivit ansamblului, a evoluat în peste 70 de țări. Pentru copiii de 6–18 ani există un studio, înscrieri la +373 681 35 207. Pe strada Mesager e sediul colectivului, iar concertele mari au loc de obicei la Operă: datele sunt pe bnjoc.md.",
  },
  'scena-din-parc': {
    uk: "Сцена стоїть у сквері на вулиці Заїкіна, який мешканці разом з асоціацією Oberliht роками облаштовували в межах проєкту «Парк для громади». Це майданчик просто неба, тож його сезон — тепла пора року, а взимку тут просто тихий сквер. Недалеко Театр опери та балету й кавʼярня KIVÉ.",
    ru: "Сцена стоит в сквере на улице Заикина, который жители вместе с ассоциацией Oberliht годами обустраивали в рамках проекта «Парк для сообщества». Это площадка под открытым небом, поэтому её сезон — тёплое время года, а зимой здесь просто тихий сквер. Недалеко Театр оперы и балета и кофейня KIVÉ.",
    ro: "Scena se află în scuarul de pe strada Zaikin, pe care locuitorii, împreună cu asociația Oberliht, l-au amenajat ani la rând în proiectul „Un parc pentru comunitate”. E un spațiu în aer liber, deci sezonul lui e partea caldă a anului, iar iarna e doar un scuar liniștit. Aproape sunt Teatrul de Operă și Balet și cafeneaua KIVÉ.",
  },
  'kidland-riscani': {
    uk: "Критий майданчик виручає в дощ і мороз, коли гуляти надворі не варіант. Точну адресу, графік і ціни ми ще не підтвердили, тому перед поїздкою обовʼязково уточніть їх. Перевірені альтернативи для дітей — Wonderland в Atrium та Adventica в Port Mall.",
    ru: "Крытая площадка выручает в дождь и мороз, когда гулять на улице не вариант. Точный адрес, график и цены мы ещё не подтвердили, поэтому перед поездкой обязательно уточните их. Проверенные альтернативы для детей — Wonderland в Atrium и Adventica в Port Mall.",
    ro: "Un spațiu de joacă interior ajută când plouă sau e ger. Adresa exactă, programul și prețurile nu le-am confirmat încă, așa că verifică-le obligatoriu înainte de drum. Alternative sigure pentru copii sunt Wonderland din Atrium și Adventica din Port Mall.",
  },
  'tekwill-studentilor': {
    uk: "Головний центр екосистеми Tekwill: тут не лише здають робочі місця, а й проводять IT-курси, програми для бізнесу й конференції. За даними хабу, його зали приймають події до 800 учасників. Місце в коворкінгу коштує 300 леїв на день або від 2200 леїв на місяць: з інтернетом, принтером, водою, чаєм і кавою. Орендарі мають доступ цілодобово, є кабінки для дзвінків, тераса й парковка. Центри мережі працюють і в регіонах, а в Кишиневі є ще Fintech Hub при АСЕМ.",
    ru: "Главный центр экосистемы Tekwill: здесь не только сдают рабочие места, но и проводят IT-курсы, программы для бизнеса и конференции. По данным хаба, его залы принимают события до 800 участников. Место в коворкинге стоит 300 леев в день или от 2200 леев в месяц: с интернетом, принтером, водой, чаем и кофе. У арендаторов доступ круглосуточный, есть кабинки для звонков, терраса и парковка. Центры сети работают и в регионах, а в Кишинёве есть ещё Fintech Hub при АСЕМ.",
    ro: "Hubul central al ecosistemului Tekwill: aici nu doar se închiriază locuri de lucru, ci se țin și cursuri IT, programe pentru afaceri și conferințe. Potrivit hubului, sălile primesc evenimente de până la 800 de participanți. Un loc în coworking costă 300 de lei pe zi sau de la 2200 de lei pe lună, cu internet, imprimantă, apă, ceai și cafea. Chiriașii au acces 24/7, sunt cabine pentru apeluri, terasă și parcare. Rețeaua are centre și în regiuni, iar la Chișinău — și Fintech Hub de la ASEM.",
  },
  'ihub-31-august': {
    uk: "Хаб називає себе найдоступнішим коворкінгом міста: день роботи коштує від 63 леїв. До послуг резидентів швидкий інтернет, кухня, кава й чай, а спільні зони займають три поверхи. Є 8 переговорних, 4 конференц-зали й монітори на 24 або 27 дюймів; переговорну на 4 людини здають за 250 леїв на годину.",
    ru: "Хаб называет себя самым доступным коворкингом города: день работы стоит от 63 леев. К услугам резидентов быстрый интернет, кухня, кофе и чай, а общие зоны занимают три этажа. Есть 8 переговорных, 4 конференц-зала и мониторы на 24 или 27 дюймов; переговорную на 4 человека сдают за 250 леев в час.",
    ro: "Hubul se prezintă drept cel mai accesibil coworking din oraș: o zi de lucru costă de la 63 de lei. Rezidenții au internet rapid, bucătărie, cafea și ceai, iar zonele comune ocupă trei etaje. Sunt 8 săli de ședințe, 4 săli de conferințe și monitoare de 24 sau 27 inch; o sală pentru 4 persoane costă 250 de lei pe oră.",
  },
  '404-moldova-dacia': {
    uk: "Простір підходить невеликим командам, яким потрібні не лише столи, а й місце для зустрічі чи навчання. Поруч усе для перерви: McDonald's Botanica і цілодобова кавʼярня Pause Café. Ціни та вільні місця уточнюйте в коворкінгу: поки що ми їх не підтвердили.",
    ru: "Пространство подходит небольшим командам, которым нужны не только столы, но и место для встречи или обучения. Рядом всё для перерыва: McDonald's Botanica и круглосуточная кофейня Pause Café. Цены и свободные места уточняйте в коворкинге: пока мы их не подтвердили.",
    ro: "Spațiul e potrivit pentru echipe mici, care au nevoie nu doar de mese, ci și de un loc pentru întâlniri sau instruire. Alături e tot ce trebuie pentru pauză: McDonald's Botanica și cafeneaua non-stop Pause Café. Prețurile și locurile libere întreabă-le la coworking: deocamdată nu le-am confirmat.",
  },
  'kosmonavtika-bulgara': {
    uk: "Кавʼярня працює разом із крамницею: тут продають зерно від різних обсмажників, кавомолки й набори для пуроверу. Можна оформити підписку, і свіжу каву привозитимуть додому. Для подарунка кавоману це одна з найпростіших адрес у місті. Працює щодня з 08:00 до 22:00.",
    ru: "Кофейня работает вместе с магазином: здесь продают зерно от разных обжарщиков, кофемолки и наборы для пуровера. Можно оформить подписку, и свежий кофе будут привозить домой. Для подарка кофеману это одна из самых простых адресов в городе. Работает ежедневно с 08:00 до 22:00.",
    ro: "Cafeneaua funcționează împreună cu un magazin: aici se vând boabe de la diferiți prăjitori, râșnițe și seturi pentru pour-over. Se poate face abonament, iar cafeaua proaspătă vine acasă. Pentru un cadou unui pasionat de cafea e una dintre cele mai simple adrese din oraș. Lucrează zilnic între 08:00 și 22:00.",
  },
  'banulescu-cafe-bar': {
    uk: "Удень сюди можна прийти по каву й попрацювати, увечері — на келих молдовського вина, тож місце годиться і для ділової зустрічі, і для побачення. Є тераса. У будні відчинено з 09:00, у вихідні з 10:00, зачиняються завжди о 22:00. Поруч сквер Дойни та Іона Алдя-Теодорович.",
    ru: "Днём сюда можно прийти за кофе и поработать, вечером — на бокал молдавского вина, так что место годится и для деловой встречи, и для свидания. Есть терраса. В будни открыто с 09:00, в выходные с 10:00, закрываются всегда в 22:00. Рядом сквер Дойны и Иона Алдя-Теодорович.",
    ro: "Ziua poți veni la cafea și la lucru, seara — la un pahar de vin moldovenesc, deci locul e bun și pentru o întâlnire de afaceri, și pentru una romantică. Are terasă. În zilele lucrătoare e deschis de la 09:00, în weekend de la 10:00, iar închiderea e mereu la 22:00. În apropiere e scuarul Doina și Ion Aldea-Teodorovici.",
  },
  'stapinul-mesei-moscova': {
    uk: "Назва означає «господар столу» — і заклад справді може нагодувати повністю: сендвіч на обід, десерт і кава власного обсмажування. Працює щодня з 08:00 до 20:00, на бульварі Москова поруч ще дві кавʼярні та піцерія Andy's Pizza.",
    ru: "Название означает «хозяин стола» — и заведение действительно может накормить полностью: сэндвич на обед, десерт и кофе собственной обжарки. Работает ежедневно с 08:00 до 20:00, на бульваре Москова рядом ещё две кофейни и пиццерия Andy's Pizza.",
    ro: "Localul poate oferi o masă completă: sandviș la prânz, desert și cafea din prăjitoria proprie. Lucrează zilnic între 08:00 și 20:00, iar pe bulevardul Moscova, alături, mai sunt două cafenele și pizzeria Andy's Pizza.",
  },
  'kive-cafe-columna': {
    uk: "Десерти-«обманки» виглядають як справжні фрукти, а всередині мус — заради них сюди й варто йти. Столиків небагато, тож у вихідні місць може не бути; зручніше приходити в будні зранку, з 07:00. Поруч Театр опери та балету: кава з десертом перед виставою — гарний план.",
    ru: "Десерты-«обманки» выглядят как настоящие фрукты, а внутри мусс — ради них сюда и стоит идти. Столиков немного, поэтому в выходные мест может не быть; удобнее приходить в будни утром, с 07:00. Рядом Театр оперы и балета: кофе с десертом перед спектаклем — хороший план.",
    ro: "Deserturile arată ca niște fructe adevărate, iar înăuntru e mousse — pentru ele merită să vii. Mesele sunt puține, deci în weekend s-ar putea să nu fie locuri; mai comod e în zilele lucrătoare, dimineața, de la 07:00. Aproape e Teatrul de Operă și Balet: o cafea cu desert înainte de spectacol e un plan bun.",
  },
  'parcul-alunelul': {
    uk: "Меморіал нагадує про погром 1903 року — одну з найтрагічніших сторінок історії міста; варто зупинитися біля нього на кілька хвилин. Сам парк невеликий, його легко обійти за пів години. Перекусити можна поруч у McDonald's Zity або взяти круасан у пекарні Granier.",
    ru: "Мемориал напоминает о погроме 1903 года — одной из самых трагичных страниц истории города; стоит остановиться у него на несколько минут. Сам парк небольшой, его легко обойти за полчаса. Перекусить можно рядом в McDonald's Zity или взять круассан в пекарне Granier.",
    ro: "Memorialul amintește de pogromul din 1903, una dintre cele mai tragice pagini din istoria orașului; merită să te oprești lângă el câteva minute. Parcul e mic și se parcurge ușor în jumătate de oră. De gustat ceva găsești alături, la McDonald's Zity, sau un croissant la patiseria Granier.",
  },
  'biblioteca-onisifor-ghibu': {
    uk: "Бібліотека названа на честь педагога й громадського діяча Онісіфора Гібу; на його памʼять проводять «Дні Гібу» з літературними зустрічами. Зручно, що вона працює в неділю, з 10:00 до 18:00, а вихідний — субота. Поруч сквер Миколи Гоголя: гарне місце, щоб вийти з книжкою в теплу погоду.",
    ru: "Библиотека названа в честь педагога и общественного деятеля Онисифора Гибу; в его память проводят «Дни Гибу» с литературными встречами. Удобно, что она работает в воскресенье, с 10:00 до 18:00, а выходной — суббота. Рядом сквер Николая Гоголя: хорошее место, чтобы выйти с книгой в тёплую погоду.",
    ro: "Biblioteca poartă numele pedagogului și omului public Onisifor Ghibu; în memoria lui se organizează „Zilele Ghibu”, cu întâlniri literare. E comod că lucrează duminica, între 10:00 și 18:00, iar ziua liberă e sâmbăta. Alături e scuarul Nikolai Gogol, bun pentru o carte în aer liber când e cald.",
  },
  'scuarul-mihai-eminescu': {
    uk: "Зручне місце, щоб дочекатися початку концерту чи вистави: до Органного залу й Національного театру звідси близько хвилини. Можна принести свої шахи й зайняти столик. Солодке беріть неподалік: на бульварі є шоколадна крамниця Rifero та McDonald's Centru.",
    ru: "Удобное место, чтобы подождать начала концерта или спектакля: до Органного зала и Национального театра отсюда около минуты. Можно принести свои шахматы и занять столик. Сладкое берите неподалёку: на бульваре есть шоколадный магазин Rifero и McDonald's Centru.",
    ro: "Un loc comod de așteptat începutul unui concert sau spectacol: până la Sala cu Orgă și Teatrul Național e cam un minut. Poți veni cu propriul set de șah și ocupa o masă. Dulciuri găsești în apropiere: pe bulevard sunt magazinul de ciocolată Rifero și McDonald's Centru.",
  },
  'complexul-memorial-eternitate': {
    uk: "Це місце памʼяті, тож біля вічного вогню поводьтеся тихо. Зелена зона навколо годиться для спокійної прогулянки, вхід вільний. Поруч бістро The BOX, а приблизно за пів кілометра — McDonald's Telecentru.",
    ru: "Это место памяти, поэтому у вечного огня ведите себя тихо. Широкие дорожки и зелень вокруг годятся для спокойной прогулки, вход свободный в любой день. Рядом бистро The BOX, а примерно в полукилометре — McDonald's Telecentru.",
    ro: "E un loc de memorie, așa că lângă focul veșnic păstrează liniștea. Spațiul verde din jur e bun pentru o plimbare calmă, intrarea fiind liberă. Alături e bistroul The BOX, iar la circa jumătate de kilometru — McDonald's Telecentru.",
  },
  'wine-gogh-puskin': {
    uk: "Місце на тій самій «гастрономічній» частині вулиці Пушкіна, що й Fuior Gourmet, тож удвох легко вирішити вже дорогою. Формат вечірній: стейк і келих молдовського вина. Графік і ціни в нашому каталозі поки не підтверджені, краще зателефонувати заздалегідь. Після вечері поруч пішохідна вулиця Євгена Доги.",
    ru: "Место на той же «гастрономической» части улицы Пушкина, что и Fuior Gourmet, так что вдвоём легко решить уже по дороге. Формат вечерний: стейк и бокал молдавского вина. График и цены в нашем каталоге пока не подтверждены, лучше позвонить заранее. После ужина рядом пешеходная улица Евгения Доги.",
    ro: "Se află pe aceeași porțiune „gastronomică” a străzii Pușkin ca Fuior Gourmet, deci alegerea se poate face chiar pe drum. E un format de seară: steak și un pahar de vin moldovenesc. Programul și prețurile nu sunt încă confirmate în catalogul nostru, așa că sună din timp. După cină, strada pietonală Eugen Doga e alături.",
  },
  'kebab-city-traian': {
    uk: "Один із найдешевших варіантів поїсти на Ботаніці: з 11:00 до 16:00 діє бізнес-ланч, а ціни в меню починаються від 39 леїв. Середній курячий кебаб важить 350 г, великий — 450 г. Решта меню — до 150 леїв. Є айран, лимонад і доставка.",
    ru: "Один из самых дешёвых вариантов поесть на Ботанике: с 11:00 до 16:00 действует бизнес-ланч, цены в меню начинаются от 39 леев. Средний куриный кебаб весит 350 г, большой — 450 г. Остальное меню — до 150 леев. Есть айран, лимонад и доставка.",
    ro: "Una dintre cele mai ieftine variante de a mânca la Botanica: între 11:00 și 16:00 e business lunch, iar prețurile din meniu pornesc de la 39 de lei. Kebabul mic de pui are 350 g, cel mare — 450 g. Restul meniului ajunge până la 150 de lei. Sunt ayran, limonadă și livrare.",
  },
  'chisinau-bouldering-project': {
    uk: "Перший візит коштує 200 леїв плюс 30 за прокат скельних туфель, інструктаж входить у ціну. Стіни близько 4 метрів, під ними мʼякі мати, мотузки й партнер не потрібні. Складність позначена кольором наліпок, тож новачок легко знайде своє. З батьками приймають дітей будь-якого віку. Зал працює з 2018 року, вхід — у будівлі на території парковки.",
    ru: "Первый визит стоит 200 леев плюс 30 за прокат скальников, инструктаж входит в цену. Стены около 4 метров, под ними мягкие маты, верёвки и партнёр не нужны. Сложность обозначена цветом наклеек, так что новичок легко найдёт своё. С родителями принимают детей любого возраста. Зал работает с 2018 года, вход — в здании внутри парковки.",
    ro: "Prima vizită costă 200 de lei plus 30 pentru închirierea încălțămintei, instructajul fiind inclus. Pereții au circa 4 metri, dedesubt sunt saltele moi, iar frânghiile și partenerul nu sunt necesare. Dificultatea e marcată prin culoarea etichetelor. Împreună cu părinții sunt primiți copii de orice vârstă. Sala există din 2018, intrarea e în clădirea din interiorul parcării.",
  },
  'doordom-escape-room': {
    uk: "DoorDom робить квести з 2021 року. На Matei Basarab 2 — «Мафія», «Рагнарок» і «Самурай», на бульварі Москова, 14/1 — «Бункер» і «Готель». Гра триває від 75 до 100 хвилин, більшість розрахована на 2–7 гравців. Ціна за всю команду — від 900 леїв за двох до 2250 за сімох. У «Рагнароку» є режим, де за помилку бʼє струмом, але можна грати й без нього. Новачкам простіше почати з «Бункера».",
    ru: "DoorDom делает квесты с 2021 года. На Matei Basarab 2 — «Мафия», «Рагнарёк» и «Самурай», на бульваре Москова, 14/1 — «Бункер» и «Отель». Игра длится от 75 до 100 минут, большинство рассчитано на 2–7 игроков. Цена за всю команду — от 900 леев за двоих до 2250 за семерых. В «Рагнарёке» есть режим, где за ошибку бьёт током, но можно играть и без него. Новичкам проще начать с «Бункера».",
    ro: "DoorDom creează camere din 2021. Pe Matei Basarab 2 sunt „Mafia”, „Ragnarok” și „Samurai”, iar pe bd. Moscova 14/1 — „Buncărul” și „Hotelul”. Un joc durează între 75 și 100 de minute, majoritatea fiind pentru 2–7 jucători. Prețul pentru toată echipa e de la 900 de lei pentru doi până la 2250 pentru șapte. În „Ragnarok” există un mod în care greșelile se plătesc cu un mic șoc electric, dar se poate juca și fără. Începătorilor le e mai ușor cu „Buncărul”.",
  },
  'scuarul-nicolae-gogol': {
    uk: "Сквер лежить між Палацом Республіки й бібліотекою «Onisifor Ghibu», тож це природне місце для паузи з книжкою. За кілька хвилин пішки — Art-Labyrinth і музей історії. Каву краще принести із собою.",
    ru: "Сквер находится между Дворцом Республики и библиотекой «Onisifor Ghibu», так что это естественное место для паузы с книгой. В нескольких минутах пешком — Art-Labyrinth и музей истории. Кофе лучше принести с собой.",
    ro: "Scuarul se află între Palatul Republicii și biblioteca „Onisifor Ghibu”, deci e un loc firesc pentru o pauză cu o carte. La câteva minute pe jos sunt Art-Labyrinth și Muzeul de Istorie. Cafeaua e mai bine s-o aduci cu tine.",
  },
  'scuarul-bucuriei': {
    uk: "«Букурія» румунською означає «радість», а ще так називається відома молдовська кондитерська фабрика. Велодоріжка робить сквер зручним для короткої поїздки. Поруч Rozmarin Urban Cafe для сніданку та пекарня Granier, тож ранок тут складається сам собою.",
    ru: "«Букурия» по-румынски означает «радость», а ещё так называется известная молдавская кондитерская фабрика. Велодорожка делает сквер удобным для короткой поездки. Рядом Rozmarin Urban Cafe для завтрака и пекарня Granier, так что утро здесь складывается само собой.",
    ro: "„Bucuria” e și numele cunoscutei fabrici moldovenești de dulciuri. Pista de biciclete face scuarul potrivit pentru o tură scurtă. Alături sunt Rozmarin Urban Cafe pentru micul dejun și patiseria Granier, deci dimineața se aranjează de la sine.",
  },
  'parcul-valea-farmecelor': {
    uk: "Назва перекладається як «Долина чарів». Парк лежить поруч із зоопарком і Ботанічним садом, тож його зручно додати до сімейного дня на Ботаніці як спокійну паузу після вольєрів. Візьміть плед і воду. Після прогулянки недалеко Don Cezar з дитячим майданчиком.",
    ru: "Название переводится как «Долина чар». Парк лежит рядом с зоопарком и Ботаническим садом, поэтому его удобно добавить к семейному дню на Ботанике как спокойную паузу после вольеров. Возьмите плед и воду. После прогулки недалеко Don Cezar с детской площадкой.",
    ro: "Parcul se află lângă Grădina Zoologică și Grădina Botanică, deci e ușor de adăugat la o zi în familie la Botanica, ca pauză liniștită după vizita la animale. Ia o pătură și apă. După plimbare, nu departe e Don Cezar, cu teren de joacă pentru copii.",
  },
  'leonard-caffe-testemitanu': {
    uk: "Кавʼярня стоїть у районі Малина Міке, на вулиці Ніколає Тестеміцану. Відчиняється о 07:00, тож зручна для ранкової кави перед справами. Є Wi-Fi і книжки, які можна почитати на місці, працює щодня до 21:00.",
    ru: "Кофейня стоит в районе Малина Микэ, на улице Николае Тестемицану. Открывается в 07:00, поэтому удобна для утреннего кофе перед делами. Есть Wi-Fi и книги, которые можно почитать на месте, работает ежедневно до 21:00.",
    ro: "Cafeneaua se află în zona Malina Mică, pe strada Nicolae Testemițanu. Se deschide la 07:00, deci e comodă pentru cafeaua de dimineață, înainte de treburi. Are Wi-Fi și cărți de citit pe loc, lucrează zilnic până la 21:00.",
  },
  'libros-cafe-alecsandri': {
    uk: "Місце для тих, кому книжка важливіша за ноутбук: можна погортати видання, випити чаю й піти з покупкою. Кавʼярня стоїть трохи осторонь головного бульвару, але театр «Сатирікус» і кінотеатр Odeon недалеко — зручно зазирнути перед сеансом. Графік ми не підтвердили, краще уточнити заздалегідь.",
    ru: "Место для тех, кому книга важнее ноутбука: можно полистать издания, выпить чаю и уйти с покупкой. Кофейня стоит чуть в стороне от главного бульвара, но театр «Сатирикус» и кинотеатр Odeon недалеко — удобно заглянуть перед сеансом. График мы не подтвердили, лучше уточнить заранее.",
    ro: "Un loc pentru cei care preferă cartea laptopului: răsfoiești volume, bei un ceai și pleci cu o cumpărătură. Cafeneaua e puțin retrasă de bulevardul principal, dar Teatrul „Satiricus” și cinematograful Odeon nu sunt departe — comod înainte de spectacol. Programul nu l-am confirmat, verifică-l din timp.",
  },
  'crema-cafea-chisinau': {
    uk: "Кавʼярня на вулиці 31 серпня, де стоять і музеї з бібліотеками, тож це логічна зупинка між ними. Кава тут на 100% арабіці, без суміші з робустою. Поруч BIOrganic Raw Café — там можна поїсти, якщо самої випічки замало.",
    ru: "Кофейня на улице 31 августа, где находятся и музеи с библиотеками, так что это логичная остановка между ними. Кофе здесь на 100% арабике, без смеси с робустой. Рядом BIOrganic Raw Café — там можно поесть, если одной выпечки мало.",
    ro: "Cafeneaua e pe strada 31 August, aceeași pe care se află muzee și biblioteci, deci e o oprire firească între ele. Cafeaua e 100% arabica, fără amestec cu robusta. Alături e BIOrganic Raw Café, unde poți mânca dacă patiseria nu ajunge.",
  },
  'community-business-center-gagarin': {
    uk: "Крім коворкінгу, тут здають окремі офіси, є цілодобовий доступ і охорона. Для подій передбачено зал до 150 людей з екраном на 165 дюймів, є переговорні з 4K-телевізорами. Поруч фітнес-клуб Alexia, а до торгового центру Atrium близько пів кілометра.",
    ru: "Кроме коворкинга, здесь сдают отдельные офисы, есть круглосуточный доступ и охрана. Для событий предусмотрен зал до 150 человек с экраном на 165 дюймов, есть переговорные с 4K-телевизорами. Рядом фитнес-клуб Alexia, а до торгового центра Atrium около полукилометра.",
    ro: "Pe lângă coworking, aici se închiriază birouri separate, cu acces și pază 24/7. Pentru evenimente există o sală de până la 150 de persoane cu ecran de 165 inch, precum și săli de ședințe cu televizoare 4K. Alături e clubul de fitness Alexia, iar centrul comercial Atrium e la circa jumătate de kilometru.",
  },
  'totem-coworking-decebal': {
    uk: "Формат можна обрати під свій графік: місце на день, на вихідні або закріплений стіл від семи днів. У тариф із постійним столом входять 5 годин переговорних. Є тихі зони, спільні простори, конференц-зал і кафетерій, а після роботи можна пройтися до парку Валя Трандафірілор.",
    ru: "Формат можно выбрать под свой график: место на день, на выходные или закреплённый стол от семи дней. В тариф с постоянным столом входят 5 часов переговорных. Есть тихие зоны, общие пространства, конференц-зал и кафетерий, а после работы можно пройтись до парка Валя Трандафирилор.",
    ro: "Formatul se alege după program: loc pentru o zi, pentru weekend sau birou fix de la șapte zile. Tariful cu birou permanent include 5 ore de sală de ședințe. Sunt zone de liniște, spații comune, sală de conferințe și cafenea, iar după lucru poți merge pe jos până în parcul Valea Trandafirilor.",
  },
  'fintech-hub-banulescu-bodoni': {
    uk: "Хаб зводить в одному місці фінансовий сектор, технологічні компанії та університет: крім робочих місць, тут проходять події й тематичні програми. День у коворкінгу коштує 300 леїв, місяць — 2500. Він зручний, якщо потрібен коворкінг у пішій доступності від центру, — головний Tekwill стоїть далі, на вулиці Студенцілор. Поруч кавʼярня Naringi, що працює з 07:30.",
    ru: "Хаб сводит в одном месте финансовый сектор, технологические компании и университет: кроме рабочих мест, здесь проходят события и тематические программы. День в коворкинге стоит 300 леев, месяц — 2500. Он удобен, если нужен коворкинг в пешей доступности от центра, — головной Tekwill стоит дальше, на улице Студенцилор. Рядом кофейня Naringi, работающая с 07:30.",
    ro: "Hubul reunește într-un singur loc sectorul financiar, companiile tech și mediul academic: pe lângă locurile de lucru, aici au loc evenimente și programe dedicate. O zi în coworking costă 300 de lei, o lună — 2500. E comod dacă ai nevoie de un coworking la distanță de mers pe jos de centru — Tekwill-ul principal e mai departe, pe strada Studenților. Alături e cafeneaua Naringi, deschisă de la 07:30.",
  },
  'poetry-coffeeshop-julius-meinl': {
    uk: "Julius Meinl — віденська кавова марка, а назва «Poetry» відсилає до традиції віденських кавʼярень, де писали вірші. Заклад стоїть на головному бульварі, тож це зручна пауза під час прогулянки. Поруч Miro Café, якщо захочеться повноцінного бранчу.",
    ru: "Julius Meinl — венская кофейная марка, а название «Poetry» отсылает к традиции венских кофеен, где писали стихи. Заведение стоит на главном бульваре, так что это удобная пауза во время прогулки. Рядом Miro Café, если захочется полноценного бранча.",
    ro: "Julius Meinl e o marcă vieneză de cafea, iar numele „Poetry” trimite la tradiția cafenelelor vieneze în care se scriau versuri. Localul e pe bulevardul principal, deci e o pauză comodă în timpul plimbării. Alături e Miro Café, dacă vrei un brunch adevărat.",
  },
  'miro-cafe-petru-movila': {
    uk: "Кухня тут цікавіша за звичайне кавʼяркове меню: смьорреброд зі скумбрією, пончики з креветками й лососевою ікрою, крем-суп із сочевиці на кокосовому молоці, лосось «Веллінгтон». Є окремі напої на матчі та еспресо з халвою й карамеллю. Ціни — від 45 до 390 леїв, для дітей окреме меню.",
    ru: "Кухня здесь интереснее обычного меню кофейни: смёрреброд со скумбрией, пончики с креветками и лососёвой икрой, крем-суп из чечевицы на кокосовом молоке, лосось «Веллингтон». Есть авторские напитки на матче и эспрессо с халвой и карамелью. Цены — от 45 до 390 леев, для детей отдельное меню.",
    ro: "Bucătăria e mai interesantă decât meniul obișnuit de cafenea: smørrebrød cu macrou, gogoși cu creveți și icre de somon, supă-cremă de linte cu lapte de cocos, somon Wellington. Sunt și băuturi de autor pe bază de matcha și espresso, cu halva și caramel. Prețurile sunt între 45 și 390 de lei, copiii au meniu separat.",
  },
  'bonjour-cafe-columna': {
    uk: "Кавʼярня стоїть поруч із Соборним парком і грузинським рестораном Tiflis, тож це зручна точка збору перед прогулянкою історичним центром. Відчиняється о 07:00: встигнете поснідати до відкриття музеїв. А до 23:00 тут можна випити чаю з десертом, коли багато кавʼярень уже зачинено.",
    ru: "Кофейня стоит рядом с Соборным парком и грузинским рестораном Tiflis, так что это удобная точка сбора перед прогулкой по историческому центру. Открывается в 07:00: успеете позавтракать до открытия музеев. А до 23:00 здесь можно выпить чаю с десертом, когда многие кофейни уже закрыты.",
    ro: "Cafeneaua e lângă Scuarul Catedralei și restaurantul georgian Tiflis, deci e un punct bun de întâlnire înainte de o plimbare prin centrul istoric. Se deschide la 07:00: ai timp de mic dejun înainte să se deschidă muzeele. Iar până la 23:00 mai poți bea un ceai cu desert, când multe cafenele sunt deja închise.",
  },
  'bouchee-stefan-cel-mare': {
    uk: "Стоїть у нижній частині бульвару, поруч з універмагом UNIC. Зручно взяти каву з випічкою і пройтися бульваром до Соборного парку. Працює щодня, зокрема в неділю, з 08:00 до 20:00.",
    ru: "Стоит в нижней части бульвара, рядом с универмагом UNIC. Удобно взять кофе с выпечкой и пройтись по бульвару до Соборного парка. Работает ежедневно, в том числе в воскресенье, с 08:00 до 20:00.",
    ro: "Se află în partea de jos a bulevardului, lângă magazinul UNIC. E comod să iei o cafea cu patiserie și să mergi pe bulevard până la Scuarul Catedralei. Lucrează zilnic, inclusiv duminica, între 08:00 și 20:00.",
  },
  'malldova-shopping-center': {
    uk: "MallDova відкрили 12 листопада 2008 року; це був перший у країні великий торговий центр такого формату, інвестиції становили близько 50 мільйонів євро. Тут же кінотеатр Cineplex і McDonald's. Узимку діють сезонні знижки, а перед святами — програма для дітей. Стоїть між центром і Ботанікою, тож їхати недалеко.",
    ru: "MallDova открыли 12 ноября 2008 года; это был первый в стране крупный торговый центр такого формата, инвестиции составили около 50 миллионов евро. Здесь же кинотеатр Cineplex и McDonald's. Зимой действуют сезонные скидки, а перед праздниками — программа для детей. Стоит между центром и Ботаникой, так что ехать недалеко.",
    ro: "MallDova a fost inaugurat la 12 noiembrie 2008; a fost primul centru comercial de mari dimensiuni din țară, cu o investiție de circa 50 de milioane de euro. Tot aici sunt Cineplex și McDonald's. Iarna sunt reduceri de sezon, iar înainte de sărbători — program pentru copii. Se află între Centru și Botanica, deci drumul e scurt.",
  },
  'atrium-albisoara-chisinau': {
    uk: "За даними центру, тут понад 165 магазинів, ресторани й тераси, а на сайті є 3D-тур: можна роздивитися поверхи ще вдома. Для дітей працює парк розваг Wonderland, для тих, хто прийшов із ноутбуком, — Wi-Fi. Зачиняється о 21:00, на годину раніше за MallDova і Port Mall.",
    ru: "По данным центра, здесь более 165 магазинов, рестораны и террасы, а на сайте есть 3D-тур: можно осмотреть этажи ещё дома. Для детей работает парк развлечений Wonderland, для тех, кто пришёл с ноутбуком, — Wi-Fi. Закрывается в 21:00, на час раньше MallDova и Port Mall.",
    ro: "Potrivit centrului, aici sunt peste 165 de magazine, restaurante și terase, iar pe site există un tur 3D: poți vedea etajele de acasă. Pentru copii e parcul de distracții Wonderland, iar pentru cei cu laptop — Wi-Fi. Se închide la 21:00, cu o oră mai devreme decât MallDova și Port Mall.",
  },
  'unic-stefan-cel-mare-chisinau': {
    uk: "Сюди заходять не лише по покупки, а й подивитися на міський універмаг старого зразка на початку бульвару. По каву — до пекарні Bouchee неподалік, а поруч McDonald's із цілодобовим McExpress. Графік перед візитом краще уточнити.",
    ru: "Сюда заходят не только за покупками, но и посмотреть на городской универмаг старого образца, работающий в одном и том же месте в начале бульвара. За кофе — в пекарню Bouchee неподалёку, а рядом McDonald's с круглосуточным McExpress. График перед визитом лучше уточнить.",
    ro: "Aici se vine nu doar la cumpărături, ci și pentru a vedea un magazin universal orășenesc de tip vechi, la începutul bulevardului. Pentru cafea — patiseria Bouchee din apropiere, iar alături e McDonald's cu McExpress non-stop. Programul e bine să-l verifici înainte.",
  },
  'sun-city-pushkin-chisinau': {
    uk: "Головна перевага — розташування: можна зайти між прогулянкою Соборним парком і вечерею на вулиці Пушкіна. Працює щодня з 09:00 до 21:00, відчиняється на годину раніше за великі моли. Поруч Російський драматичний театр і ресторан Fuior Gourmet. За великим вибором марок краще їхати до MallDova чи Port Mall.",
    ru: "Главное преимущество — расположение: можно зайти между прогулкой по Соборному парку и ужином на улице Пушкина. Работает ежедневно с 09:00 до 21:00, открывается на час раньше крупных моллов. Рядом Русский драматический театр и ресторан Fuior Gourmet. За большим выбором марок лучше ехать в MallDova или Port Mall.",
    ro: "Principalul avantaj e amplasarea: poți intra între o plimbare prin Scuarul Catedralei și cina de pe strada Pușkin. Lucrează zilnic între 09:00 și 21:00, deschizându-se cu o oră mai devreme decât mallurile mari. Alături sunt Teatrul Dramatic Rus și restaurantul Fuior Gourmet. Pentru o alegere mai largă de branduri mergi la MallDova sau Port Mall.",
  },
  'port-mall-chisinau': {
    uk: "Розважальна частина тут помітна: дитячий майданчик Adventica займає понад 2400 м², з гірками, лабіринтами та інтерактивними іграми. Ковзанку Port Patine цього сезону відкрили в грудні 2026 року. Якщо хочете спокійно пройтися магазинами, обирайте будній день.",
    ru: "Развлекательная часть здесь заметная: детская площадка Adventica занимает более 2400 м², с горками, лабиринтами и интерактивными играми. Каток Port Patine в этом сезоне открыли в декабре 2026 года. Если хотите спокойно пройтись по магазинам, выбирайте будний день.",
    ro: "Partea de divertisment e importantă aici: terenul de joacă Adventica are peste 2400 m², cu tobogane, labirinturi și jocuri interactive. Patinoarul Port Patine a fost deschis în acest sezon în decembrie 2026. Dacă vrei să faci cumpărături în liniște, alege o zi lucrătoare.",
  },
  'nest-specialty-coffee-tighina': {
    uk: "Фільтр-кава чистіша й легша за еспресо — варто спробувати, якщо зазвичай пʼєте капучино. Заклад дружній до дітей і собак, улітку найкраще сидіти на веранді. У будні працює з 08:00 до 19:30, у суботу до 20:00, у неділю до 18:00, тож це місце радше для дня, ніж для вечора.",
    ru: "Фильтр-кофе чище и легче эспрессо — стоит попробовать, если обычно пьёте капучино. Заведение дружелюбно к детям и собакам, летом лучше всего сидеть на веранде. В будни работает с 08:00 до 19:30, в субботу до 20:00, в воскресенье до 18:00, так что это место скорее для дня, чем для вечера.",
    ro: "Cafeaua la filtru e mai curată și mai ușoară decât espresso-ul — merită încercată dacă bei de obicei cappuccino. Localul e prietenos cu copiii și câinii, iar vara cel mai bine se stă pe verandă. În zilele lucrătoare e deschis între 08:00 și 19:30, sâmbăta până la 20:00, duminica până la 18:00, deci e un loc mai degrabă de zi decât de seară.",
  },
  'coffee-monkey-pushkin': {
    uk: "Зручна зупинка на музейному маршруті: Національна бібліотека й музей мистецтв звідси за кілька хвилин. На терасу можна прийти із собакою. Працює щодня з 08:00 до 22:00. Якщо потрібне місце саме для роботи, краще підійде коворкінг iHUB на вулиці 31 серпня.",
    ru: "Удобная остановка на музейном маршруте: Национальная библиотека и художественный музей отсюда в нескольких минутах. На террасу можно прийти с собакой. Работает ежедневно с 08:00 до 22:00. Если нужно место именно для работы, лучше подойдёт коворкинг iHUB на улице 31 августа.",
    ro: "O oprire comodă pe traseul muzeelor: Biblioteca Națională și Muzeul de Artă sunt la câteva minute. Pe terasă poți veni cu câinele. Lucrează zilnic între 08:00 și 22:00. Dacă ai nevoie de un loc anume pentru lucru, mai potrivit e coworkingul iHUB de pe strada 31 August.",
  },
  'the-moss-caffe-strisca': {
    uk: "Невелика кавʼярня в глибині Ботаніки, куди варто їхати заради вітрини: десерти на ній щодня інші. Крім солодкого, є ситні круасани з куркою та овочами. У будні відчинено з 07:30, у вихідні з 08:30, замовлення можна отримати з доставкою. Гостям із ноутбуком тут раді.",
    ru: "Небольшая кофейня в глубине Ботаники, куда стоит ехать ради витрины: десерты на ней каждый день другие. Кроме сладкого, есть сытные круассаны с курицей и овощами. В будни открыто с 07:30, в выходные с 08:30, заказ можно получить с доставкой. Гостям с ноутбуком здесь рады.",
    ro: "O cafenea mică din Botanica, unde merită să mergi pentru vitrină: deserturile se schimbă în fiecare zi. Pe lângă dulciuri, sunt croissante sățioase cu pui și legume. În zilele lucrătoare e deschis de la 07:30, în weekend de la 08:30, iar comanda poate fi livrată. Oaspeții cu laptop sunt bineveniți.",
  },
  'bellucci-cafe-kogalniceanu': {
    uk: "Меню з цінами є на сайті: еспресо 35 леїв, капучино 45, флет-вайт 55, раф із лавандою 65. Замовлення можна забронювати онлайн до потрібної години й забрати дорогою; на сайті для таких бронювань бувають знижки. Є картка лояльності: восьма кава або матча — у подарунок.",
    ru: "Меню с ценами есть на сайте: эспрессо 35 леев, капучино 45, флэт-уайт 55, раф с лавандой 65. Заказ можно забронировать онлайн к нужному часу и забрать по пути; для таких броней на сайте бывают скидки. Есть карта лояльности: восьмой кофе или матча — в подарок.",
    ro: "Meniul cu prețuri e pe site: espresso 35 de lei, cappuccino 45, flat white 55, raf cu lavandă 65. Comanda se poate rezerva online pentru ora dorită și ridica în drum; pentru aceste rezervări, pe site sunt uneori reduceri. Există card de fidelitate: a opta cafea sau matcha e cadou.",
  },
  'coffee-drive-studentilor': {
    uk: "Формат розрахований на машину: замовили, забрали, поїхали. Працює цілу ніч, тож виручає і студентів, і водіїв. У тому самому районі Tekwill і ресторан Tiflis. Якщо хочеться посидіти вночі в залі, краще їхати до Pause Café на Ботаніці.",
    ru: "Формат рассчитан на машину: заказали, забрали, поехали. Работает всю ночь, так что выручает и студентов, и водителей. В том же районе Tekwill и ресторан Tiflis. Если хочется посидеть ночью в зале, лучше ехать в Pause Café на Ботанике.",
    ro: "Formatul e gândit pentru mașină: comanzi, iei, pleci. Lucrează toată noaptea, deci îi ajută și pe studenți, și pe șoferi. În aceeași zonă sunt Tekwill și restaurantul Tiflis. Dacă vrei să stai noaptea la masă, mergi mai bine la Pause Café, la Botanica.",
  },
  'bonjour-cafe-botanica': {
    uk: "Графік той самий, що в кавʼярні в центрі: з 07:00 до 23:00. Перевага точки на Ботаніці — парковка, тож сюди зручно підʼїхати машиною. Приблизно за пів кілометра — фітнес-клуб Energy Fitness, піцерія Don Cezar і боулдерінг-зал.",
    ru: "График тот же, что в кофейне в центре: с 07:00 до 23:00. Преимущество точки на Ботанике — парковка, поэтому сюда удобно подъехать на машине. Примерно в полукилометре — фитнес-клуб Energy Fitness, пиццерия Don Cezar и боулдеринг-зал.",
    ro: "Programul e același ca la cafeneaua din centru: între 07:00 și 23:00. Avantajul localului de la Botanica e parcarea, deci e comod cu mașina. La circa jumătate de kilometru sunt clubul Energy Fitness, pizzeria Don Cezar și sala de bouldering.",
  },
  'my-cafe-ginta-latina': {
    uk: "Районний заклад, де можна і випити кави, і повноцінно пообідати, а в банкетній залі — відсвяткувати день народження. Працює щодня з 09:00 до 23:00, улітку відкрита тераса. Поруч фітнес-клуб Body Boom.",
    ru: "Районное заведение, где можно и выпить кофе, и полноценно пообедать, а в банкетном зале — отпраздновать день рождения. Работает ежедневно с 09:00 до 23:00, летом открыта терраса. Рядом фитнес-клуб Body Boom.",
    ro: "Un local de cartier unde poți și bea o cafea, și lua un prânz complet, iar în sala de banchete — sărbători o zi de naștere. Lucrează zilnic între 09:00 și 23:00, vara e deschisă terasa. Alături e clubul de fitness Body Boom.",
  },
  'don-cezar-independentei': {
    uk: "Крім піци, у меню борщ із копченими реберцями, мамалига з бринзою та сметаною, солодкі й солоні млинці, а для компаній — великі плато до пива. Зранку подають сніданки, удень — бізнес-ланч. Поруч боулдерінг-зал на Independenței 32/2: після тренування сюди кілька хвилин пішки.",
    ru: "Кроме пиццы, в меню борщ с копчёными рёбрышками, мамалыга с брынзой и сметаной, сладкие и солёные блины, а для компаний — большие плато к пиву. Утром подают завтраки, днём — бизнес-ланч. Рядом боулдеринг-зал на Independenței 32/2: после тренировки сюда несколько минут пешком.",
    ro: "Pe lângă pizza, în meniu sunt borș roșu cu coaste afumate, mămăligă cu brânză de oi și smântână, clătite dulci și sărate, iar pentru grupuri — platouri mari la bere. Dimineața se servește mic dejun, la prânz — business lunch. Aproape e sala de bouldering de pe Independenței 32/2, la câteva minute pe jos.",
  },
  'salat-kiev': {
    uk: "Ми тут були: є дитяча кімната, а ще окрема тиха зона, тож батькам не доводиться обирати між ігровою й спокійною вечерею. Зала простора, з кришталевими люстрами, зеленню під стелею й довгими столами, за які сяде компанія. Є й окремі зали, тож тут зручно святкувати день народження; бенкетне меню дають в адміністратора, телефон 079 811 111. У меню мережі є перші страви від 75 леїв, салати 110–155, гарячі страви 145–250, суші від 150 леїв. Дитячі набори коштують від 130 леїв. Доставка працює з 10:00 до 22:00, у межах міста безкоштовна від 350 леїв. Сидіти можна довго. Розетки й Wi-Fi ми не перевіряли.",
    ru: "Мы здесь были: есть детская комната, а ещё отдельная тихая зона, так что родителям не приходится выбирать между игровой и спокойным ужином. Зал просторный, с хрустальными люстрами, зеленью под потолком и длинными столами, за которые сядет компания. Есть и отдельные залы, поэтому здесь удобно отметить день рождения; банкетное меню даёт администратор, телефон 079 811 111. В меню сети есть первые блюда от 75 леев, салаты 110–155, горячие блюда 145–250, суши от 150 леев. Детские наборы стоят от 130 леев. Доставка работает с 10:00 до 22:00, в пределах города бесплатная от 350 леев. Сидеть можно долго. Розетки и Wi-Fi мы не проверяли.",
    ro: "Am fost aici: există o cameră de joacă pentru copii și, separat, o zonă liniștită, așa că părinții nu trebuie să aleagă între joacă și o cină calmă. Sala e spațioasă, cu candelabre de cristal, verdeață sub tavan și mese lungi, la care încape un grup. Există și săli separate, așa că e un loc potrivit pentru o zi de naștere; meniul de banchet se cere de la administrator, telefon 079 811 111. În meniul rețelei sunt feluri întâi de la 75 de lei, salate la 110–155, feluri calde la 145–250 și sushi de la 150 de lei. Seturile pentru copii costă de la 130 de lei. Livrarea lucrează între 10:00 și 22:00 și e gratuită în oraș de la 350 de lei. Poți sta mult. Prizele și Wi-Fi-ul nu le-am verificat.",
  },
  'don-cezar-riscanu': {
    uk: "Меню таке саме, як на Ботаніці: піца, гриль, мамалига з бринзою, млинці й великі плато для компанії. Відмінність у графіку: кухня в пізній час — рідкість для Ришканівки, а тут зачиняються лише о третій ночі. Є сніданки, бізнес-ланч, доставка й бенкети.",
    ru: "Меню такое же, как на Ботанике: пицца, гриль, мамалыга с брынзой, блины и большие плато для компании. Отличие в графике: поздняя кухня — редкость для Рышкановки, а здесь закрываются только в три часа ночи. Есть завтраки, бизнес-ланч, доставка и банкеты.",
    ro: "Meniul e același ca la Botanica: pizza, grill, mămăligă cu brânză, clătite și platouri mari pentru grup. Diferența e programul: puține localuri din Râșcani lucrează târziu, iar aici se închide abia la trei noaptea. Sunt mic dejun, business lunch, livrare și banchete.",
  },
  'caffe-delle-colonne': {
    uk: "День тут поділений за італійським зразком: у будні до 12:00 — сніданок із кавою, корнето й апельсиновим соком, з 13:00 до 18:30 — знижка 20% на коктейлі та спритци, а з 18:30 до спритца подають закуски. До бізнес-ланчу входить келих вина або просеко. Для компаній до 50 гостей влаштовують корпоративний аперитиво.",
    ru: "День здесь поделён по итальянскому образцу: в будни до 12:00 — завтрак с кофе, корнетто и апельсиновым соком, с 13:00 до 18:30 — скидка 20% на коктейли и спритцы, а с 18:30 к спритцу подают закуски. В бизнес-ланч входит бокал вина или просекко. Для компаний до 50 гостей устраивают корпоративное аперитиво.",
    ro: "Ziua e împărțită după model italian: în zilele lucrătoare până la 12:00 — mic dejun cu cafea, cornetto și suc de portocale, între 13:00 și 18:30 — reducere de 20% la cocktailuri și spritz, iar de la 18:30 spritzul vine cu gustări. Business lunch-ul include un pahar de vin sau Prosecco. Pentru grupuri de până la 50 de invitați se organizează aperitivo corporate.",
  },
  'don-cezar-mircea-cel-batran': {
    uk: "Чоканська філія мережі стоїть на головному бульварі сектора, тож сюди зручно зайти дорогою додому. Меню те саме, що в інших закладах Don Cezar: піца, гриль, мамалига з бринзою, млинці й плато для компанії. Зранку подають сніданки, удень — бізнес-ланч; для дітей є майданчик і аніматор. Кухня працює до 23:00.",
    ru: "Чеканская филия сети стоит на главном бульваре сектора, поэтому сюда удобно зайти по дороге домой. Меню то же, что в других заведениях Don Cezar: пицца, гриль, мамалыга с брынзой, блины и плато для компании. Утром подают завтраки, днём — бизнес-ланч; для детей есть площадка и аниматор. Кухня работает до 23:00.",
    ro: "Filiala din Ciocana a rețelei e pe bulevardul principal al sectorului, deci e la îndemână în drum spre casă. Meniul e același ca în celelalte localuri Don Cezar: pizza, grill, mămăligă cu brânză, clătite și platouri pentru grup. Dimineața se servește mic dejun, la prânz — business lunch; pentru copii sunt loc de joacă și animator. Bucătăria lucrează până la 23:00.",
  },
  'don-cezar-trandafirilor': {
    uk: "Заклад мережі на Ботаніці, поруч із парком Валя Трандафірілор: після прогулянки біля озера сюди кілька хвилин пішки. Меню таке саме, як в інших Don Cezar, — піца, гриль, мамалига, млинці й великі плато. За сайтом мережі є парковка, тераса, дитячий майданчик і аніматор, а зачиняються о 23:00.",
    ru: "Заведение сети на Ботанике, рядом с парком Валя Трандафирилор: после прогулки у озера сюда несколько минут пешком. Меню такое же, как в других Don Cezar, — пицца, гриль, мамалыга, блины и большие плато. По сайту сети есть парковка, терраса, детская площадка и аниматор, а закрываются в 23:00.",
    ro: "Localul rețelei din Botanica, lângă parcul Valea Trandafirilor: după o plimbare pe lângă lac ajungi aici în câteva minute pe jos. Meniul e același ca la celelalte Don Cezar — pizza, grill, mămăligă, clătite și platouri mari. Potrivit site-ului rețelei, are parcare, terasă, loc de joacă și animator, iar închide la 23:00.",
  },
  'pizzeria-caruso-stefan-cel-mare': {
    uk: "Піцерія на головному бульварі міста з італійським меню без скорочень: окремо класична піца, піца з буйволиною моцарелою й авторська, а ще антипасті, паста, різото, мʼясо, риба й десерти. Є розділ сніданків і дитяче меню, у барі — вино, просекко й коктейлі. Для тих, хто приїжджає машиною, заклад має власну парковку.",
    ru: "Пиццерия на главном бульваре города с итальянским меню без сокращений: отдельно классическая пицца, пицца с моцареллой из молока буйволицы и авторская, а ещё антипасти, паста, ризотто, мясо, рыба и десерты. Есть раздел завтраков и детское меню, в баре — вино, просекко и коктейли. Для тех, кто приезжает на машине, у заведения своя парковка.",
    ro: "O pizzerie pe bulevardul principal al orașului, cu meniu italian complet: separat pizza clasică, pizza cu mozzarella di bufala și pizza gourmet, plus antipasti, paste, risotto, carne, pește și deserturi. Are secțiune de mic dejun și meniu pentru copii, iar la bar — vin, prosecco și cocktailuri. Cine vine cu mașina are la dispoziție parcarea proprie a localului.",
  },
  'dor-restaurant-codru': {
    uk: "Ресторан працює при невеликому готелі на вісім номерів у Кодру, тож сюди їдуть не мимохідь, а свідомо — на вечерю чи зустріч. Меню коротке й переважно європейське: тартар із яловичини з трюфельним соусом, пінса Margarita d'or із моцарелою буфало, мідії у білому вині, філе-міньйон. Без мʼяса тут можна замовити пінсу Margarita (145 леїв), грецький салат, крем-суп із печених томатів і овочі на грилі (90 леїв).",
    ru: "Ресторан работает при небольшом отеле на восемь номеров в Кодру, поэтому сюда едут не мимоходом, а специально — на ужин или встречу. Меню короткое и в основном европейское: тартар из говядины с трюфельным соусом, пинса Margarita d'or с моцареллой буффало, мидии в белом вине, филе-миньон. Без мяса здесь можно заказать пинсу Margarita (145 леев), греческий салат, крем-суп из печёных томатов и овощи на гриле (90 леев).",
    ro: "Restaurantul funcționează pe lângă un hotel mic, cu opt camere, în Codru, așa că aici nu ajungi în treacăt, ci vii special — la o cină sau o întâlnire. Meniul e scurt și mai mult european: tartar de vită cu sos de trufe, pinsa Margarita d'or cu mozzarella di bufala, midii în vin alb, file mignon. Fără carne poți comanda pinsa Margarita (145 de lei), salată grecească, supă cremă de roșii coapte și legume la grătar (90 de lei).",
  },
};
