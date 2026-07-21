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

// ========== SAND PRODUCTS ==========

const plasteringSandProduct: Product = {
  id: 'sand-plastering-001',
  title: 'Plastering Sand',
  description: 'Fine sand 0.15 mm - 2.36 mm for plaster work',
  imageUrl: sandImage,
  badge: 'Bulk Available',
  variants: [
    { id: 'sand-plas-bag-20kg', name: 'Bag (20 KG)', price: 120, unit: 'bag' },
    { id: 'sand-plas-bag-50kg', name: 'Bag (50 KG)', price: 260, unit: 'bag' },
    { id: 'sand-plas-auto', name: 'Auto (~1 Ton)', price: 1800, unit: 'load' },
    { id: 'sand-plas-tractor', name: 'Tractor (~3 Tons)', price: 5000, unit: 'load' },
    { id: 'sand-plas-truck', name: 'Truck (~10 Tons)', price: 16000, unit: 'load' },
  ],
};

const regularSandProduct: Product = {
  id: 'sand-regular-001',
  title: 'Regular Sand',
  description: 'Medium sand 0.15 mm - 2.36 mm for construction',
  imageUrl: sandImage,
  badge: 'In Stock',
  variants: [
    { id: 'sand-reg-bag-20kg', name: 'Bag (20 KG)', price: 100, unit: 'bag' },
    { id: 'sand-reg-bag-50kg', name: 'Bag (50 KG)', price: 240, unit: 'bag' },
    { id: 'sand-reg-auto', name: 'Auto (~1 Ton)', price: 1650, unit: 'load' },
    { id: 'sand-reg-tractor', name: 'Tractor (~3 Tons)', price: 4700, unit: 'load' },
    { id: 'sand-reg-truck', name: 'Truck (~10 Tons)', price: 15500, unit: 'load' },
  ],
};

const grayBeachSandProduct: Product = {
  id: 'sand-graybeach-001',
  title: 'Gray Beach Sand',
  description: 'Coarse sand for foundation & flooring work',
  imageUrl: sandImage,
  badge: 'Premium',
  variants: [
    { id: 'sand-gray-bag-20kg', name: 'Bag (20 KG)', price: 140, unit: 'bag' },
    { id: 'sand-gray-bag-50kg', name: 'Bag (50 KG)', price: 300, unit: 'bag' },
    { id: 'sand-gray-auto', name: 'Auto (~1 Ton)', price: 1950, unit: 'load' },
    { id: 'sand-gray-tractor', name: 'Tractor (~3 Tons)', price: 5400, unit: 'load' },
    { id: 'sand-gray-truck', name: 'Truck (~10 Tons)', price: 17000, unit: 'load' },
  ],
};

const riverSandProduct: Product = {
  id: 'sand-river-001',
  title: 'River Sand',
  description: 'Clean river sand for high-quality concrete',
  imageUrl: sandImage,
  badge: 'Premium',
  variants: [
    { id: 'sand-river-bag-20kg', name: 'Bag (20 KG)', price: 150, unit: 'bag' },
    { id: 'sand-river-bag-50kg', name: 'Bag (50 KG)', price: 330, unit: 'bag' },
    { id: 'sand-river-auto', name: 'Auto (~1 Ton)', price: 2100, unit: 'load' },
    { id: 'sand-river-tractor', name: 'Tractor (~3 Tons)', price: 5900, unit: 'load' },
    { id: 'sand-river-truck', name: 'Truck (~10 Tons)', price: 18500, unit: 'load' },
  ],
};

const mSandProduct: Product = {
  id: 'sand-msand-001',
  title: 'M-Sand (Manufactured)',
  description: 'Crushed sand for superior concrete strength',
  imageUrl: sandImage,
  badge: 'Best Quality',
  variants: [
    { id: 'sand-msand-bag-20kg', name: 'Bag (20 KG)', price: 160, unit: 'bag' },
    { id: 'sand-msand-bag-50kg', name: 'Bag (50 KG)', price: 360, unit: 'bag' },
    { id: 'sand-msand-auto', name: 'Auto (~1 Ton)', price: 2250, unit: 'load' },
    { id: 'sand-msand-tractor', name: 'Tractor (~3 Tons)', price: 6300, unit: 'load' },
    { id: 'sand-msand-truck', name: 'Truck (~10 Tons)', price: 19500, unit: 'load' },
  ],
};

// ========== STONE & AGGREGATE PRODUCTS ==========

