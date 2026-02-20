export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  images?: string[];
  details: string;
  description?: string;
  category: 'gold' | 'silver' | 'diamond';
  badge?: 'new' | 'bestseller' | 'sold-out';
  weight?: string;
  purity?: string;
}

export const products: Product[] = [
  // Gold Jewellery
  {
    id: 'gold-1',
    name: 'Mughal Style Ruby Gold Set',
    price: 1778718,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
    details: '21K Gold • 90g Gross Weight',
    description: 'An exquisite handcrafted Mughal-inspired gold set featuring authentic rubies. This masterpiece showcases traditional Pakistani craftsmanship at its finest.',
    category: 'gold',
    badge: 'bestseller',
    weight: '90g',
    purity: '21K',
  },
  {
    id: 'gold-2',
    name: 'Traditional Bridal Necklace',
    price: 2450000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
    details: '22K Gold • 125g Gross Weight',
    category: 'gold',
    badge: 'new',
    weight: '125g',
    purity: '22K',
  },
  {
    id: 'gold-3',
    name: 'Elegant Gold Bangles Set',
    price: 856000,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800',
    details: '21K Gold • 42g Gross Weight • Set of 6',
    category: 'gold',
    weight: '42g',
    purity: '21K',
  },
  {
    id: 'gold-4',
    name: 'Royal Kundan Choker',
    price: 1950000,
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800',
    details: '22K Gold • Kundan Work • 85g',
    category: 'gold',
    badge: 'new',
    weight: '85g',
    purity: '22K',
  },
  
  // Silver Jewellery
  {
    id: 'silver-1',
    name: 'Antique Silver Anklets',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
    details: '925 Sterling Silver • 80g • Pair',
    category: 'silver',
    weight: '80g',
    purity: '925 Sterling',
  },
  {
    id: 'silver-2',
    name: 'Silver Oxidized Jhumkas',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800',
    details: '925 Sterling Silver • Traditional Design',
    category: 'silver',
    badge: 'bestseller',
    purity: '925 Sterling',
  },
  {
    id: 'silver-3',
    name: 'Contemporary Silver Necklace',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
    details: '925 Sterling Silver • 45g',
    category: 'silver',
    weight: '45g',
    purity: '925 Sterling',
  },
  
  // Diamond Jewellery
  {
    id: 'diamond-1',
    name: 'Solitaire Diamond Ring',
    price: 3500000,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
    details: '18K White Gold • 1.5 Carat VVS1',
    category: 'diamond',
    badge: 'bestseller',
    purity: '18K White Gold',
  },
  {
    id: 'diamond-2',
    name: 'Diamond Tennis Bracelet',
    price: 2800000,
    image: 'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800',
    details: '18K Gold • 5 Carat Total Weight',
    category: 'diamond',
    badge: 'new',
    purity: '18K Gold',
  },
  {
    id: 'diamond-3',
    name: 'Diamond Chandelier Earrings',
    price: 1850000,
    image: 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800',
    details: '18K Gold • 3 Carat Total Weight',
    category: 'diamond',
    purity: '18K Gold',
  },
  {
    id: 'diamond-4',
    name: 'Princess Cut Pendant',
    price: 980000,
    image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=800',
    details: '18K White Gold • 0.75 Carat',
    category: 'diamond',
    badge: 'new',
    purity: '18K White Gold',
  },
];

export const getProductsByCategory = (category: 'gold' | 'silver' | 'diamond') => {
  return products.filter(p => p.category === category);
};

export const getProductById = (id: string) => {
  return products.find(p => p.id === id);
};

export const getNewArrivals = () => {
  return products.filter(p => p.badge === 'new');
};

export const getBestsellers = () => {
  return products.filter(p => p.badge === 'bestseller');
};
