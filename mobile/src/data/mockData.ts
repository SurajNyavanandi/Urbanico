import { Product, CardItem, Variant } from '@/components/Common/types';

// Import actual images
const sandImage = require('@/assets/images/sand.png');
const cementImage = require('@/assets/images/cement.png');
const brickImage = require('@/assets/images/brick.png');
const stoneImage = require('@/assets/images/stone.png');
const ironbarsImage = require('@/assets/images/ironbars.png');
const masonImage = require('@/assets/images/mason.png');
const painterImage = require('@/assets/images/painter.png');
const fabricatorImage = require('@/assets/images/fabricator.png');

// ========== MATERIALS PRODUCTS ==========

// Sand Products - Multiple types for listing view (3 separate products)
const plasteringSandProduct: Product = {
  id: 'sand-plastering-001',
  title: 'Plastering Sand',
  description: '0.15 mm to 2.36 mm',
  imageUrl: sandImage,
  badge: 'add to cart',
  variants: [
    { id: 'sand-plas-bag-10kg', name: 'Bag (10 KG)', price: 70, unit: 'bag' },
    { id: 'sand-plas-bag-25kg', name: 'Bag (25 KG)', price: 120, unit: 'bag' },
    { id: 'sand-plas-auto', name: 'Auto (~1 Ton)', price: 1700, unit: 'load' },
    { id: 'sand-plas-tractor-body', name: 'Tractor Body level (~1.5 Ton)', price: 2300, unit: 'load' },
    { id: 'sand-plas-tractor-full', name: 'Tractor Full level (~3 Tons)', price: 2700, unit: 'load' },
    { id: 'sand-plas-truck', name: 'Truck (~10 Tons)', price: 15000, unit: 'load' },
  ],
};

const regularSandProduct: Product = {
  id: 'sand-regular-001',
  title: 'Regular Sand',
  description: '0.15 mm to 2.36 mm',
  imageUrl: sandImage,
  badge: 'add to cart',
  variants: [
    { id: 'sand-reg-bag-10kg', name: 'Bag (10 KG)', price: 65, unit: 'bag' },
    { id: 'sand-reg-bag-25kg', name: 'Bag (25 KG)', price: 110, unit: 'bag' },
    { id: 'sand-reg-auto', name: 'Auto (~1 Ton)', price: 1600, unit: 'load' },
    { id: 'sand-reg-tractor-body', name: 'Tractor Body level (~1.5 Ton)', price: 2200, unit: 'load' },
    { id: 'sand-reg-tractor-full', name: 'Tractor Full level (~3 Tons)', price: 2600, unit: 'load' },
    { id: 'sand-reg-truck', name: 'Truck (~10 Tons)', price: 14500, unit: 'load' },
  ],
};

const graySandProduct: Product = {
  id: 'sand-gray-001',
  title: 'Gray Sand',
  description: '0.15 mm to 2.36 mm',
  imageUrl: sandImage,
  badge: 'add to cart',
  variants: [
    { id: 'sand-gray-bag-10kg', name: 'Bag (10 KG)', price: 80, unit: 'bag' },
    { id: 'sand-gray-bag-25kg', name: 'Bag (25 KG)', price: 130, unit: 'bag' },
    { id: 'sand-gray-auto', name: 'Auto (~1 Ton)', price: 1800, unit: 'load' },
    { id: 'sand-gray-tractor-body', name: 'Tractor Body level (~1.5 Ton)', price: 2400, unit: 'load' },
    { id: 'sand-gray-tractor-full', name: 'Tractor Full level (~3 Tons)', price: 2800, unit: 'load' },
    { id: 'sand-gray-truck', name: 'Truck (~10 Tons)', price: 15500, unit: 'load' },
  ],
};

// Bricks with variants
const bricksProduct: Product = {
  id: 'bricks-001',
  title: 'Bricks',
  description: 'Red clay bricks for walls',
  imageUrl: brickImage,
  badge: 'In Stock',
  variants: [
    { id: 'bricks-box-500', name: 'Box (500 pieces)', price: 3500, unit: 'box' },
    { id: 'bricks-1000', name: '1000 pieces', price: 6800, unit: 'qty' },
    { id: 'bricks-stack-5k', name: 'Stack (5000 pieces)', price: 32000, unit: 'stack' },
    { id: 'bricks-truck', name: 'Truck Load (~35000 pcs)', price: 200000, unit: 'truck' },
  ],
};