const stone10mmProduct: Product = {
  id: 'stone-10mm-001',
  title: 'Stone 10mm',
  description: 'Crushed stone 10mm for foundation work',
  imageUrl: stoneImage,
  badge: 'Popular',
  variants: [
    { id: 'stone-10mm-bag-20kg', name: 'Bag (20 KG)', price: 80, unit: 'bag' },
    { id: 'stone-10mm-ton', name: 'Per Ton', price: 800, unit: 'ton' },
    { id: 'stone-10mm-auto', name: 'Auto (~1 Ton)', price: 900, unit: 'load' },
    { id: 'stone-10mm-tractor', name: 'Tractor (~3 Tons)', price: 2500, unit: 'load' },
    { id: 'stone-10mm-truck', name: 'Truck (~10 Tons)', price: 8000, unit: 'load' },
  ],
};

const stone20mmProduct: Product = {
  id: 'stone-20mm-001',
  title: 'Stone 20mm',
  description: 'Crushed stone 20mm for PCC & RCC work',
  imageUrl: stoneImage,
  badge: 'In Stock',
  variants: [
    { id: 'stone-20mm-bag-20kg', name: 'Bag (20 KG)', price: 90, unit: 'bag' },
    { id: 'stone-20mm-ton', name: 'Per Ton', price: 850, unit: 'ton' },
    { id: 'stone-20mm-auto', name: 'Auto (~1 Ton)', price: 950, unit: 'load' },
    { id: 'stone-20mm-tractor', name: 'Tractor (~3 Tons)', price: 2700, unit: 'load' },
    { id: 'stone-20mm-truck', name: 'Truck (~10 Tons)', price: 8500, unit: 'load' },
  ],
};

const stone40mmProduct: Product = {
  id: 'stone-40mm-001',
  title: 'Stone 40mm',
  description: 'Crushed stone 40mm for heavy structures',
  imageUrl: stoneImage,
  badge: 'In Stock',
  variants: [
    { id: 'stone-40mm-bag-20kg', name: 'Bag (20 KG)', price: 100, unit: 'bag' },
    { id: 'stone-40mm-ton', name: 'Per Ton', price: 900, unit: 'ton' },
    { id: 'stone-40mm-auto', name: 'Auto (~1 Ton)', price: 1000, unit: 'load' },
    { id: 'stone-40mm-tractor', name: 'Tractor (~3 Tons)', price: 2800, unit: 'load' },
    { id: 'stone-40mm-truck', name: 'Truck (~10 Tons)', price: 9000, unit: 'load' },
  ],
};

const stone60mmProduct: Product = {
  id: 'stone-60mm-001',
  title: 'Stone 60mm',
  description: 'Large crushed stone 60mm for dam & road work',
  imageUrl: stoneImage,
  badge: 'Available',
  variants: [
    { id: 'stone-60mm-bag-30kg', name: 'Bag (30 KG)', price: 120, unit: 'bag' },
    { id: 'stone-60mm-ton', name: 'Per Ton', price: 950, unit: 'ton' },
    { id: 'stone-60mm-auto', name: 'Auto (~1 Ton)', price: 1050, unit: 'load' },
    { id: 'stone-60mm-tractor', name: 'Tractor (~3 Tons)', price: 2900, unit: 'load' },
    { id: 'stone-60mm-truck', name: 'Truck (~10 Tons)', price: 9500, unit: 'load' },
  ],
};

const stoneDustProduct: Product = {
  id: 'stone-dust-001',
  title: 'Stone Dust',
  description: 'Fine stone dust for leveling & filling',
  imageUrl: stoneImage,
  badge: 'Affordable',
  variants: [
    { id: 'stone-dust-bag-20kg', name: 'Bag (20 KG)', price: 40, unit: 'bag' },
    { id: 'stone-dust-ton', name: 'Per Ton', price: 600, unit: 'ton' },
    { id: 'stone-dust-auto', name: 'Auto (~1 Ton)', price: 700, unit: 'load' },
    { id: 'stone-dust-tractor', name: 'Tractor (~3 Tons)', price: 1900, unit: 'load' },
    { id: 'stone-dust-truck', name: 'Truck (~10 Tons)', price: 6000, unit: 'load' },
  ],
};

// ========== CENTERING/FORMWORK PRODUCTS ==========

const bambooPlankProduct: Product = {
  id: 'centering-bamboo-001',
  title: 'Bamboo Planks',
  description: 'Bamboo wood for formwork & centering',
  imageUrl: '🌳',
  badge: 'Eco-Friendly',
  variants: [
    { id: 'bamboo-8ft-2in', name: '8ft x 2in Plank', price: 150, unit: 'piece' },
    { id: 'bamboo-10ft-2in', name: '10ft x 2in Plank', price: 180, unit: 'piece' },
    { id: 'bamboo-12ft-2in', name: '12ft x 2in Plank', price: 220, unit: 'piece' },
    { id: 'bamboo-stack', name: 'Stack (50 pieces)', price: 7000, unit: 'stack' },
  ],
};

