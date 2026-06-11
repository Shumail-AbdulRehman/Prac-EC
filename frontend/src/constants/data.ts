import icons from './icons';
import images from './images';
import {FeaturesTypes, ProductTypes, SplashTypes, TabBarTypes} from './types';

const imageUrl = (id: string, width = 640, quality = 68) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

const now = new Date('2026-06-11T00:00:00.000Z').toISOString();

const SplashData: SplashTypes[] = [
  {
    image: images.splash1,
    title: 'Choose Products',
    description:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
  },
  {
    image: images.splash2,
    title: 'Make Payment',
    description:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
  },
  {
    image: images.splash3,
    title: 'Get Your Order',
    description:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
  },
];

const CategoriesData: FeaturesTypes[] = [
  {
    id: 'all',
    image: imageUrl('photo-1496747611176-843222e1e57c', 240, 58),
    title: 'All',
    subtitle: 'New edits',
  },
  {
    id: 'fashion',
    image: imageUrl('photo-1529139574466-a303027c1d8b', 240, 58),
    title: 'Fashion',
    subtitle: 'Dresses',
  },
  {
    id: 'sneakers',
    image: imageUrl('photo-1542291026-7eec264c27ff', 240, 58),
    title: 'Sneakers',
    subtitle: 'Daily wear',
  },
  {
    id: 'beauty',
    image: imageUrl('photo-1522335789203-aabd1fc54bc9', 240, 58),
    title: 'Beauty',
    subtitle: 'Glow kit',
  },
  {
    id: 'accessories',
    image: imageUrl('photo-1523170335258-f5ed11844a49', 240, 58),
    title: 'Accessories',
    subtitle: 'Finishing',
  },
  {
    id: 'kids',
    image: imageUrl('photo-1519238263530-99bdd11df2ea', 240, 58),
    title: 'Kids',
    subtitle: 'Comfy picks',
  },
];

