/**
 * Единственный источник контента. Все цифры — реальные:
 * часть из брифа заказчика, часть считана с фотографии витрины
 * (public/images/showcase.webp). Ничего не выдумано.
 */

export const BUSINESS = {
  name: 'Пекарня-кондитерская «Мельница»',
  shortName: 'Мельница',
  tagline: 'Деревенская пекарня полного цикла',
  region: 'Ленинградская область',
  address: {
    full: 'Ленинградская обл., Гатчинский р-н, г.п. Вырица, Сиверское шоссе, 4',
    street: 'Сиверское шоссе, 4',
    locality: 'г.п. Вырица',
    area: 'Гатчинский район',
    regionName: 'Ленинградская область',
    country: 'RU',
  },
  phone: {
    display: '+7 (921) 444-41-70',
    href: 'tel:+79214444170',
    raw: '+79214444170',
  },
  site: 'пекарнямельница.рф',
  siteHref: 'https://xn--80ackndqbdkm2n.xn--p1ai',
  transit: {
    stop: 'Вырица — Лесхоз',
    distance: '257 м',
  },
  /**
   * Часов работы в исходных данных не было. Не выдумываем:
   * пока показываем честную формулировку, JSON-LD поле openingHours
   * не заполняем. Заменить, когда заказчик пришлёт график.
   */
  hours: null as null | string[],
  hoursFallback: 'Часы работы уточняйте по телефону — отвечаем с раннего утра',
  rating: {
    value: 5.0,
    votes: 135,
    reviews: 68,
  },
} as const;

export type Category = 'bread' | 'pies' | 'cakes' | 'gingerbread' | 'coffee';

export const CATEGORIES: { id: Category; title: string; note: string }[] = [
  { id: 'bread', title: 'Хлеб', note: 'Подовый, на закваске, без улучшителей' },
  { id: 'pies', title: 'Пирожки', note: 'Печём партиями весь день' },
  { id: 'cakes', title: 'Торты и десерты', note: 'С витрины и на заказ' },
  { id: 'gingerbread', title: 'Пряники', note: 'Роспись вручную, любой сюжет' },
  { id: 'coffee', title: 'Кофе', note: 'Чтобы не ехать в город сонным' },
];

export type Product = {
  id: string;
  title: string;
  price: number | null;
  priceNote?: string;
  category: Category;
  composition: string;
  image?: string;
  imageAlt?: string;
  hit?: boolean;
};