const woodenPoleProduct: Product = {
  id: 'centering-pole-001',
  title: 'Wooden Poles',
  description: 'Treated wooden poles for support structures',
  imageUrl: '🌲',
  badge: 'Durable',
  variants: [
    { id: 'pole-3in-8ft', name: '3 inch x 8ft', price: 280, unit: 'piece' },
    { id: 'pole-3in-10ft', name: '3 inch x 10ft', price: 330, unit: 'piece' },
    { id: 'pole-4in-10ft', name: '4 inch x 10ft', price: 420, unit: 'piece' },
    { id: 'pole-4in-12ft', name: '4 inch x 12ft', price: 500, unit: 'piece' },
  ],
};

const scaffoldingProduct: Product = {
  id: 'centering-scaffold-001',
  title: 'Metal Scaffolding',
  description: 'Safety scaffolding for high-rise work',
  imageUrl: '🏗️',
  badge: 'Premium',
  variants: [
    { id: 'scaffold-frame-5ft', name: 'Frame 5ft x 5ft', price: 800, unit: 'piece' },
    { id: 'scaffold-frame-6ft', name: 'Frame 6ft x 6ft', price: 950, unit: 'piece' },
    { id: 'scaffold-cross', name: 'Cross Brace 4ft', price: 250, unit: 'piece' },
    { id: 'scaffold-set', name: 'Complete Set (50 pcs)', price: 35000, unit: 'set' },
  ],
};

const steelPropProduct: Product = {
  id: 'centering-steelprop-001',
  title: 'Steel Props',
  description: 'Adjustable steel props for formwork support',
  imageUrl: '🔧',
  badge: 'Reliable',
  variants: [
    { id: 'steelprop-2ft-3ft', name: '2ft - 3ft Adjustable', price: 280, unit: 'piece' },
    { id: 'steelprop-3ft-5ft', name: '3ft - 5ft Adjustable', price: 350, unit: 'piece' },
    { id: 'steelprop-4ft-6ft', name: '4ft - 6ft Adjustable', price: 420, unit: 'piece' },
    { id: 'steelprop-pack', name: 'Pack of 10', price: 3200, unit: 'pack' },
  ],
};

const centeringSheetProduct: Product = {
  id: 'centering-sheet-001',
  title: 'Centering Sheets',
  description: 'Plywood sheets for slab formwork',
  imageUrl: '📦',
  badge: 'Cost-Effective',
  variants: [
    { id: 'sheet-12mm-8x4', name: '12mm Plywood 8x4 ft', price: 600, unit: 'sheet' },
    { id: 'sheet-18mm-8x4', name: '18mm Plywood 8x4 ft', price: 900, unit: 'sheet' },
    { id: 'sheet-shuttering', name: 'Shuttering Grade', price: 1200, unit: 'sheet' },
    { id: 'sheet-bundle', name: 'Bundle (10 sheets)', price: 5800, unit: 'bundle' },
  ],
};

// ========== CEMENT PRODUCTS ==========

const ordinaryPortlandCementProduct: Product = {
  id: 'cement-opc-001',
  title: 'OPC Cement (43 Grade)',
  description: 'Ordinary Portland Cement 43 Grade',
  imageUrl: cementImage,
  badge: 'Standard',
  variants: [
    { id: 'cement-opc-25kg', name: 'Bag (25 KG)', price: 310, unit: 'bag' },
    { id: 'cement-opc-50kg', name: 'Bag (50 KG)', price: 580, unit: 'bag' },
    { id: 'cement-opc-40bags', name: '40 Bags (2 Tons)', price: 22000, unit: 'lot' },
    { id: 'cement-opc-truck', name: 'Truck (~30 Tons)', price: 165000, unit: 'truck' },
  ],
};

const opc53CementProduct: Product = {
  id: 'cement-opc53-001',
  title: 'OPC Cement (53 Grade)',
  description: 'High strength OPC 53 Grade cement',
  imageUrl: cementImage,
  badge: 'High Strength',
  variants: [
    { id: 'cement-53-25kg', name: 'Bag (25 KG)', price: 340, unit: 'bag' },
    { id: 'cement-53-50kg', name: 'Bag (50 KG)', price: 640, unit: 'bag' },
    { id: 'cement-53-40bags', name: '40 Bags (2 Tons)', price: 24000, unit: 'lot' },
    { id: 'cement-53-truck', name: 'Truck (~30 Tons)', price: 180000, unit: 'truck' },
  ],
};

