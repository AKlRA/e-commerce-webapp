export type ArtKind =
  | 'billet'
  | 'chips'
  | 'powder'
  | 'oil'
  | 'incense'
  | 'cones'
  | 'mala'
  | 'box'
  | 'comb'
  | 'holder'
  | 'soap'
  | 'diffuser'

export type Category = 'Raw Wood' | 'Oils & Attars' | 'Incense' | 'Rituals' | 'Craft' | 'Self-care'

export interface Option {
  label: string
  /** price delta in INR added to base price */
  delta?: number
  /** colour tint used by the illustration */
  tint?: string
}

export interface Product {
  slug: string
  name: string
  tagline: string
  category: Category
  art: ArtKind
  price: number
  compareAt?: number
  rating: number
  reviews: number
  badge?: string
  description: string
  specs: [string, string][]
  optionName: string
  options: Option[]
  stock: number
}

export const SANDAL = '#c99a6b'
export const RED_SANDAL = '#a3452f'
export const ROSEWOOD = '#6b3a26'
export const TEAK = '#9a6a3a'
export const SHEESHAM = '#7a4b2a'

export const products: Product[] = [
  {
    slug: 'mysore-sandalwood-billet',
    name: 'Mysore Sandalwood Billet',
    tagline: 'Heartwood of Santalum album',
    category: 'Raw Wood',
    art: 'billet',
    price: 2400,
    rating: 4.9,
    reviews: 128,
    badge: 'Bestseller',
    description:
      'A hand-dressed billet of aged Santalum album heartwood, sourced from government-auctioned lots in Karnataka. Rub against a wet chandan stone for the purest paste, or simply keep it in a drawer to scent linen for decades.',
    specs: [
      ['Species', 'Santalum album (Indian sandalwood)'],
      ['Origin', 'Mysore, Karnataka'],
      ['Oil content', '≥ 4.5%'],
      ['Tree age', '30+ years'],
      ['Certification', 'Legally sourced, KSFD auction'],
    ],
    optionName: 'Weight',
    options: [
      { label: '100 g' },
      { label: '250 g', delta: 3200 },
      { label: '500 g', delta: 7800 },
    ],
    stock: 14,
  },
  {
    slug: 'sandalwood-essential-oil',
    name: 'Sandalwood Essential Oil',
    tagline: 'Steam-distilled, single origin',
    category: 'Oils & Attars',
    art: 'oil',
    price: 1850,
    compareAt: 2200,
    rating: 4.8,
    reviews: 342,
    badge: 'New harvest',
    description:
      'Slow steam-distilled over 48 hours from mature heartwood chips. Creamy, milky and endlessly warm. A few drops in a carrier oil make an heirloom-grade body oil.',
    specs: [
      ['Extraction', 'Steam distillation, 48 h'],
      ['Santalol', '≥ 90%'],
      ['Bottle', 'Amber glass, wooden cap'],
      ['Shelf life', 'Improves with age'],
    ],
    optionName: 'Size',
    options: [
      { label: '5 ml' },
      { label: '10 ml', delta: 1500 },
      { label: '30 ml', delta: 4900 },
    ],
    stock: 40,
  },
  {
    slug: 'hand-rolled-agarbatti',
    name: 'Hand-rolled Agarbatti',
    tagline: 'Charcoal-free incense sticks',
    category: 'Incense',
    art: 'incense',
    price: 450,
    rating: 4.7,
    reviews: 611,
    description:
      'Rolled by a women’s collective in Mysuru using sandalwood powder, halmaddi resin and bamboo. Burns clean for 45 minutes with a soft, temple-like sillage.',
    specs: [
      ['Sticks per box', '40'],
      ['Burn time', '≈ 45 min'],
      ['Binder', 'Natural halmaddi resin'],
      ['Made by', 'Nayanaa Artisan Collective'],
    ],
    optionName: 'Blend',
    options: [
      { label: 'Pure Chandan', tint: SANDAL },
      { label: 'Chandan Rose', tint: '#c46a6a' },
      { label: 'Chandan Vetiver', tint: '#7f8a5a' },
    ],
    stock: 120,
  },
  {
    slug: 'pure-chandan-powder',
    name: 'Pure Chandan Powder',
    tagline: 'Stone-ground heartwood',
    category: 'Self-care',
    art: 'powder',
    price: 690,
    rating: 4.8,
    reviews: 207,
    description:
      'Finely milled from 100% sandalwood heartwood — no fillers, no fragrance added. Mix with rose water for a cooling face pack, or offer in puja.',
    specs: [
      ['Ingredients', '100% Santalum album'],
      ['Mesh', '200 (ultra fine)'],
      ['Packaging', 'Glass jar, sheesham lid'],
    ],
    optionName: 'Type',
    options: [
      { label: 'White Chandan', tint: '#e6cfa6' },
      { label: 'Rakta Chandan', tint: RED_SANDAL, delta: 120 },
    ],
    stock: 60,
  },
  {
    slug: 'sandalwood-japa-mala',
    name: 'Sandalwood Japa Mala',
    tagline: '108 hand-turned beads',
    category: 'Rituals',
    art: 'mala',
    price: 1290,
    rating: 4.9,
    reviews: 94,
    description:
      '108 beads turned on a foot lathe and knotted on cotton thread with a guru bead and tassel. The beads release fragrance with the warmth of your hands.',
    specs: [
      ['Beads', '108 + 1 guru bead'],
      ['Bead size', '8 mm'],
      ['Thread', 'Hand-knotted cotton'],
    ],
    optionName: 'Wood',
    options: [
      { label: 'Sandalwood', tint: SANDAL },
      { label: 'Red Sandal', tint: RED_SANDAL, delta: 300 },
      { label: 'Rosewood', tint: ROSEWOOD, delta: 150 },
    ],
    stock: 22,
  },
  {
    slug: 'carved-jewellery-box',
    name: 'Carved Jewellery Box',
    tagline: 'Mysore lattice carving',
    category: 'Craft',
    art: 'box',
    price: 3600,
    compareAt: 4200,
    rating: 4.9,
    reviews: 58,
    badge: 'Handcarved',
    description:
      'A lidded box carved by third-generation artisans of the Gudigar community, lined with raw silk. Each piece takes around 9 days and carries the maker’s mark underneath.',
    specs: [
      ['Dimensions', '18 × 12 × 8 cm'],
      ['Lining', 'Raw silk'],
      ['Finish', 'Beeswax, no lacquer'],
      ['Lead time', 'Ships in 5–7 days'],
    ],
    optionName: 'Wood',
    options: [
      { label: 'Sandalwood', tint: SANDAL, delta: 1800 },
      { label: 'Rosewood', tint: ROSEWOOD },
      { label: 'Teak', tint: TEAK, delta: -600 },
    ],
    stock: 6,
  },
  {
    slug: 'wide-tooth-wooden-comb',
    name: 'Wide-tooth Wooden Comb',
    tagline: 'Anti-static, hand-polished',
    category: 'Self-care',
    art: 'comb',
    price: 540,
    rating: 4.6,
    reviews: 189,
    description:
      'Cut from a single piece of wood and polished with sandalwood oil. Glides through wet hair without snagging and leaves a faint, lasting fragrance.',
    specs: [
      ['Length', '17 cm'],
      ['Finish', 'Sandalwood oil polish'],
    ],
    optionName: 'Wood',
    options: [
      { label: 'Sandalwood', tint: SANDAL, delta: 200 },
      { label: 'Neem', tint: '#b8a06a' },
      { label: 'Sheesham', tint: SHEESHAM },
    ],
    stock: 80,
  },
  {
    slug: 'sheesham-incense-stand',
    name: 'Sheesham Incense Stand',
    tagline: 'Ash-catcher with brass inlay',
    category: 'Craft',
    art: 'holder',
    price: 780,
    rating: 4.7,
    reviews: 73,
    description:
      'A long ash-catcher in solid sheesham with a hand-set brass inlay. Fits sticks and cones alike.',
    specs: [
      ['Length', '26 cm'],
      ['Material', 'Sheesham (Indian rosewood), brass'],
    ],
    optionName: 'Finish',
    options: [
      { label: 'Natural', tint: SHEESHAM },
      { label: 'Ebonised', tint: '#3a2a22', delta: 90 },
    ],
    stock: 34,
  },
  {
    slug: 'dhoop-cones',
    name: 'Chandan Dhoop Cones',
    tagline: 'Slow-burning resin cones',
    category: 'Incense',
    art: 'cones',
    price: 380,
    rating: 4.6,
    reviews: 140,
    description:
      'Dense cones of sandalwood, guggul and cow-ghee for a thick, grounding smoke. Ideal for evening aarti or clearing a room.',
    specs: [
      ['Cones per box', '24'],
      ['Burn time', '≈ 25 min'],
    ],
    optionName: 'Pack',
    options: [{ label: 'Single box' }, { label: 'Pack of 3', delta: 640 }],
    stock: 90,
  },
  {
    slug: 'chandan-bath-soap',
    name: 'Chandan Bath Bar',
    tagline: 'Cold-process, 72-hour cure',
    category: 'Self-care',
    art: 'soap',
    price: 320,
    rating: 4.5,
    reviews: 260,
    description:
      'Cold-processed with coconut oil, sandalwood powder and essential oil, then cured for six weeks for a hard, creamy bar.',
    specs: [
      ['Weight', '125 g'],
      ['Base', 'Coconut, castor, shea'],
    ],
    optionName: 'Pack',
    options: [{ label: 'Single' }, { label: 'Set of 4', delta: 840 }],
    stock: 150,
  },
  {
    slug: 'sandalwood-chips',
    name: 'Sandalwood Chips',
    tagline: 'For havan, potpourri & burners',
    category: 'Raw Wood',
    art: 'chips',
    price: 890,
    rating: 4.7,
    reviews: 101,
    description:
      'Off-cuts of heartwood chipped by hand. Warm them on a mica plate or add to havan samagri for a rich, sweet smoke.',
    specs: [
      ['Weight', '50 g'],
      ['Size', '5–15 mm chips'],
    ],
    optionName: 'Weight',
    options: [{ label: '50 g' }, { label: '100 g', delta: 760 }],
    stock: 45,
  },
  {
    slug: 'reed-diffuser',
    name: 'Chandan Reed Diffuser',
    tagline: 'Teak cap, rattan reeds',
    category: 'Oils & Attars',
    art: 'diffuser',
    price: 1450,
    rating: 4.6,
    reviews: 66,
    description:
      'A slow, steady diffusion of sandalwood, cedar and a whisper of cardamom. Lasts up to 10 weeks in a medium room.',
    specs: [
      ['Volume', '150 ml'],
      ['Lasts', '8–10 weeks'],
      ['Cap', 'Solid teak'],
    ],
    optionName: 'Scent',
    options: [
      { label: 'Chandan', tint: SANDAL },
      { label: 'Chandan & Oud', tint: '#5a3b2a', delta: 350 },
    ],
    stock: 30,
  },
]

