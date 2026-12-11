export const BASE = '/rawla';
export const asset = (p) => BASE + p;

export const CURRENCY = { ar: 'ج.م', en: 'EGP' };
export const FREE_SHIPPING = 2500;
export const SHIPPING_RATES = { cairo: 60, other: 90, express: 140 };

export const COUPONS = {
  RAML10: { type: 'percent', value: 10 },
  WELCOME15: { type: 'percent', value: 15, min: 2000 },
};

export const COLORS = {
  bone: { hex: '#EFE7DA', ar: 'عظمي', en: 'Bone' },
  sand: { hex: '#D8C3A3', ar: 'رملي', en: 'Sand' },
  clay: { hex: '#A9502F', ar: 'طيني', en: 'Clay' },
  olive: { hex: '#4E5241', ar: 'زيتوني', en: 'Olive' },
  ink: { hex: '#14120F', ar: 'حبري', en: 'Ink' },
};

export const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'ONE'];

const IMG = {
  hero: '/images/rawla-hero-campaign.jpg',
  atelier: '/images/rawla-atelier.jpg',
  w1: '/images/rawla-look-women-1.jpg',
  w2: '/images/rawla-look-women-2.jpg',
  m1: '/images/rawla-look-men-1.jpg',
  m2: '/images/rawla-look-men-1.jpg',
  flatShirt: '/images/rawla-flat-shirt.jpg',
  flatBag: '/images/rawla-flat-bag.jpg',
  detail: '/images/rawla-detail.jpg',
  catW: '/images/rawla-look-women-2.jpg',
  catM: '/images/rawla-look-men-1.jpg',
  lookbook: '/images/rawla-atelier.jpg',
};
export { IMG };