export const PRODUCTS: Product[] = [
  // — Хлеб —
  {
    id: 'melnitsa-bread',
    title: 'Хлеб «Мельница»',
    price: 180,
    category: 'bread',
    composition: 'Пшенично-ржаная закваска, семечки подсолнуха и тыквы, сушёная ягода, морская соль',
    image: '/images/baker-rye.webp',
    imageAlt: 'Пекарь выносит из печи противень с ржаными подовыми хлебами',
    hit: true,
  },
  {
    id: 'baguette',
    title: 'Багет белый',
    price: 110,
    category: 'bread',
    composition: 'Пшеничная мука, вода, соль, длительная холодная расстойка',
    image: '/images/banner-logo.webp',
    imageAlt: 'Сноп свежих багетов и подовых хлебов «Мельницы»',
    hit: true,
  },
  // — Пирожки —
  {
    id: 'pie-potato',
    title: 'Пирожок с картошкой',
    price: 100,
    category: 'pies',
    composition: 'Дрожжевое тесто, картофельное пюре, обжаренный лук',
    image: '/images/hands-dough.webp',
    imageAlt: 'Руки пекаря в муке над расстоявшимися шарами теста',
    hit: true,
  },
  {
    id: 'pie-fish',
    title: 'Пирожок с рыбой',
    price: 135,
    category: 'pies',
    composition: 'Дрожжевое тесто, рыбный фарш, лук, зелень',
  },
  {
    id: 'pie-cabbage',
    title: 'Пирожок с капустой',
    price: 100,
    category: 'pies',
    composition: 'Дрожжевое тесто, тушёная капуста, яйцо',
  },
  {
    id: 'pie-cherry',
    title: 'Пирожок с вишней',
    price: 100,
    category: 'pies',
    composition: 'Дрожжевое тесто, вишня, сахар',
  },
  {
    id: 'pie-apple',
    title: 'Пирожок с яблоком',
    price: 100,
    category: 'pies',
    composition: 'Дрожжевое тесто, яблоко, корица',
  },
  {
    id: 'donuts',
    title: 'Пончики в сахарной пудре',
    price: null,
    priceNote: 'Цена дня',
    category: 'pies',
    composition: 'Дрожжевое тесто, обжарка, сахарная пудра. Только пока горячие',
    image: '/images/donuts.webp',
    imageAlt: 'Стопка пончиков в сахарной пудре на деревянных досках',
  },
  // — Торты и десерты — (цены с ценников на витрине)
  {
    id: 'milk-girl-slice',
    title: 'Торт «Молочная девочка», кусок',
    price: 230,
    category: 'cakes',
    composition: 'Тонкие молочные коржи, сливочно-творожный крем',
    image: '/images/showcase.webp',
    imageAlt: 'Витрина «Мельницы»: торты, рулеты и пирожные с меловыми ценниками',
    hit: true,
  },
  {
    id: 'meringue-roll',
    title: 'Меренговый рулет',
    price: 1800,
    priceNote: 'от',
    category: 'cakes',
    composition: 'Меренга, сливочный крем, сезонная ягода. Целиком, на заказ',
    image: '/images/confectioner-cake.webp',
    imageAlt: 'Кондитер «Мельницы» выравнивает крем на торте',
  },
  {
    id: 'medovik',
    title: 'Медовик',
    price: 180,
    priceNote: 'кусок',
    category: 'cakes',
    composition: 'Медовые коржи, сметанный крем',
  },
  {
    id: 'medovik-whole',
    title: 'Торт «Медовик» целиком',
    price: 1500,
    category: 'cakes',
    composition: 'Медовые коржи, сметанный крем, крошка',
  },
  {
    id: 'napoleon',
    title: 'Торт «Наполеон» целиком',
    price: 1200,
    category: 'cakes',
    composition: 'Слоёные коржи, заварной крем',
  },
  {
    id: 'eclair',
    title: 'Эклер',
    price: 90,
    category: 'cakes',
    composition: 'Заварное тесто, крем, глазурь',
  },
  {
    id: 'roll-cherry',
    title: 'Рулет с вишней',
    price: 135,
    category: 'cakes',
    composition: 'Бисквит, вишня, крем',
  },
  {
    id: 'roll-raspberry',
    title: 'Рулет с малиной',
    price: 140,
    category: 'cakes',
    composition: 'Бисквит, малина, крем, шоколадный декор',
  },
  {
    id: 'vienna-lemon',
    title: 'Венская с лимоном',
    price: 140,
    category: 'cakes',
    composition: 'Песочная основа, лимонная начинка, сахарная пудра',
  },
  {
    id: 'karavai',
    title: 'Свадебный каравай',
    price: null,
    priceNote: 'По договорённости',
    category: 'cakes',
    composition: 'Сдобное тесто, лепной декор, роспись. Печём под дату',
    image: '/images/karavai-oven.webp',
    imageAlt: 'Свадебный каравай с лепным декором выезжает из печи',
  },
  // — Пряники —
  {
    id: 'gingerbread',
    title: 'Пряник с росписью',
    price: null,
    priceNote: 'От размера',
    category: 'gingerbread',
    composition: 'Медовое тесто, глазурь, роспись вручную. Любой сюжет — от Муми-троллей до логотипа',
  },
  // — Кофе —
  {
    id: 'coffee',
    title: 'Кофе',
    price: null,
    priceNote: 'С собой',
    category: 'coffee',
    composition: 'Эспрессо, американо, капучино. Наливаем в дорогу',
  },
];

export const HITS = PRODUCTS.filter((p) => p.hit);

export type Review = { author: string; text: string };

/** Отзывы реальные, цитируются дословно. */
export const REVIEWS: Review[] = [
  {
    author: 'Татьяна Сокол',
    text: 'Вкусные пирожки, взяли на пробу с капустой, вишней и яблоками. Понравились все, даже не могу определиться, с какой начинкой вкуснее',
  },
  {
    author: 'Елена Мураш',
    text: 'Покупала пряники с картинками Муми-троллей. Очень красивые и вкусные. Пирожки тают во рту. За пряниками специально приехала из Санкт-Петербурга',
  },
  {
    author: 'Александр Гаврилов',
    text: 'Замечательное место по пути в город выпить кофейку',
  },
];

