import type { ProblemCardItem, Product } from '../types';

export const VERLY_HERO_IMAGE =
  '/assets/aistudio/ODOUR_SOAP_ce515834.jpeg';

export const FREE_SHIPPING_THRESHOLD = 599;
export const STANDARD_SHIPPING_FEE = 49;
export const VALID_PROMO_CODE = 'VERLY15';
export const PROMO_DISCOUNT_RATE = 0.15;

export const MARQUEE_ITEMS = [
  'CLEAR SKIN',
  'NO TAN',
  'NO ODOUR',
  'NO FUSS',
  'VERLY',
];

export const PRODUCTS: Product[] = [
  {
    id: 'anti-acne-facewash',
    name: 'Anti Acne Face Wash',
    category: 'Facewash',
    problem: 'Acne',
    tagline: 'Clear skin, confident you.',
    shortDesc:
      'Formulated with Tea Tree Extract and Salicylic Acid to clear clogged pores, excess oil, and daily grime.',
    howItWorks:
      'Deep-cleans pores with Salicylic Acid and calms active breakouts with Tea Tree Extract so pimples have fewer places to start. A balanced, non-drying formula built for twice-daily use.',
    bestFor: 'Oily, breakout-prone skin — teens and adults alike.',
    usage:
      'Wash face morning and night with lukewarm water. Massage gently for 30 seconds, rinse clean, and pat dry.',
    keyBenefits: [
      'Salicylic Acid to unclog pores and reduce oil buildup',
      'Tea Tree Extract to soothe redness and acne-prone skin',
      'Gentle daily cleanser base that avoids tight, stripped skin',
    ],
    image: '/assets/aistudio/ACNE_FACEWASH_0c9d9314.jpeg',
    imageAlt: 'VERLI Anti Acne Face Wash 100 g tube with Tea Tree Extract and Salicylic Acid',
    accentBg: 'bg-[#4F6140]',
    variants: [
      { id: 'aaf-100', label: 'Single Tube', size: '100 g', price: 249, inStock: true },
      { id: 'aaf-200', label: 'Pack of 2', size: '2 × 100 g', price: 469, inStock: true },
    ],
  },
  {
    id: 'detan-facewash',
    name: 'Detan Face Wash',
    category: 'Facewash',
    problem: 'Tan',
    tagline: 'Brighten & even tone.',
    shortDesc:
      'Powered by Licorice Extract and Vitamin C to gently wash away surface tan and reveal brighter, even-toned skin.',
    howItWorks:
      'Built for Indian sun and city dust. Licorice Extract helps fade uneven tone while Vitamin C revives dull, sun-exposed skin with every morning and evening wash.',
    bestFor: 'Sun-exposed, tanned, and dull skin from daily commutes or outdoor time.',
    usage:
      'Apply a small coin-sized amount onto damp face and neck. Lather lightly, rinse thoroughly, and follow with daytime sun protection.',
    keyBenefits: [
      'Licorice Extract to help visibly lighten uneven tan marks',
      'Vitamin C for daily antioxidant brightening support',
      'Softening creamy lather that leaves skin smooth and fresh',
    ],
    image: '/assets/aistudio/DETAN_FACEWASH_1fef24e4.jpeg',
    imageAlt: 'VERLI Detan Face Wash 100 g tube with Licorice Extract and Vitamin C',
    accentBg: 'bg-[#7A5128]',
    variants: [
      { id: 'dtf-100', label: 'Single Tube', size: '100 g', price: 299, inStock: true },
      { id: 'dtf-200', label: 'Pack of 2', size: '2 × 100 g', price: 559, inStock: true },
    ],
  },
  {
    id: 'anti-acne-soap',
    name: 'Anti Acne Soap',
    category: 'Soap',
    problem: 'Acne',
    tagline: 'Clearer skin, healthier you.',
    shortDesc:
      'Enriched with Neem Extract and Tea Tree Oil for gentle full-body breakout care across back, shoulders, and chest.',
    howItWorks:
      'Back, shoulders, chest — body acne needs body care. Neem Extract and Tea Tree Oil work together in a mild bar that cleans deeply without the harsh feel of medicated soaps.',
    bestFor: 'Body acne on the back, shoulders, and chest.',
    usage:
      'Lather over damp skin during your daily shower, focusing on breakout-prone areas. Rinse thoroughly.',
    keyBenefits: [
      'Neem Extract for purifying botanical breakout care',
      'Tea Tree Oil to help keep pores clear from head to toe',
      'Mild everyday bar base that respects your skin barrier',
    ],
    image: '/assets/aistudio/ACNE_SOAP_3eb0d664.jpeg',
    imageAlt: 'VERLI Anti Acne Soap 75 g bar with Neem Extract and Tea Tree Oil',
    accentBg: 'bg-[#4F6140]',
    variants: [
      { id: 'aas-1', label: 'Single Bar', size: '75 g', price: 119, inStock: true },
      { id: 'aas-3', label: 'Pack of 3', size: '3 × 75 g', price: 329, inStock: true },
    ],
  },
  {
    id: 'detan-soap',
    name: 'Detan Soap',
    category: 'Soap',
    problem: 'Tan',
    tagline: 'Brighter skin naturally.',
    shortDesc:
      'Blended with Saffron Extract and Vitamin C to lift surface tan across arms, neck, and legs during every shower.',
    howItWorks:
      "The face wash's full-body partner. Saffron Extract and Vitamin C gently refresh dull, sun-tanned skin across arms, neck, and legs for gradual even tone with everyday bathing.",
    bestFor: 'Dull, tanned skin all over the body — arms, neck, and legs.',
    usage:
      'Use daily in the shower on sun-exposed areas. Massage rich lather gently for 30–60 seconds before rinsing.',
    keyBenefits: [
      'Saffron Extract to support natural, luminous skin tone',
      'Vitamin C to help reduce dullness from daily sun exposure',
      'Creamy, skin-softening lather suitable for all ages',
    ],
    image: '/assets/aistudio/DETAN_SOAP_b462a1f6.jpeg',
    imageAlt: 'VERLI Detan Soap 75 g bar with Saffron Extract and Vitamin C',
    accentBg: 'bg-[#7A5128]',
    variants: [
      { id: 'dts-1', label: 'Single Bar', size: '75 g', price: 129, inStock: true },
      { id: 'dts-3', label: 'Pack of 3', size: '3 × 75 g', price: 359, inStock: true },
    ],
  },
  {
    id: 'body-odour-removal-soap',
    name: 'Fragrance Soap',
    category: 'Soap',
    problem: 'Body Odour',
    tagline: 'Long lasting freshness.',
    shortDesc:
      'Infused with Aqua Essence and Floral Extract to wash away odour-causing bacteria for all-day freshness.',
    howItWorks:
      'Works at the source, not just the scent — washes away sweat and odour-causing bacteria while leaving a crisp Aqua Essence and Floral Extract finish that lasts through long Indian days.',
    bestFor: 'Everyday freshness for school, college, work, and gym.',
    usage:
      'Use daily in the bath, especially after workouts, commutes, or humid days. Rinse thoroughly for clean, fresh skin.',
    keyBenefits: [
      'Aqua Essence for a clean, cooling post-shower feel',
      'Floral Extract leaving subtle, long-lasting freshness',
      'Effective daily lather that washes away odour buildup',
    ],
    image: '/assets/aistudio/ODOUR_SOAP_ce515834.jpeg',
    imageAlt: 'VERLI Fragrance Soap 75 g bar with Aqua Essence and Floral Extract',
    accentBg: 'bg-[#5E4678]',
    variants: [
      { id: 'bos-1', label: 'Single Bar', size: '75 g', price: 109, inStock: true },
      { id: 'bos-3', label: 'Pack of 3', size: '3 × 75 g', price: 299, inStock: true },
    ],
  },
];