const pozzolonaCementProduct: Product = {
  id: 'cement-ppc-001',
  title: 'PPC Cement',
  description: 'Pozzolana Portland Cement eco-friendly',
  imageUrl: cementImage,
  badge: 'Eco-Friendly',
  variants: [
    { id: 'cement-ppc-25kg', name: 'Bag (25 KG)', price: 290, unit: 'bag' },
    { id: 'cement-ppc-50kg', name: 'Bag (50 KG)', price: 540, unit: 'bag' },
    { id: 'cement-ppc-40bags', name: '40 Bags (2 Tons)', price: 20000, unit: 'lot' },
    { id: 'cement-ppc-truck', name: 'Truck (~30 Tons)', price: 150000, unit: 'truck' },
  ],
};

// ========== BRICKS & BLOCKS PRODUCTS ==========

const redClay1stQualityProduct: Product = {
  id: 'bricks-red1st-001',
  title: 'Red Clay Bricks (1st Quality)',
  description: 'Premium red clay bricks for walls',
  imageUrl: brickImage,
  badge: 'Premium',
  variants: [
    { id: 'bricks-1st-100pc', name: '100 pieces', price: 700, unit: 'qty' },
    { id: 'bricks-1st-500pc', name: '500 pieces (1 Stack)', price: 3300, unit: 'stack' },
    { id: 'bricks-1st-1000pc', name: '1000 pieces (2 Stacks)', price: 6400, unit: 'qty' },
    { id: 'bricks-1st-truck', name: 'Truck (~40000 pcs)', price: 240000, unit: 'truck' },
  ],
};

const solidConcretBlockProduct: Product = {
  id: 'blocks-concrete-001',
  title: 'Solid Concrete Blocks',
  description: 'Solid concrete blocks 400x200x100mm',
  imageUrl: '🧱',
  badge: 'In Stock',
  variants: [
    { id: 'block-100pc', name: '100 pieces', price: 1200, unit: 'qty' },
    { id: 'block-500pc', name: '500 pieces', price: 5500, unit: 'qty' },
    { id: 'block-1000pc', name: '1000 pieces', price: 10500, unit: 'qty' },
    { id: 'block-truck', name: 'Truck (~50000 pcs)', price: 500000, unit: 'truck' },
  ],
};

const hollowBlockProduct: Product = {
  id: 'blocks-hollow-001',
  title: 'Hollow Concrete Blocks',
  description: 'Hollow blocks 400x200x200mm lightweight',
  imageUrl: '🧱',
  badge: 'Lightweight',
  variants: [
    { id: 'hblock-100pc', name: '100 pieces', price: 900, unit: 'qty' },
    { id: 'hblock-500pc', name: '500 pieces', price: 4200, unit: 'qty' },
    { id: 'hblock-1000pc', name: '1000 pieces', price: 8000, unit: 'qty' },
    { id: 'hblock-truck', name: 'Truck (~60000 pcs)', price: 450000, unit: 'truck' },
  ],
};

// ========== STEEL PRODUCTS ==========

const tmt8mmProduct: Product = {
  id: 'steel-tmt-8mm',
  title: 'TMT Steel Rod 8mm',
  description: 'Thermo-Mechanically Treated steel rods 8mm',
  imageUrl: ironbarsImage,
  badge: 'Popular',
  variants: [
    { id: 'tmt-8-5kg', name: '5 KG Bundle', price: 220, unit: 'bundle' },
    { id: 'tmt-8-25kg', name: '25 KG Coil', price: 1080, unit: 'coil' },
    { id: 'tmt-8-500kg', name: '500 KG Bundle', price: 21000, unit: 'bundle' },
    { id: 'tmt-8-truck', name: 'Truck (~25 Tons)', price: 1050000, unit: 'truck' },
  ],
};

const tmt10mmProduct: Product = {
  id: 'steel-tmt-10mm',
  title: 'TMT Steel Rod 10mm',
  description: 'Thermo-Mechanically Treated steel rods 10mm',
  imageUrl: ironbarsImage,
  badge: 'In Stock',
  variants: [
    { id: 'tmt-10-5kg', name: '5 KG Bundle', price: 270, unit: 'bundle' },
    { id: 'tmt-10-25kg', name: '25 KG Coil', price: 1320, unit: 'coil' },
    { id: 'tmt-10-500kg', name: '500 KG Bundle', price: 25900, unit: 'bundle' },
    { id: 'tmt-10-truck', name: 'Truck (~25 Tons)', price: 1295000, unit: 'truck' },
  ],
};

const tmt12mmProduct: Product = {
  id: 'steel-tmt-12mm',
  title: 'TMT Steel Rod 12mm',
  description: 'Thermo-Mechanically Treated steel rods 12mm',
  imageUrl: ironbarsImage,
  badge: 'Standard',
  variants: [
    { id: 'tmt-12-5kg', name: '5 KG Bundle', price: 320, unit: 'bundle' },
    { id: 'tmt-12-25kg', name: '25 KG Coil', price: 1590, unit: 'coil' },
    { id: 'tmt-12-500kg', name: '500 KG Bundle', price: 31200, unit: 'bundle' },
    { id: 'tmt-12-truck', name: 'Truck (~25 Tons)', price: 1560000, unit: 'truck' },
  ],
};