export const categories: Category[] = ['Raw Wood', 'Oils & Attars', 'Incense', 'Rituals', 'Craft', 'Self-care']

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)

export interface Setup {
  slug: string
  name: string
  kind: string
  description: string
  items: string[]
  scene: [string, string]
  discount: number
}

export const setups: Setup[] = [
  {
    slug: 'morning-puja',
    name: 'Morning Puja',
    kind: 'ritual',
    description: 'Everything for a quiet, fragrant start — paste, smoke and a mala for your japa.',
    items: ['pure-chandan-powder', 'hand-rolled-agarbatti', 'sandalwood-japa-mala', 'sheesham-incense-stand'],
    scene: ['#e9d8bd', '#c9a77c'],
    discount: 0.1,
  },
  {
    slug: 'self-care-shelf',
    name: 'Self-care Shelf',
    kind: 'routine',
    description: 'A slow bathroom routine built on oil, powder and wood that ages beautifully.',
    items: ['sandalwood-essential-oil', 'chandan-bath-soap', 'wide-tooth-wooden-comb', 'pure-chandan-powder'],
    scene: ['#e4dccb', '#a9b08f'],
    discount: 0.1,
  },
  {
    slug: 'heirloom-gift',
    name: 'Heirloom Gift',
    kind: 'gift set',
    description: 'For weddings and housewarmings — pieces meant to be passed down.',
    items: ['carved-jewellery-box', 'mysore-sandalwood-billet', 'sandalwood-essential-oil'],
    scene: ['#ead2c0', '#a0644a'],
    discount: 0.12,
  },
]

export const getSetup = (slug: string) => setups.find((s) => s.slug === slug)

export const setupPrice = (s: Setup) => {
  const full = s.items.reduce((sum, slug) => sum + (getProduct(slug)?.price ?? 0), 0)
  return { full, price: Math.round(full * (1 - s.discount)) }
}

export const formatINR = (n: number) =>
  '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 0 })

export const DISCOUNT_CODES: Record<string, number> = {
  NAYANAA10: 0.1,
  CHANDAN15: 0.15,
}

export const FREE_SHIPPING_OVER = 2500