export const PROBLEM_CARDS: ProblemCardItem[] = [
  {
    id: 'Acne',
    label: 'ACNE',
    title: 'Acne & breakouts',
    fix: 'Anti Acne Face Wash + Anti Acne Soap',
    intro:
      'Breakouts, blackheads and angry spots — usually from excess oil, clogged pores and bacteria. Tea Tree, Neem and Salicylic Acid keep pores clear gently.',
    image: '/src/assets/images/problem_acne_1798600611295.jpg',
    imageAlt: 'Close-up showing mild acne breakouts and redness on cheek',
    productIds: ['anti-acne-facewash', 'anti-acne-soap'],
    bgClass: 'bg-[#4F6140] text-white',
  },
  {
    id: 'Tan',
    label: 'TAN',
    title: 'Tan & dull skin',
    fix: 'Detan Face Wash + Detan Soap',
    intro:
      'Sun exposure, pollution and dust build up a dull layer over your natural tone. Licorice, Saffron and Vitamin C help lift that buildup daily.',
    image: '/src/assets/images/problem_tan_1798600612331.jpg',
    imageAlt: 'Forearm showing visible sun-tan line compared to untanned skin',
    productIds: ['detan-facewash', 'detan-soap'],
    bgClass: 'bg-[#7A5128] text-white',
  },
  {
    id: 'Body Odour',
    label: 'BODY ODOUR',
    title: 'Body odour',
    fix: 'Fragrance Soap (75 g)',
    intro:
      'Sweat plus bacteria causes body odour — not sweat itself. Aqua Essence and Floral Extract keep you clean and fresh through long days.',
    image: '/src/assets/images/problem_body_odour_1798600612406.jpg',
    imageAlt: 'Person wiping light sweat from neck on a warm humid day outdoors',
    productIds: ['body-odour-removal-soap'],
    bgClass: 'bg-[#5E4678] text-white',
  },
];