const ProductData: ProductTypes[] = [
  {
    _id: 'p-vision-alta-sneaker',
    image: [
      imageUrl('photo-1542291026-7eec264c27ff', 720, 68),
      imageUrl('photo-1549298916-b41d501d3772', 720, 68),
    ],
    title: 'Vision Alta Sneakers',
    category: 'Sneakers',
    accentColor: '#F83758',
    description:
      'Lightweight street sneakers with cushioned soles and a clean everyday profile.',
    price: 2499,
    priceBeforeDeal: 3299,
    priceOff: '24% OFF',
    stars: 4.7,
    numberOfReview: 2841,
    ukSide: [6, 7, 8, 9, 10],
    tags: ['sneakers', 'men', 'streetwear'],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
  {
    _id: 'p-rose-knit-dress',
    image: [
      imageUrl('photo-1515886657613-9f3515b0c78f', 720, 68),
      imageUrl('photo-1503342217505-b0a15ec3261c', 720, 68),
    ],
    title: 'Rose Knit Dress',
    category: 'Fashion',
    accentColor: '#B8325F',
    description:
      'Soft ribbed knit dress with a flattering shape for casual evenings and brunch.',
    price: 1899,
    priceBeforeDeal: 2599,
    priceOff: '27% OFF',
    stars: 4.5,
    numberOfReview: 1630,
    ukSide: [6, 8, 10, 12],
    tags: ['dress', 'women', 'fashion'],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
  {
    _id: 'p-canvas-utility-jacket',
    image: [
      imageUrl('photo-1548883354-94bcfe321cbb', 720, 68),
      imageUrl('photo-1520975954732-35dd22299614', 720, 68),
    ],
    title: 'Canvas Utility Jacket',
    category: 'Fashion',
    accentColor: '#2B4A3F',
    description:
      'Structured cotton jacket with roomy pockets, clean seams, and easy layering.',
    price: 3499,
    priceBeforeDeal: 4699,
    priceOff: '26% OFF',
    stars: 4.8,
    numberOfReview: 936,
    ukSide: ['S', 'M', 'L', 'XL'],
    tags: ['jacket', 'men', 'outerwear'],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
  {
    _id: 'p-glow-serum-set',
    image: [
      imageUrl('photo-1556228720-195a672e8a03', 720, 68),
      imageUrl('photo-1608248597279-f99d160bfcbc', 720, 68),
    ],
    title: 'Glow Serum Set',
    category: 'Beauty',
    accentColor: '#E15476',
    description:
      'A brightening serum duo for daily hydration, smooth texture, and fresh skin.',
    price: 1399,
    priceBeforeDeal: 1999,
    priceOff: '30% OFF',
    stars: 4.6,
    numberOfReview: 4219,
    tags: ['beauty', 'skincare', 'serum'],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
  {
    _id: 'p-minimal-leather-watch',
    image: [
      imageUrl('photo-1523170335258-f5ed11844a49', 720, 68),
      imageUrl('photo-1508685096489-7aacd43bd3b1', 720, 68),
    ],
    title: 'Minimal Leather Watch',
    category: 'Accessories',
    accentColor: '#1F2933',
    description:
      'Slim dial watch with a stitched leather strap and polished metal case.',
    price: 2799,
    priceBeforeDeal: 3999,
    priceOff: '30% OFF',
    stars: 4.9,
    numberOfReview: 1184,
    tags: ['watch', 'accessories', 'formal'],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
  {
    _id: 'p-weekend-tote',
    image: [
      imageUrl('photo-1594223274512-ad4803739b7c', 720, 68),
      imageUrl('photo-1584917865442-de89df76afd3', 720, 68),
    ],
    title: 'Weekend Tote Bag',
    category: 'Accessories',
    accentColor: '#A04B35',
    description:
      'Roomy tote with a soft finish, strong handles, and space for daily carry.',
    price: 1699,
    priceBeforeDeal: 2399,
    priceOff: '29% OFF',
    stars: 4.4,
    numberOfReview: 772,
    tags: ['bag', 'women', 'accessories'],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
  {
    _id: 'p-kids-rainbow-hoodie',
    image: [
      imageUrl('photo-1519238263530-99bdd11df2ea', 720, 68),
      imageUrl('photo-1503919545889-aef636e10ad4', 720, 68),
    ],
    title: 'Kids Rainbow Hoodie',
    category: 'Kids',
    accentColor: '#1A8C8C',
    description:
      'Soft fleece hoodie for kids with easy movement and cheerful color blocking.',
    price: 1199,
    priceBeforeDeal: 1699,
    priceOff: '29% OFF',
    stars: 4.7,
    numberOfReview: 1295,
    ukSide: [2, 4, 6, 8],
    tags: ['kids', 'hoodie', 'winter'],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
  {
    _id: 'p-classic-white-shirt',
    image: [
      imageUrl('photo-1598033129183-c4f50c736f10', 720, 68),
      imageUrl('photo-1603252109303-2751441dd157', 720, 68),
    ],
    title: 'Classic White Shirt',
    category: 'Fashion',
    accentColor: '#334155',
    description:
      'Crisp cotton shirt with a relaxed cut that works for office or weekend styling.',
    price: 1299,
    priceBeforeDeal: 1899,
    priceOff: '32% OFF',
    stars: 4.5,
    numberOfReview: 2057,
    ukSide: ['S', 'M', 'L', 'XL'],
    tags: ['shirt', 'men', 'formal'],
    createdAt: now,
    updatedAt: now,
    __v: 0,
  },
];

const tabName = ['Home', 'Cart', 'Search', 'Setting'];
const TabBarData: TabBarTypes[] = [
  {
    title: tabName[0],
    image: icons.home,
    link: tabName[0],
    inActiveColor: '#000000',
    activeColor: '#EB3030',
  },
  {
    title: tabName[1],
    image: icons.cart,
    link: tabName[1],
    inActiveColor: '#050404',
    activeColor: '#EB3030',
    inActiveBGColor: '#FFFFFF',
    activeBGColor: '#EB3030',
  },
  {
    title: tabName[2],
    image: icons.search,
    link: tabName[2],
    inActiveColor: '#000000',
    activeColor: '#EB3030',
  },
  {
    title: tabName[3],
    image: icons.setting,
    link: tabName[3],
    inActiveColor: '#000000',
    activeColor: '#EB3030',
  },
];

export {CategoriesData, ProductData, SplashData, TabBarData};