export const PRODUCTS = [
  {
    slug: 'oversized-linen-shirt',
    cat: 'women',
    price: 1850,
    was: 2200,
    colors: ['bone', 'clay'],
    sizes: { XS: true, S: true, M: true, L: false, XL: true },
    images: [IMG.w1, IMG.flatShirt, IMG.detail],
    tags: ['new', 'bestseller'],
    ar: {
      name: 'قميص الكتان الواسع',
      short: 'قميص كتان مغسول بقصة واسعة وأكمام منسدلة.',
      details:
        'كتان أوروبي ١٠٠٪ مغسول مرتين، قصة واسعة تنسدل على الكتف، أزرار قرنية، ودرز جانبي مزدوج. يُخاط في مشغلنا في القاهرة.',
      material: '١٠٠٪ كتان',
    },
    en: {
      name: 'Oversized Linen Shirt',
      short: 'A washed linen shirt cut wide, with a dropped shoulder.',
      details:
        '100% European linen, washed twice for softness. Wide cut, dropped shoulder, horn buttons, double-stitched side seams. Sewn in our Cairo atelier.',
      material: '100% linen',
    },
  },
  {
    slug: 'wide-leg-trousers',
    cat: 'women',
    price: 1650,
    colors: ['sand', 'ink'],
    sizes: { XS: true, S: true, M: true, L: true, XL: false },
    images: [IMG.w1, IMG.m2, IMG.detail],
    tags: ['new'],
    ar: {
      name: 'بنطال واسع بخصر عالٍ',
      short: 'بنطال كتان بخصر عالٍ وثنية أمامية واحدة.',
      details:
        'خصر عالٍ، ثنية أمامية واحدة، جيبان جانبيان مخفيان، وأطراف واسعة تصل إلى الكاحل. قماش كتان مخلوط يحافظ على الكسر.',
      material: '٦٨٪ كتان، ٣٢٪ قطن',
    },
    en: {
      name: 'High-Waist Wide Trousers',
      short: 'High-waisted linen trousers with a single front pleat.',
      details:
        'High waist, single front pleat, hidden side pockets, wide leg falling to the ankle. A linen blend that holds a crease.',
      material: '68% linen, 32% cotton',
    },
  },
  {
    slug: 'clay-long-dress',
    cat: 'women',
    price: 2950,
    colors: ['clay', 'bone'],
    sizes: { XS: true, S: true, M: false, L: true, XL: true },
    images: [IMG.w2, IMG.catW, IMG.lookbook],
    tags: ['bestseller'],
    ar: {
      name: 'فستان طيني طويل',
      short: 'فستان كتان طويل بلون الطين وحزام ناعم.',
      details:
        'فستان طويل بقبة مغلقة، أكمام واسعة تنتهي بأسورة، وحزام من نفس القماش. لون الطين مصبوغ على دفعات صغيرة، لذلك يختلف قليلًا من قطعة لأخرى.',
      material: '١٠٠٪ كتان مغسول',
    },
    en: {
      name: 'Clay Long Dress',
      short: 'A long clay-toned linen dress with a soft belt.',
      details:
        'Long dress with a closed neckline, wide sleeves finished with a cuff, and a self-fabric belt. The clay tone is dyed in small batches, so it shifts slightly from piece to piece.',
      material: '100% washed linen',
    },
  },
  {
    slug: 'sand-midi-dress',
    cat: 'women',
    price: 2450,
    colors: ['sand'],
    sizes: { XS: false, S: true, M: true, L: true, XL: true },
    images: [IMG.catW, IMG.w2, IMG.detail],
    tags: ['new'],
    ar: {
      name: 'فستان ميدي رملي',
      short: 'فستان ميدي بأكمام طويلة وجيوب جانبية.',
      details:
        'فستان ميدي بقصة مستقيمة، أكمام طويلة، جيبان جانبيان، وبطانة قطنية خفيفة. مناسب للنهار الطويل في القاهرة.',
      material: '٧٠٪ كتان، ٣٠٪ فيسكوز',
    },
    en: {
      name: 'Sand Midi Dress',
      short: 'A midi dress with long sleeves and side pockets.',
      details:
        'Straight-cut midi, long sleeves, two side pockets, and a light cotton lining. Made for a long Cairo day.',
      material: '70% linen, 30% viscose',
    },
  },
  {
    slug: 'olive-linen-overshirt',
    cat: 'men',
    price: 2150,
    colors: ['olive', 'sand'],
    sizes: { S: true, M: true, L: true, XL: true },
    images: [IMG.m1, IMG.catM, IMG.detail],
    tags: ['bestseller', 'new'],
    ar: {
      name: 'أوفرشيرت كتان زيتوني',
      short: 'أوفرشيرت كتان بجيوب صدر وقصة مستقيمة.',
      details:
        'أوفرشيرت كتان بوزن متوسط، جيبان على الصدر بغطاء، أزرار قرنية، وقصة مستقيمة تصل إلى منتصف الفخذ. يُلبس مفتوحًا أو مغلقًا.',
      material: '١٠٠٪ كتان',
    },
    en: {
      name: 'Olive Linen Overshirt',
      short: 'A mid-weight linen overshirt with flap chest pockets.',
      details:
        'Mid-weight linen, two flap chest pockets, horn buttons, and a straight cut that falls to mid-thigh. Wears open or closed.',
      material: '100% linen',
    },
  },
  {
    slug: 'bone-cotton-tee',
    cat: 'men',
    price: 690,
    colors: ['bone', 'ink', 'olive'],
    sizes: { XS: true, S: true, M: true, L: true, XL: true },
    images: [IMG.flatShirt, IMG.m1, IMG.detail],
    tags: ['bestseller'],
    ar: {
      name: 'تيشيرت قطن بون',
      short: 'تيشيرت قطن مصري ثقيل بقصة مستقيمة.',
      details:
        'قطن مصري طويل التيلة بوزن ٢٤٠ جرام، رقبة مضلعة مزدوجة لا تتمدد، وأكتاف مخيطة بشريط تقوية. يُغسل على ٣٠ درجة.',
      material: '١٠٠٪ قطن مصري',
    },
    en: {
      name: 'Bone Cotton Tee',
      short: 'A heavy Egyptian cotton tee with a straight cut.',
      details:
        '240gsm long-staple Egyptian cotton, a double ribbed collar that holds its shape, and taped shoulder seams. Wash at 30°.',
      material: '100% Egyptian cotton',
    },
  },
  {
    slug: 'sand-tailored-trousers',
    cat: 'men',
    price: 1950,
    colors: ['sand', 'ink'],
    sizes: { S: true, M: false, L: true, XL: true },
    images: [IMG.m2, IMG.m1, IMG.detail],
    tags: ['new'],
    ar: {
      name: 'بنطال تايلورد رملي',
      short: 'بنطال بخصر متوسط وثنية واحدة وأطراف واسعة.',
      details:
        'خصر متوسط مع حلقات للحزام، ثنية أمامية واحدة، جيبان خلفيان مبططان، وأطراف واسعة قليلًا عند الكاحل.',
      material: '٥٥٪ كتان، ٤٥٪ قطن',
    },
    en: {
      name: 'Sand Tailored Trousers',
      short: 'Mid-rise trousers with one pleat and a wide leg.',
      details:
        'Mid rise with belt loops, a single front pleat, lined back pockets, and a leg that widens slightly at the ankle.',
      material: '55% linen, 45% cotton',
    },
  },
  {
    slug: 'cream-knit-polo',
    cat: 'men',
    price: 1750,
    colors: ['bone', 'olive'],
    sizes: { S: true, M: true, L: true, XL: false },
    images: [IMG.m2, IMG.detail, IMG.flatShirt],
    tags: [],
    ar: {
      name: 'بولو تريكو كريمي',
      short: 'بولو تريكو ناعم برقبة مفتوحة.',
      details: 'تريكو قطني ناعم بغزل رفيع، رقبة مفتوحة بثلاثة أزرار، وأطراف مضلعة. خفيف بما يكفي لصيف القاهرة.',
      material: '١٠٠٪ قطن',
    },
    en: {
      name: 'Cream Knit Polo',
      short: 'A fine-gauge knit polo with an open collar.',
      details: 'Fine-gauge cotton knit, an open collar with three buttons, and ribbed trims. Light enough for a Cairo summer.',
      material: '100% cotton',
    },
  },
  {
    slug: 'woven-leather-tote',
    cat: 'accessories',
    price: 3200,
    colors: ['clay', 'ink'],
    sizes: { ONE: true },
    images: [IMG.flatBag, IMG.catW, IMG.detail],
    tags: ['bestseller'],
    ar: {
      name: 'شنطة جلد منسوجة',
      short: 'شنطة يد من جلد طبيعي منسوج يدويًا.',
      details:
        'جلد بقري مدبوغ نباتيًا، نسج يدوي على الإطار، بطانة قطنية، وجيب داخلي بسحاب. تتحمل الاستخدام اليومي وتزداد ليونة مع الوقت.',
      material: 'جلد طبيعي مدبوغ نباتيًا',
    },
    en: {
      name: 'Woven Leather Tote',
      short: 'A hand-woven tote in vegetable-tanned leather.',
      details:
        'Vegetable-tanned cowhide, hand-woven on the frame, cotton lining, and an internal zip pocket. Takes daily use and softens with time.',
      material: 'Vegetable-tanned leather',
    },
  },
  {
    slug: 'linen-scarf',
    cat: 'accessories',
    price: 750,
    colors: ['clay', 'sand', 'olive'],
    sizes: { ONE: true },
    images: [IMG.detail, IMG.flatShirt, IMG.atelier],
    tags: ['new'],
    ar: {
      name: 'وشاح كتان',
      short: 'وشاح كتان خفيف بأطراف مخيطة يدويًا.',
      details: 'كتان خفيف بمقاس ١٨٠ × ٧٠ سم، أطراف مخيطة يدويًا، وصبغة على دفعات صغيرة.',
      material: '١٠٠٪ كتان',
    },
    en: {
      name: 'Linen Scarf',
      short: 'A light linen scarf with hand-rolled edges.',
      details: 'Light linen, 180 × 70 cm, hand-rolled edges, dyed in small batches.',
      material: '100% linen',
    },
  },
  {
    slug: 'leather-belt',
    cat: 'accessories',
    price: 890,
    colors: ['ink', 'clay'],
    sizes: { ONE: true },
    images: [IMG.flatBag, IMG.detail, IMG.m2],
    tags: [],
    ar: {
      name: 'حزام جلد',
      short: 'حزام جلد طبيعي بإبزيم نحاسي مطلي.',
      details: 'جلد طبيعي بعرض ٣.٥ سم، إبزيم نحاسي مطلي، وأطراف مشطوفة يدويًا. مقاسات من ٨٠ إلى ١١٠ سم.',
      material: 'جلد طبيعي',
    },
    en: {
      name: 'Leather Belt',
      short: 'A leather belt with a brushed brass buckle.',
      details: '3.5cm vegetable-tanned leather, brushed brass buckle, hand-bevelled edges. Sizes 80 to 110 cm.',
      material: 'Vegetable-tanned leather',
    },
  },
  {
    slug: 'linen-cap',
    cat: 'accessories',
    price: 550,
    colors: ['sand', 'olive'],
    sizes: { ONE: true },
    images: [IMG.flatShirt, IMG.catM, IMG.detail],
    tags: [],
    ar: {
      name: 'كاب كتان',
      short: 'كاب كتان بستة قطع وحزام خلفي.',
      details: 'ستة قطع كتان، حزام معدني قابل للتعديل، وبطانة قطنية ماصة للعرق.',
      material: '١٠٠٪ كتان',
    },
    en: {
      name: 'Linen Cap',
      short: 'A six-panel linen cap with an adjustable strap.',
      details: 'Six linen panels, adjustable metal strap, and a cotton sweatband.',
      material: '100% linen',
    },
  },
];

export const bySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);
export const CATEGORIES = ['women', 'men', 'accessories'];

export const PRICE_BANDS = [
  { id: 'all', min: 0, max: 99999 },
  { id: 'u1000', min: 0, max: 1000 },
  { id: '1000-2000', min: 1000, max: 2000 },
  { id: '2000-3000', min: 2000, max: 3000 },
  { id: 'o3000', min: 3000, max: 99999 },
];

export const fmtPrice = (n) =>
  new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(n));
