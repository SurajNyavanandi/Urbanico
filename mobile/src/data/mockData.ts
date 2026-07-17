import { Category, Product } from '@/components';

// Variant options that apply to most products
const commonVariants = [
  { id: 'var-bag-10kg', name: 'Bag (10 KG)', price: 70, unit: 'KG' },
  { id: 'var-bag-25kg', name: 'Bag (25 KG)', price: 120, unit: 'KG' },
  { id: 'var-auto-1ton', name: 'Auto (~1 Ton)', price: 1700, unit: 'Ton' },
  { id: 'var-tractor-1.5ton', name: 'Tractor Body level (~1.5 Ton)', price: 2300, unit: 'Ton' },
  { id: 'var-tractor-3ton', name: 'Tractor Full level (~3 Tons)', price: 2700, unit: 'Ton' },
  { id: 'var-truck-10ton', name: 'Truck (~10 Tons)', price: 15000, unit: 'Ton' },
];

export const mockProducts: Record<string, Product[]> = {
  'materials': [
    {
      id: 'sand-001',
      title: 'Plastering Sand',
      imageUrl: '🏜️',
      description: 'High-quality sand for plastering (0.15 mm to 2.36 mm)',
      variants: commonVariants,
      badge: 'In Stock',
    },
    {
      id: 'sand-002',
      title: 'Regular Sand',
      imageUrl: '🏜️',
      description: 'Standard construction sand (0.15 mm to 2.36 mm)',
      variants: commonVariants,
    },
    {
      id: 'sand-003',
      title: 'Gray Sand',
      imageUrl: '🏜️',
      description: 'Premium gray sand for construction (0.15 mm to 2.36 mm)',
      variants: commonVariants,
    },
    {
      id: 'bricks-001',
      title: 'Red Bricks',
      imageUrl: '🧱',
      description: 'Standard red clay bricks for construction',
      variants: commonVariants,
      badge: 'Limited',
    },
    {
      id: 'bricks-002',
      title: 'Fly Ash Bricks',
      imageUrl: '🧱',
      description: 'Eco-friendly fly ash bricks',
      variants: commonVariants,
    },
    {
      id: 'cement-001',
      title: 'Portland Cement',
      imageUrl: '🪨',
      description: 'Premium grade Portland cement',
      variants: commonVariants,
    },
    {
      id: 'stone-001',
      title: 'Stone 10 mm',
      imageUrl: '⛰️',
      description: 'Aggregate stone 10 mm size',
      variants: commonVariants,
    },
    {
      id: 'stone-002',
      title: 'Stone 20 mm',
      imageUrl: '⛰️',
      description: 'Aggregate stone 20 mm size',
      variants: commonVariants,
    },
    {
      id: 'stone-003',
      title: 'Stone 40 mm',
      imageUrl: '⛰️',
      description: 'Aggregate stone 40 mm size',
      variants: commonVariants,
    },
    {
      id: 'stone-004',
      title: 'Stone 60 mm',
      imageUrl: '⛰️',
      description: 'Aggregate stone 60 mm size',
      variants: commonVariants,
    },
    {
      id: 'stone-dust-001',
      title: 'Stone Dust',
      imageUrl: '⛰️',
      description: 'Fine stone dust for finishing',
      variants: commonVariants,
    },
    {
      id: 'iron-bars-001',
      title: 'Iron Bars',
      imageUrl: '🔗',
      description: 'TMT reinforcement bars',
      variants: commonVariants,
    },
    {
      id: 'centring-001',
      title: 'Centring',
      imageUrl: '🏗️',
      description: 'Wooden centering material',
      variants: commonVariants,
    },
  ],
  'services': [
    {
      id: 'mason-001',
      title: 'Mason',
      imageUrl: '👷',
      description: 'Professional masonry services',
      variants: [
        { id: 'var-day-1', name: 'Per Day', price: 500, unit: 'Day' },
        { id: 'var-week-1', name: 'Per Week (5 days)', price: 2200, unit: 'Week' },
        { id: 'var-month-1', name: 'Per Month', price: 9000, unit: 'Month' },
      ],
    },
    {
      id: 'fabricator-001',
      title: 'Fabricator',
      imageUrl: '🔧',
      description: 'Metal fabrication and welding services',
      variants: [
        { id: 'var-day-1', name: 'Per Day', price: 600, unit: 'Day' },
        { id: 'var-week-1', name: 'Per Week (5 days)', price: 2500, unit: 'Week' },
        { id: 'var-month-1', name: 'Per Month', price: 10000, unit: 'Month' },
      ],
    },
    {
      id: 'painter-001',
      title: 'Painter',
      imageUrl: '🎨',
      description: 'Professional painting services',
      variants: [
        { id: 'var-day-1', name: 'Per Day', price: 400, unit: 'Day' },
        { id: 'var-sqft-1', name: 'Per Sq Ft', price: 50, unit: 'SqFt' },
      ],
    },
    {
      id: 'plumber-001',
      title: 'Plumber',
      imageUrl: '🚰',
      description: 'Professional plumbing services',
      variants: [
        { id: 'var-day-1', name: 'Per Day', price: 450, unit: 'Day' },
        { id: 'var-week-1', name: 'Per Week (5 days)', price: 2000, unit: 'Week' },
      ],
    },
    {
      id: 'electrician-001',
      title: 'Electrician',
      imageUrl: '⚡',
      description: 'Professional electrical services',
      variants: [
        { id: 'var-day-1', name: 'Per Day', price: 500, unit: 'Day' },
        { id: 'var-week-1', name: 'Per Week (5 days)', price: 2200, unit: 'Week' },
      ],
    },
    {
      id: 'carpenter-001',
      title: 'Carpenter',
      imageUrl: '🪵',
      description: 'Professional carpentry services',
      variants: [
        { id: 'var-day-1', name: 'Per Day', price: 550, unit: 'Day' },
        { id: 'var-week-1', name: 'Per Week (5 days)', price: 2400, unit: 'Week' },
      ],
    },
  ],
};