export const WHY_STEPS = [
  {
    n: '01',
    title: 'Pick your problem',
    text: "Acne, tan or odour — match your concern to the right wash or bar. That's the whole quiz.",
  },
  {
    n: '02',
    title: 'Wash, rinse, repeat',
    text: 'Morning and night. Two minutes, done. Your routine fits in one shelf, not one cupboard.',
  },
  {
    n: '03',
    title: 'Stick with it, see it',
    text: 'Gentle everyday formulas made for Indian skin — for teens, twenties and beyond.',
  },
];

export const COMPARISON_ROWS = [
  {
    concern: 'Philosophy',
    typical: 'Cluttered 10-step shelves you abandon by week two',
    verly: 'Less, but better — five focused, high-performance formulas',
  },
  {
    concern: 'Ingredients',
    typical: 'Long filler lists full of hype and jargon',
    verly: 'Targeted actives chosen strictly for acne, tan and odour',
  },
  {
    concern: 'Made for',
    typical: 'Generic global formulas built for colder climates',
    verly: 'Made for India — tuned for local skin, heat, sun and humidity',
  },
  {
    concern: "Who it's for",
    typical: 'Marketed to one narrow age group',
    verly: 'Every age, every Indian skin type, every single day',
  },
  {
    concern: 'Value',
    typical: 'Paying for half-used bottles that expire',
    verly: 'A tight daily line-up you actually finish',
  },
];

export const EXPECTATIONS = [
  {
    when: 'Week 1',
    title: 'Clean-slate skin',
    text: "Skin feels fresher, cleaner and less oily. Pores start to clear. No dramatic changes yet — that's normal.",
  },
  {
    when: 'Weeks 2–4',
    title: 'The shift begins',
    text: 'Fewer new breakouts, odour control that lasts the day, and the first hints of tan fading.',
  },
  {
    when: 'Weeks 4–8',
    title: 'Visible change',
    text: "Evened-out tone, calmer skin and a routine you've stopped thinking about — because it's just part of the day now.",
  },
  {
    when: 'Ongoing',
    title: 'Keep it up',
    text: "Skincare isn't a one-time fix. Consistent use keeps the results you've earned.",
  },
];

export const ABOUT_VALUES = [
  {
    title: 'Honest over hype',
    text: 'No miracle claims. We target acne, tan and body odour with formulas built for those exact jobs.',
  },
  {
    title: 'Gentle is powerful',
    text: 'Cleansers and soaps that respect your skin barrier — effective without stripping, usable morning and night.',
  },
  {
    title: 'Less, but better',
    text: 'One facewash, one soap, one job done right — instead of a shelf full of half-used bottles.',
  },
  {
    title: 'Made for India',
    text: 'Made for Indian skin and Indian weather, shipped door to door across the country.',
  },
];

export const SHIPPING_FAQS = [
  {
    id: 'faq-coverage',
    question: 'Where do you deliver?',
    answer:
      "We ship to every state and union territory in India, delivered door to door. No matter where you are — metro, town or village — if there's a postal address, we'll get your order there.",
  },
  {
    id: 'faq-dispatch',
    question: 'How long does delivery take?',
    answer:
      "Orders are packed and dispatched quickly after payment is confirmed. Exact delivery timelines depend on your pin code, and you'll receive tracking updates once your order is on its way.",
  },
  {
    id: 'faq-tracking',
    question: 'How do I track my order?',
    answer:
      "You'll get order and shipping updates by email, including tracking details once your parcel leaves our facility.",
  },
  {
    id: 'faq-returns',
    question: "What if the product doesn't suit my skin?",
    answer:
      "Our products are made for daily use across all skin types and all ages. If a product doesn't suit your skin, stop using it and message us — we'll help you figure out what works.",
  },
  {
    id: 'faq-pricing',
    question: 'Are there any hidden charges?',
    answer:
      "Prices are listed in rupees on every product page, with no hidden charges at checkout. Free shipping applies on orders over ₹599.",
  },
];

export const INDIAN_STATES = [
  'Maharashtra',
  'Delhi NCR',
  'Karnataka',
  'Tamil Nadu',
  'Telangana',
  'Gujarat',
  'West Bengal',
  'Rajasthan',
  'Uttar Pradesh',
  'Kerala',
  'Punjab',
  'Haryana',
  'Madhya Pradesh',
  'Other State / UT',
];