// Cement with variants
const cementProduct: Product = {
  id: 'cement-001',
  title: 'Cement',
  description: 'Portland cement for construction',
  imageUrl: cementImage,
  badge: 'In Stock',
  variants: [
    { id: 'cement-bag-25kg', name: '25 kg Bag', price: 300, unit: 'bag' },
    { id: 'cement-bag-50kg', name: '50 kg Bag', price: 450, unit: 'bag' },
    { id: 'cement-bags-40', name: '40 Bags (2 Ton)', price: 17000, unit: 'lot' },
    { id: 'cement-truck', name: 'Bulk Truck (20 Ton)', price: 145000, unit: 'truck' },
  ],
};

// Stone/Aggregate with variants
const stoneProduct: Product = {
  id: 'stone-001',
  title: 'Stone',
  description: 'Crushed stone for foundations',
  imageUrl: stoneImage,
  badge: 'In Stock',
  variants: [
    { id: 'stone-10mm-ton', name: '10mm Stone per Ton', price: 250, unit: 'ton' },
    { id: 'stone-20mm-ton', name: '20mm Stone per Ton', price: 280, unit: 'ton' },
    { id: 'stone-40mm-ton', name: '40mm Stone per Ton', price: 320, unit: 'ton' },
    { id: 'stone-auto', name: 'Auto Load (~1 Ton)', price: 1200, unit: 'load' },
    { id: 'stone-truck', name: 'Truck Load (~10 Tons)', price: 10000, unit: 'truck' },
  ],
};

// Steel Rods with variants
const steelProduct: Product = {
  id: 'steel-001',
  title: 'Steel Rods',
  description: 'TMT steel rods for construction',
  imageUrl: ironbarsImage,
  badge: 'In Stock',
  variants: [
    { id: 'steel-8mm', name: '8mm Rod', price: 45, unit: 'kg' },
    { id: 'steel-10mm', name: '10mm Rod', price: 55, unit: 'kg' },
    { id: 'steel-12mm', name: '12mm Rod', price: 65, unit: 'kg' },
    { id: 'steel-16mm', name: '16mm Rod', price: 85, unit: 'kg' },
    { id: 'steel-bundle', name: 'Bundle (500 kg)', price: 27000, unit: 'bundle' },
  ],
};

// PVC Pipes with variants
const pipesProduct: Product = {
  id: 'pipes-001',
  title: 'PVC Pipes',
  description: 'High quality PVC pipes for water supply',
  imageUrl: '🔧',
  badge: 'Available',
  variants: [
    { id: 'pipes-0.5', name: '0.5 inch', price: 20, unit: 'meter' },
    { id: 'pipes-1', name: '1 inch', price: 35, unit: 'meter' },
    { id: 'pipes-1.5', name: '1.5 inch', price: 50, unit: 'meter' },
    { id: 'pipes-2', name: '2 inch', price: 70, unit: 'meter' },
  ],
};

// ========== SERVICES PRODUCTS ==========

const masonProduct: Product = {
  id: 'mason-001',
  title: 'Mason',
  description: 'Skilled masonry work',
  imageUrl: masonImage,
  badge: 'Available',
  variants: [
    { id: 'mason-day', name: 'Per Day', price: 800, unit: 'day' },
    { id: 'mason-week', name: 'Per Week', price: 4500, unit: 'week' },
    { id: 'mason-month', name: 'Per Month', price: 15000, unit: 'month' },
  ],
};

const carpenterProduct: Product = {
  id: 'carpenter-001',
  title: 'Carpenter',
  description: 'Expert carpentry services',
  imageUrl: fabricatorImage,
  badge: 'Skilled',
  variants: [
    { id: 'carpenter-day', name: 'Per Day', price: 900, unit: 'day' },
    { id: 'carpenter-week', name: 'Per Week', price: 5000, unit: 'week' },
    { id: 'carpenter-month', name: 'Per Month', price: 18000, unit: 'month' },
  ],
};