const steelAngleProduct: Product = {
  id: 'steel-angle-001',
  title: 'Steel Angle Iron',
  description: 'Structural steel angle 40x40x4mm',
  imageUrl: '⌐',
  badge: 'Available',
  variants: [
    { id: 'angle-50', name: '50mm Angle per KG', price: 60, unit: 'kg' },
    { id: 'angle-63', name: '63mm Angle per KG', price: 62, unit: 'kg' },
    { id: 'angle-75', name: '75mm Angle per KG', price: 65, unit: 'kg' },
    { id: 'angle-bundle', name: '500 KG Bundle', price: 30000, unit: 'bundle' },
  ],
};

// ========== ELECTRICAL PRODUCTS ==========

const copperWireProduct: Product = {
  id: 'elec-wire-001',
  title: 'Copper Wire',
  description: 'High quality copper wiring cable',
  imageUrl: '⚡',
  badge: 'Premium',
  variants: [
    { id: 'wire-1.5mm-100m', name: '1.5mm x 100 meters', price: 850, unit: 'roll' },
    { id: 'wire-2.5mm-100m', name: '2.5mm x 100 meters', price: 1350, unit: 'roll' },
    { id: 'wire-4mm-100m', name: '4mm x 100 meters', price: 2100, unit: 'roll' },
    { id: 'wire-6mm-100m', name: '6mm x 100 meters', price: 3150, unit: 'roll' },
  ],
};

const electricalConduitProduct: Product = {
  id: 'elec-conduit-001',
  title: 'Electrical Conduit',
  description: 'PVC electrical conduit pipes',
  imageUrl: '🔧',
  badge: 'Available',
  variants: [
    { id: 'conduit-20mm-10m', name: '20mm x 10 meters', price: 240, unit: 'piece' },
    { id: 'conduit-25mm-10m', name: '25mm x 10 meters', price: 320, unit: 'piece' },
    { id: 'conduit-32mm-10m', name: '32mm x 10 meters', price: 450, unit: 'piece' },
    { id: 'conduit-40mm-10m', name: '40mm x 10 meters', price: 580, unit: 'piece' },
  ],
};

const switchBoardProduct: Product = {
  id: 'elec-board-001',
  title: 'Distribution Board',
  description: 'Electrical distribution switchboard',
  imageUrl: '📦',
  badge: 'In Stock',
  variants: [
    { id: 'board-4way', name: '4-Way Distribution Board', price: 800, unit: 'piece' },
    { id: 'board-6way', name: '6-Way Distribution Board', price: 1200, unit: 'piece' },
    { id: 'board-8way', name: '8-Way Distribution Board', price: 1600, unit: 'piece' },
    { id: 'board-12way', name: '12-Way Distribution Board', price: 2400, unit: 'piece' },
  ],
};

// ========== PLUMBING PRODUCTS ==========

const pvcPipe15mmProduct: Product = {
  id: 'plumb-pipe-15',
  title: 'PVC Pipe 15mm',
  description: 'High-pressure PVC water pipe 15mm',
  imageUrl: '🔧',
  badge: 'Standard',
  variants: [
    { id: 'pipe-15-10m', name: '10 meters', price: 220, unit: 'roll' },
    { id: 'pipe-15-100m', name: '100 meters', price: 2000, unit: 'roll' },
    { id: 'pipe-15-piece', name: 'Per meter', price: 20, unit: 'meter' },
    { id: 'pipe-15-bundle', name: 'Bulk (500m)', price: 9500, unit: 'bundle' },
  ],
};

const pvcPipe20mmProduct: Product = {
  id: 'plumb-pipe-20',
  title: 'PVC Pipe 20mm',
  description: 'High-pressure PVC water pipe 20mm',
  imageUrl: '🔧',
  badge: 'Popular',
  variants: [
    { id: 'pipe-20-10m', name: '10 meters', price: 290, unit: 'roll' },
    { id: 'pipe-20-100m', name: '100 meters', price: 2700, unit: 'roll' },
    { id: 'pipe-20-piece', name: 'Per meter', price: 27, unit: 'meter' },
    { id: 'pipe-20-bundle', name: 'Bulk (500m)', price: 12500, unit: 'bundle' },
  ],
};

const sanitaryFittingsProduct: Product = {
  id: 'plumb-fitting-001',
  title: 'Sanitary Fittings',
  description: 'PVC sanitary fittings & accessories',
  imageUrl: '🚰',
  badge: 'Complete Range',
  variants: [
    { id: 'fitting-elbows', name: 'Elbow (25 pieces)', price: 450, unit: 'pack' },
    { id: 'fitting-tees', name: 'Tees (25 pieces)', price: 550, unit: 'pack' },
    { id: 'fitting-joints', name: 'Joints (50 pieces)', price: 650, unit: 'pack' },
    { id: 'fitting-kit', name: 'Complete Kit', price: 2000, unit: 'kit' },
  ],
};

