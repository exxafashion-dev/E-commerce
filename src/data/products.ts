// Catálogo inicial — fuente: Instrucciones/Inventario/Plantilla_Catalogo_Productos.xlsx
// Más adelante estos datos viven en Supabase (tablas products / product_variants / product_media).
// Solo COP. Stock: se asume POR TALLA (ver "Preguntas abiertas" en Continuar aqui.md).

export type Product = {
  id: string
  sku: string
  slug: string
  name: string
  category: string // slug de categoría
  short: string
  details: string[]
  sizes: string[]
  color: string
  price: number // COP
  stock: number
  weightKg: number
  images: string[] // fotos reales de la prenda
  art: string // arte de marca (se usa mientras no hay foto real)
  hasPhoto: boolean
  isNew?: boolean
  collection: string
}

export const CATEGORIES = [
  { slug: 'todo', name: 'Todo' },
  { slug: 'hoodies', name: 'Hoodies' },
  { slug: 'busos', name: 'Busos' },
  { slug: 'camisetas', name: 'Camisetas' },
  { slug: 'faldas', name: 'Faldas' },
  { slug: 'pantalones', name: 'Pantalones' },
  { slug: 'bolsos', name: 'Bolsos' },
]

const img = (f: string) => `/img/${f}`

export const PRODUCTS: Product[] = [
  {
    id: 'p1', sku: 'HOODIE CARIÑO-001', slug: 'hoodie-carino-negro', name: 'HOODIE CARIÑO NEGRO',
    category: 'hoodies', short: 'Hoodie inspirado en cómo se siente un abrazo.',
    details: ['100% algodón de gramaje alto', 'Accesorios en acero inoxidable', 'Cortes en espalda y cordones blancos de algodón en las mangas', 'Color negro · talla única oversized (buen fit para todas las tallas)'],
    sizes: ['Única'], color: 'Negro', price: 299000, stock: 10, weightKg: 1,
    images: [img('hoodie-front.webp'), img('hoodie-back.webp')], art: img('art-osito.webp'), hasPhoto: true, isNew: true, collection: 'Nadie sale ileso del cariño',
  },
  {
    id: 'p2', sku: 'FALDA CALAMBUR-002', slug: 'falda-calambur-con-tirantes', name: 'FALDA CALAMBUR CON TIRANTES',
    category: 'faldas', short: 'Falda plizada asimétrica con tirantes.',
    details: ['Tela escocesa de la mejor calidad, cuerina anti rayones', 'Accesorios en acero inoxidable', 'Talla regulable con botones a presión: S, M y L'],
    sizes: ['Única'], color: 'Cuadros colores tierra', price: 299000, stock: 10, weightKg: 0.6,
    images: [img('falda-front.webp')], art: img('art-tijera.webp'), hasPhoto: true, isNew: true, collection: 'Vértigo',
  },
  {
    id: 'p3', sku: 'T-SHIRT NOMEOLVIDES-003', slug: 't-shirt-nomeolvides-negra', name: 'T-SHIRT NOMEOLVIDES NEGRA',
    category: 'camisetas', short: 'T-shirt ilustrada con una mano en la espalda dejando caer un plato de porcelana en la parte frontal.',
    details: ['Algodón y elastano, gramaje medio', 'Regular fit', 'Cuello con cordones en algodón', 'Accesorios plateados en acero inoxidable', 'Estampado en serigrafía de alta calidad'],
    sizes: ['S', 'M', 'L'], color: 'Negro', price: 120000, stock: 10, weightKg: 0.4,
    images: [], art: img('art-anomia.webp'), hasPhoto: false, collection: 'Anomia',
  },
  {
    id: 'p4', sku: 'T-SHIRT NOMEOLVIDES BLANCA-004', slug: 't-shirt-nomeolvides-blanca', name: 'T-SHIRT NOMEOLVIDES BLANCA',
    category: 'camisetas', short: 'T-shirt ilustrada con una mano en la espalda dejando caer un plato de porcelana en la parte frontal.',
    details: ['Algodón y elastano, gramaje medio', 'Regular fit', 'Cuello con cordones en algodón', 'Accesorios plateados en acero inoxidable', 'Estampado en serigrafía de máxima calidad'],
    sizes: ['S', 'M', 'L'], color: 'Blanco', price: 120000, stock: 5, weightKg: 0.4,
    images: [], art: img('art-anomia.webp'), hasPhoto: false, collection: 'Anomia',
  },
  {
    id: 'p5', sku: 'T-SHIRT NOMEOLVIDES GRIS-005', slug: 't-shirt-nomeolvides-gris', name: 'T-SHIRT NOMEOLVIDES GRIS',
    category: 'camisetas', short: 'T-shirt ilustrada con una mano en la espalda dejando caer un plato de porcelana en la parte frontal.',
    details: ['Algodón y elastano, gramaje medio', 'Regular fit', 'Cuello con cordones en algodón', 'Accesorios plateados en acero inoxidable', 'Estampado en serigrafía de máxima calidad'],
    sizes: ['S', 'M', 'L'], color: 'Gris', price: 120000, stock: 4, weightKg: 0.4,
    images: [], art: img('art-anomia.webp'), hasPhoto: false, collection: 'Anomia',
  },
  {
    id: 'p6', sku: 'PANTALÓN VÉRTIGO-006', slug: 'pantalon-vertigo-cuadros', name: 'PANTALÓN VÉRTIGO CUADROS',
    category: 'pantalones', short: 'Pantalón ancho en tartán con pliegues delanteros.',
    details: ['Plizados delanteros', 'Bolsillos invisibles laterales', 'Tela tartán de gramaje medio', 'Accesorios en acero inoxidable', 'Elástico ajustable en la parte posterior'],
    sizes: ['Única'], color: 'Cuadros colores tierra', price: 250000, stock: 20, weightKg: 0.6,
    images: [], art: img('art-vertigo.webp'), hasPhoto: false, collection: 'Vértigo',
  },
  {
    id: 'p7', sku: 'PANTALÓN RECUERDO-007', slug: 'pantalon-recuerdo-negro', name: 'PANTALÓN RECUERDO NEGRO',
    category: 'pantalones', short: 'Pantalón ancho en tartán con pliegues delanteros.',
    details: ['Plizados delanteros', 'Bolsillos invisibles laterales', 'Tela noches de Viena de gramaje medio', 'Accesorios en acero inoxidable', 'Elástico ajustable en la parte posterior'],
    sizes: ['Única'], color: 'Negro', price: 250000, stock: 7, weightKg: 0.6,
    images: [], art: img('art-vertigo.webp'), hasPhoto: false, collection: 'Vértigo',
  },
  {
    id: 'p8', sku: 'BUSO MON CHÉRIE-008', slug: 'buso-mon-cherie-rayas', name: 'BUSO MON CHÉRIE RAYAS',
    category: 'busos', short: 'Camibuso con desgastes e ilustración "enamorado" en serigrafía.',
    details: ['Camibuso de rayas asimétrico', 'Tela elástica', 'Desgastado tejido con rotos', 'Estampado en serigrafía'],
    sizes: ['S', 'M', 'L'], color: 'Rayas verde y azul oscuro', price: 170000, stock: 12, weightKg: 0.4,
    images: [], art: img('art-enamorado.webp'), hasPhoto: false, collection: 'Delito enamorado',
  },
  {
    id: 'p9', sku: 'TOTEBAG SECRETO-009', slug: 'totebag-secreto-cuero', name: 'TOTEBAG SECRETO CUERO',
    category: 'bolsos', short: 'Totebag en cuero con logo, cierre y bolsillo interno.',
    details: ['Cuero negro', 'Forro en algodón vinotinto', 'Bolsillo interno y cierre metálico', 'Estampado en serigrafía de alta calidad', 'Llavero en crochet'],
    sizes: ['Única'], color: 'Negro y forro vinotinto', price: 189000, stock: 5, weightKg: 0.7,
    images: [], art: img('marquilla.webp'), hasPhoto: false, collection: 'Anomia',
  },
]

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug)