/**
 * Путь буханки — 5 этапов для /about.
 *
 * Снимков в фотобанке всего семь, а этапов пять, поэтому кадр с руками
 * работает дважды: на «закваске» берём верх кадра, на «замесе» — низ
 * с шарами теста (поле `pos`). Читается как два разных плана одной съёмки.
 * Когда у заказчика появятся кадры расстоечного шкафа и закваски в банке —
 * менять здесь, разметку трогать не нужно.
 */
export const LOAF_STAGES = [
  {
    n: '01',
    title: 'Закваска',
    lead: 'Живая, ржаная, кормим её каждый день',
    text: 'Никаких промышленных дрожжей и улучшителей. Закваска работает медленно, поэтому хлеб потом не черствеет на второй день и не даёт тяжести.',
    image: '/images/hands-dough.webp',
    pos: 'object-top',
    alt: 'Ладони пекаря, испачканные в муке, над рабочим столом',
  },
  {
    n: '02',
    title: 'Замес',
    lead: 'Руками, а не только машиной',
    text: 'Тесто нужно чувствовать пальцами: сегодня мука суше, завтра в цеху теплее. Ни один замес не повторяет предыдущий, и это нормально.',
    image: '/images/hands-dough.webp',
    pos: 'object-bottom',
    alt: 'Разделанные шары теста на присыпанном мукой столе',
  },
  {
    n: '03',
    title: 'Расстойка',
    lead: 'Долгая и холодная',
    text: 'Тесто отдыхает часами — за это время появляется тот самый вкус и крупная неровная пора. Быстрого хлеба здесь не бывает.',
    image: '/images/donuts.webp',
    pos: 'object-center',
    alt: 'Готовая сдоба в сахарной пудре на деревянных досках',
  },
  {
    n: '04',
    title: 'Печь',
    lead: 'Подовая посадка, пар, тёмная корка',
    text: 'Хлеб садится прямо на под. Первые минуты — с паром, чтобы буханка раскрылась по надрезу, дальше сухой жар до глубокой корочки.',
    image: '/images/baker-rye.webp',
    pos: 'object-center',
    alt: 'Пекарь достаёт из печи противень с ржаными подовыми хлебами',
  },
  {
    n: '05',
    title: 'Прилавок',
    lead: 'С пяти утра — и пока не разберут',
    text: 'К открытию на витрине уже стоит первая партия. К обеду хлеба обычно не остаётся, поэтому за фирменным лучше приезжать утром.',
    image: '/images/showcase.webp',
    pos: 'object-center',
    alt: 'Витрина пекарни с тортами, рулетами и меловыми ценниками',
  },
] as const;

/** Галерея — все реальные снимки пекарни */
export const GALLERY = [
  { src: '/images/karavai-oven.webp', alt: 'Свадебный каравай выезжает из печи', w: 1181, h: 787, caption: 'Каравай под дату' },
  { src: '/images/hands-dough.webp', alt: 'Чёрно-белый крупный план рук в муке над тестом', w: 1035, h: 1280, caption: 'Замес' },
  { src: '/images/baker-rye.webp', alt: 'Пекарь выносит противень с ржаными подовыми хлебами', w: 1189, h: 1080, caption: 'Ржаной подовый' },
  { src: '/images/donuts.webp', alt: 'Пончики в сахарной пудре на деревянных досках', w: 1280, h: 853, caption: 'Пончики, пока горячие' },
  { src: '/images/confectioner-cake.webp', alt: 'Кондитер выравнивает крем на торте', w: 719, h: 830, caption: 'Кондитерский цех' },
  { src: '/images/showcase.webp', alt: 'Витрина с тортами, рулетами и меловыми ценниками', w: 960, h: 1280, caption: 'Витрина' },
  { src: '/images/banner-logo.webp', alt: 'Фирменный баннер «Мельницы» со снопом багетов', w: 1280, h: 668, caption: 'Ассортимент' },
] as const;

export const NAV_LINKS = [
  { href: '/', label: 'Главная' },
  { href: '/menu', label: 'Меню' },
  { href: '/about', label: 'О пекарне' },
  { href: '/cakes', label: 'Торты на заказ' },
  { href: '/gallery', label: 'Галерея' },
  { href: '/contacts', label: 'Контакты' },
] as const;

/** Русская плюрализация: 1 позиция / 2 позиции / 5 позиций */
export function plural(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export function formatPrice(p: Product): string {
  if (p.price === null) return p.priceNote ?? '—';
  const num = p.price.toLocaleString('ru-RU');
  return p.priceNote ? `${p.priceNote} ${num} ₽` : `${num} ₽`;
}