// ========== PAINT & COATING PRODUCTS ==========

const interiorEmulsionPaintProduct: Product = {
  id: 'paint-interior-001',
  title: 'Interior Emulsion Paint',
  description: 'Premium interior wall paint',
  imageUrl: '🎨',
  badge: 'Best Coverage',
  variants: [
    { id: 'paint-int-1ltr', name: '1 Liter', price: 280, unit: 'liter' },
    { id: 'paint-int-5ltr', name: '5 Liters', price: 1280, unit: 'can' },
    { id: 'paint-int-10ltr', name: '10 Liters', price: 2450, unit: 'can' },
    { id: 'paint-int-20ltr', name: '20 Liters', price: 4700, unit: 'can' },
  ],
};

const exteriorSheenPaintProduct: Product = {
  id: 'paint-exterior-001',
  title: 'Exterior Sheen Paint',
  description: 'Weather-resistant exterior paint',
  imageUrl: '🎨',
  badge: 'UV Protected',
  variants: [
    { id: 'paint-ext-1ltr', name: '1 Liter', price: 350, unit: 'liter' },
    { id: 'paint-ext-5ltr', name: '5 Liters', price: 1600, unit: 'can' },
    { id: 'paint-ext-10ltr', name: '10 Liters', price: 3050, unit: 'can' },
    { id: 'paint-ext-20ltr', name: '20 Liters', price: 5850, unit: 'can' },
  ],
};

const primePuttyProduct: Product = {
  id: 'paint-putty-001',
  title: 'Prime Putty',
  description: 'Wall finishing putty & primer',
  imageUrl: '🪣',
  badge: 'Quality Finish',
  variants: [
    { id: 'putty-5kg', name: '5 KG Bucket', price: 380, unit: 'bucket' },
    { id: 'putty-20kg', name: '20 KG Bucket', price: 1400, unit: 'bucket' },
    { id: 'putty-50kg', name: '50 KG Bucket', price: 3250, unit: 'bucket' },
    { id: 'putty-bulk', name: 'Bulk (200 KG)', price: 12000, unit: 'qty' },
  ],
};

// ========== TILES & FLOORING PRODUCTS ==========

const ceramicTilesProduct: Product = {
  id: 'tiles-ceramic-001',
  title: 'Ceramic Tiles',
  description: 'Glazed ceramic wall tiles 30x30cm',
  imageUrl: '⬜',
  badge: 'Affordable',
  variants: [
    { id: 'ceramic-pack-10', name: 'Pack (10 tiles)', price: 650, unit: 'pack' },
    { id: 'ceramic-sqm-1', name: 'Per Sq.Meter', price: 680, unit: 'sqm' },
    { id: 'ceramic-box-25', name: 'Box (25 tiles)', price: 1500, unit: 'box' },
    { id: 'ceramic-bulk-100', name: 'Bulk (100 tiles)', price: 5500, unit: 'qty' },
  ],
};

const porcelainTilesProduct: Product = {
  id: 'tiles-porcelain-001',
  title: 'Porcelain Tiles',
  description: 'Premium porcelain tiles 60x60cm',
  imageUrl: '⬜',
  badge: 'Premium',
  variants: [
    { id: 'porcelain-pack-4', name: 'Pack (4 tiles)', price: 1800, unit: 'pack' },
    { id: 'porcelain-sqm-1', name: 'Per Sq.Meter', price: 1850, unit: 'sqm' },
    { id: 'porcelain-box-10', name: 'Box (10 tiles)', price: 4200, unit: 'box' },
    { id: 'porcelain-bulk-50', name: 'Bulk (50 tiles)', price: 18000, unit: 'qty' },
  ],
};

// ========== SERVICE PRODUCTS ==========

const masonServiceProduct: Product = {
  id: 'service-mason-001',
  title: 'Mason Service',
  description: 'Skilled masonry & bricklaying work',
  imageUrl: masonImage,
  badge: 'Experienced',
  variants: [
    { id: 'mason-day', name: 'Per Day (8 hrs)', price: 900, unit: 'day' },
    { id: 'mason-week', name: 'Per Week (6 days)', price: 5000, unit: 'week' },
    { id: 'mason-month', name: 'Per Month', price: 18000, unit: 'month' },
    { id: 'mason-sqft', name: 'Per 100 Sq.Ft (Bricklay)', price: 3500, unit: 'sqft' },
  ],
};