// Legacy mock categories for home screen (with CardItem)
export const mockCategories: Category[] = [
  {
    id: 'materials',
    name: 'Materials',
    items: [
      {
        id: 'sand-001',
        title: 'Sand',
        imageUrl: '🏜️',
        badge: 'In Stock',
      },
      {
        id: 'bricks-001',
        title: 'Bricks',
        imageUrl: '🧱',
        badge: 'Limited',
      },
      {
        id: 'cement-001',
        title: 'Cement',
        imageUrl: '🪨',
      },
      {
        id: 'stone-001',
        title: 'Stone',
        imageUrl: '⛰️',
      },
      {
        id: 'iron-bars-001',
        title: 'Iron Bars',
        imageUrl: '🔗',
      },
      {
        id: 'centring-001',
        title: 'Centring',
        imageUrl: '🏗️',
      },
    ],
  },
  {
    id: 'services',
    name: 'Services',
    items: [
      {
        id: 'mason-001',
        title: 'Mason',
        imageUrl: '👷',
      },
      {
        id: 'fabricator-001',
        title: 'Fabricator',
        imageUrl: '🔧',
      },
      {
        id: 'painter-001',
        title: 'Painter',
        imageUrl: '🎨',
      },
      {
        id: 'plumber-001',
        title: 'Plumber',
        imageUrl: '🚰',
      },
      {
        id: 'electrician-001',
        title: 'Electrician',
        imageUrl: '⚡',
      },
      {
        id: 'carpenter-001',
        title: 'Carpenter',
        imageUrl: '🪵',
      },
    ],
  },
];

/**
 * Helper function to get products by category
 */
export const getProductsByCategory = (categoryId: string): Product[] => {
  return mockProducts[categoryId] || [];
};

/**
 * Helper function to get a single product
 */
export const getProductById = (productId: string): Product | undefined => {
  for (const products of Object.values(mockProducts)) {
    const found = products.find(p => p.id === productId);
    if (found) return found;
  }
  return undefined;
};