const painterProduct: Product = {
  id: 'painter-001',
  title: 'Painter',
  description: 'House painting services',
  imageUrl: painterImage,
  badge: 'Available',
  variants: [
    { id: 'painter-sqft-10', name: 'Per 100 Sq.Ft', price: 1500, unit: 'sqft' },
    { id: 'painter-day', name: 'Per Day', price: 700, unit: 'day' },
    { id: 'painter-month', name: 'Per Month', price: 12000, unit: 'month' },
  ],
};

const electricianProduct: Product = {
  id: 'electrician-001',
  title: 'Electrician',
  description: 'Licensed electrician',
  imageUrl: '⚡',
  badge: 'Certified',
  variants: [
    { id: 'electrician-hour', name: 'Per Hour', price: 200, unit: 'hour' },
    { id: 'electrician-day', name: 'Per Day', price: 1500, unit: 'day' },
    { id: 'electrician-visit', name: 'Service Visit', price: 500, unit: 'visit' },
  ],
};

const plumberProduct: Product = {
  id: 'plumber-001',
  title: 'Plumber',
  description: 'Professional plumbing services',
  imageUrl: '🔧',
  badge: 'Available',
  variants: [
    { id: 'plumber-visit', name: 'Service Visit', price: 500, unit: 'visit' },
    { id: 'plumber-day', name: 'Per Day', price: 1200, unit: 'day' },
    { id: 'plumber-month', name: 'Per Month', price: 15000, unit: 'month' },
  ],
};

// ========== CATEGORY GRID ITEMS ==========

const materialsItems: CardItem[] = [
  {
    id: 'materials-sand',
    title: 'Sand',
    imageUrl: sandImage,
    badge: 'Bulk',
  },
  {
    id: 'materials-bricks',
    title: 'Bricks',
    imageUrl: brickImage,
    badge: 'In Stock',
  },
  {
    id: 'materials-cement',
    title: 'Cement',
    imageUrl: cementImage,
    badge: 'New',
  },
  {
    id: 'materials-stone',
    title: 'Stone',
    imageUrl: stoneImage,
    badge: 'Popular',
  },
  {
    id: 'materials-steel',
    title: 'Steel',
    imageUrl: ironbarsImage,
    badge: 'In Stock',
  },
  {
    id: 'materials-pipes',
    title: 'PVC Pipes',
    imageUrl: '🔧',
    badge: 'Available',
  },
];

const servicesItems: CardItem[] = [
  {
    id: 'services-mason',
    title: 'Mason',
    imageUrl: masonImage,
    badge: 'Available',
  },
  {
    id: 'services-carpenter',
    title: 'Carpenter',
    imageUrl: fabricatorImage,
    badge: 'Skilled',
  },
  {
    id: 'services-painter',
    title: 'Painter',
    imageUrl: painterImage,
    badge: 'Available',
  },
  {
    id: 'services-electrician',
    title: 'Electrician',
    imageUrl: '⚡',
    badge: 'Certified',
  },
  {
    id: 'services-plumber',
    title: 'Plumber',
    imageUrl: '🔧',
    badge: 'Available',
  },
];

export const mockCategories = [
  {
    id: 'materials',
    name: 'Materials',
    items: materialsItems,
  },
  {
    id: 'services',
    name: 'Services',
    items: servicesItems,
  },
];

// ========== PRODUCT DATABASE ==========

const allProducts: { [key: string]: Product[] } = {
  materials: [
    plasteringSandProduct,
    regularSandProduct,
    graySandProduct,
    bricksProduct,
    cementProduct,
    stoneProduct,
    steelProduct,
    pipesProduct,
  ],
  services: [
    masonProduct,
    carpenterProduct,
    painterProduct,
    electricianProduct,
    plumberProduct,
  ],
};

// ========== EXPORT FUNCTIONS ==========

export function getProductsByCategory(categoryId: string): Product[] {
  return allProducts[categoryId] || [];
}

export function getProductById(productId: string): Product | undefined {
  for (const categoryProducts of Object.values(allProducts)) {
    const product = categoryProducts.find(p => p.id === productId);
    if (product) return product;
  }
  return undefined;
}

export function getVariantById(productId: string, variantId: string): import('@/components/Common/types').Variant | undefined {
  const product = getProductById(productId);
  return product?.variants.find(v => v.id === variantId);
}