const carpenterServiceProduct: Product = {
  id: 'service-carpenter-001',
  title: 'Carpenter Service',
  description: 'Expert carpentry & woodwork services',
  imageUrl: fabricatorImage,
  badge: 'Skilled',
  variants: [
    { id: 'carpenter-day', name: 'Per Day (8 hrs)', price: 1000, unit: 'day' },
    { id: 'carpenter-week', name: 'Per Week (6 days)', price: 5500, unit: 'week' },
    { id: 'carpenter-month', name: 'Per Month', price: 20000, unit: 'month' },
    { id: 'carpenter-sqft', name: 'Per 100 Sq.Ft (Finishing)', price: 4000, unit: 'sqft' },
  ],
};

const painterServiceProduct: Product = {
  id: 'service-painter-001',
  title: 'Painter Service',
  description: 'Interior & exterior painting services',
  imageUrl: painterImage,
  badge: 'Professional',
  variants: [
    { id: 'painter-day', name: 'Per Day (8 hrs)', price: 800, unit: 'day' },
    { id: 'painter-week', name: 'Per Week (6 days)', price: 4500, unit: 'week' },
    { id: 'painter-100sqft', name: 'Per 100 Sq.Ft', price: 1800, unit: 'sqft' },
    { id: 'painter-month', name: 'Per Month', price: 16000, unit: 'month' },
  ],
};

const electricianServiceProduct: Product = {
  id: 'service-electrician-001',
  title: 'Electrician Service',
  description: 'Licensed electrical work & wiring',
  imageUrl: '⚡',
  badge: 'Certified',
  variants: [
    { id: 'electrician-hour', name: 'Per Hour', price: 250, unit: 'hour' },
    { id: 'electrician-day', name: 'Per Day (8 hrs)', price: 1800, unit: 'day' },
    { id: 'electrician-visit', name: 'Service Call', price: 600, unit: 'visit' },
    { id: 'electrician-month', name: 'Per Month (Retainer)', price: 20000, unit: 'month' },
  ],
};

const plumberServiceProduct: Product = {
  id: 'service-plumber-001',
  title: 'Plumber Service',
  description: 'Professional plumbing & water work',
  imageUrl: '🔧',
  badge: 'Reliable',
  variants: [
    { id: 'plumber-visit', name: 'Service Call', price: 600, unit: 'visit' },
    { id: 'plumber-day', name: 'Per Day (8 hrs)', price: 1500, unit: 'day' },
    { id: 'plumber-week', name: 'Per Week (6 days)', price: 8000, unit: 'week' },
    { id: 'plumber-month', name: 'Per Month', price: 20000, unit: 'month' },
  ],
};

const welderServiceProduct: Product = {
  id: 'service-welder-001',
  title: 'Welder Service',
  description: 'Metal welding & fabrication work',
  imageUrl: '🔥',
  badge: 'Skilled',
  variants: [
    { id: 'welder-day', name: 'Per Day (8 hrs)', price: 1200, unit: 'day' },
    { id: 'welder-week', name: 'Per Week (6 days)', price: 6500, unit: 'week' },
    { id: 'welder-hour', name: 'Per Hour', price: 180, unit: 'hour' },
    { id: 'welder-month', name: 'Per Month', price: 22000, unit: 'month' },
  ],
};

const concreteWorkerProduct: Product = {
  id: 'service-concrete-001',
  title: 'Concrete Worker',
  description: 'RCC work & concrete pouring services',
  imageUrl: '🏗️',
  badge: 'Experienced',
  variants: [
    { id: 'concrete-day', name: 'Per Day (8 hrs)', price: 900, unit: 'day' },
    { id: 'concrete-week', name: 'Per Week (6 days)', price: 5000, unit: 'week' },
    { id: 'concrete-cbm', name: 'Per Cubic Meter', price: 2500, unit: 'cbm' },
    { id: 'concrete-month', name: 'Per Month', price: 18000, unit: 'month' },
  ],
};

// ========== CATEGORY GRID ITEMS ==========

const materialsItems: CardItem[] = [
  { id: 'materials-sand', title: 'Sand', imageUrl: sandImage, badge: 'Bulk' },
  { id: 'materials-stone', title: 'Stone', imageUrl: stoneImage, badge: 'Popular' },
  { id: 'materials-centering', title: 'Centering', imageUrl: '🌳', badge: 'Formwork' },
  { id: 'materials-cement', title: 'Cement', imageUrl: cementImage, badge: 'In Stock' },
  { id: 'materials-bricks', title: 'Bricks', imageUrl: brickImage, badge: 'Premium' },
  { id: 'materials-steel', title: 'Steel', imageUrl: ironbarsImage, badge: 'TMT' },
  { id: 'materials-electrical', title: 'Electrical', imageUrl: '⚡', badge: 'Premium' },
  { id: 'materials-plumbing', title: 'Plumbing', imageUrl: '🔧', badge: 'Quality' },
  { id: 'materials-paint', title: 'Paint', imageUrl: '🎨', badge: 'Coating' },
  { id: 'materials-tiles', title: 'Tiles', imageUrl: '⬜', badge: 'Ceramic' },
];

const servicesItems: CardItem[] = [
  { id: 'services-mason', title: 'Mason', imageUrl: masonImage, badge: 'Skilled' },
  { id: 'services-carpenter', title: 'Carpenter', imageUrl: fabricatorImage, badge: 'Expert' },
  { id: 'services-painter', title: 'Painter', imageUrl: painterImage, badge: 'Professional' },
  { id: 'services-electrician', title: 'Electrician', imageUrl: '⚡', badge: 'Certified' },
  { id: 'services-plumber', title: 'Plumber', imageUrl: '🔧', badge: 'Reliable' },
  { id: 'services-welder', title: 'Welder', imageUrl: '🔥', badge: 'Skilled' },
  { id: 'services-concrete', title: 'Concrete', imageUrl: '🏗️', badge: 'RCC Work' },
];

export const mockCategories = [
  { id: 'materials', name: 'Materials', items: materialsItems },
  { id: 'services', name: 'Services', items: servicesItems },
];

// ========== PRODUCT DATABASE ==========

const allProducts: { [key: string]: Product[] } = {
  materials: [
    plasteringSandProduct,
    regularSandProduct,
    grayBeachSandProduct,
    riverSandProduct,
    mSandProduct,
    stone10mmProduct,
    stone20mmProduct,
    stone40mmProduct,
    stone60mmProduct,
    stoneDustProduct,
    bambooPlankProduct,
    woodenPoleProduct,
    scaffoldingProduct,
    steelPropProduct,
    centeringSheetProduct,
    ordinaryPortlandCementProduct,
    opc53CementProduct,
    pozzolonaCementProduct,
    redClay1stQualityProduct,
    solidConcretBlockProduct,
    hollowBlockProduct,
    tmt8mmProduct,
    tmt10mmProduct,
    tmt12mmProduct,
    steelAngleProduct,
    copperWireProduct,
    electricalConduitProduct,
    switchBoardProduct,
    pvcPipe15mmProduct,
    pvcPipe20mmProduct,
    sanitaryFittingsProduct,
    interiorEmulsionPaintProduct,
    exteriorSheenPaintProduct,
    primePuttyProduct,
    ceramicTilesProduct,
    porcelainTilesProduct,
  ],
  services: [
    masonServiceProduct,
    carpenterServiceProduct,
    painterServiceProduct,
    electricianServiceProduct,
    plumberServiceProduct,
    welderServiceProduct,
    concreteWorkerProduct,
  ],
};

// ========== ITEM TO PRODUCTS MAPPING ==========

const itemToProductsMap: { [key: string]: Product[] } = {
  'materials-sand': [plasteringSandProduct, regularSandProduct, grayBeachSandProduct, riverSandProduct, mSandProduct],
  'materials-stone': [stone10mmProduct, stone20mmProduct, stone40mmProduct, stone60mmProduct, stoneDustProduct],
  'materials-centering': [bambooPlankProduct, woodenPoleProduct, scaffoldingProduct, steelPropProduct, centeringSheetProduct],
  'materials-cement': [ordinaryPortlandCementProduct, opc53CementProduct, pozzolonaCementProduct],
  'materials-bricks': [redClay1stQualityProduct, solidConcretBlockProduct, hollowBlockProduct],
  'materials-steel': [tmt8mmProduct, tmt10mmProduct, tmt12mmProduct, steelAngleProduct],
  'materials-electrical': [copperWireProduct, electricalConduitProduct, switchBoardProduct],
  'materials-plumbing': [pvcPipe15mmProduct, pvcPipe20mmProduct, sanitaryFittingsProduct],
  'materials-paint': [interiorEmulsionPaintProduct, exteriorSheenPaintProduct, primePuttyProduct],
  'materials-tiles': [ceramicTilesProduct, porcelainTilesProduct],
  'services-mason': [masonServiceProduct],
  'services-carpenter': [carpenterServiceProduct],
  'services-painter': [painterServiceProduct],
  'services-electrician': [electricianServiceProduct],
  'services-plumber': [plumberServiceProduct],
  'services-welder': [welderServiceProduct],
  'services-concrete': [concreteWorkerProduct],
};

// ========== EXPORT FUNCTIONS ==========

export function getProductsByCategory(categoryId: string): Product[] {
  return allProducts[categoryId] || [];
}

export function getProductsByItem(itemId: string): Product[] {
  return itemToProductsMap[itemId] || [];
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