import type { Product } from "./types";

export const products: Product[] = [
  // ── Neck Pillows ─────────────────────────────────────────
  {
    slug: "memory-foam-neck-pillow",
    name: "Memory Foam Travel Neck Pillow",
    tagline: "360° support, zero pressure",
    description:
      "Our premium memory foam neck pillow contours precisely to your neck and shoulders, providing 360-degree support whether you're on a flight, at the office, or relaxing at home. The breathable, washable velvet cover keeps you cool throughout the day.",
    category: "neck-pillows",
    price: 12500,
    comparePrice: 16000,
    badge: "Bestseller",
    images: [
      { src: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=900&q=85", alt: "Memory foam neck pillow — front view" },
      { src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85", alt: "Memory foam neck pillow — in use" },
      { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=85", alt: "Memory foam neck pillow — detail" },
    ],
    variants: [{ label: "Colour", options: [{ id: "grey", label: "Charcoal Grey", stock: 15 }, { id: "navy", label: "Navy Blue", stock: 8 }, { id: "cream", label: "Cream", stock: 20 }] }],
    features: ["High-density memory foam core", "360° ergonomic support", "Removable washable velvet cover", "Compact fold-flat design", "Suitable for travel, office and home"],
    specs: [{ label: "Material", value: "Memory foam + velvet cover" }, { label: "Dimensions", value: "30 × 28 × 12 cm" }, { label: "Weight", value: "380g" }, { label: "Care", value: "Spot clean / cover machine washable" }],
    inStock: true,
    rating: 4.8,
    reviewCount: 124,
    related: ["ergonomic-lumbar-support", "cervical-roll-pillow", "luxury-throw-cushion"],
  },
  {
    slug: "cervical-roll-pillow",
    name: "Cervical Roll Neck Pillow",
    tagline: "Targeted cervical alignment",
    description:
      "Designed by ergonomic specialists, this cylindrical cervical roll provides targeted support for the natural curve of your cervical spine. Ideal for use under your neck during sleep, rest, or desk work.",
    category: "neck-pillows",
    price: 8900,
    badge: "New",
    images: [
      { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=85", alt: "Cervical roll pillow" },
      { src: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=900&q=85", alt: "Cervical roll pillow — in use" },
    ],
    variants: [{ label: "Size", options: [{ id: "s", label: "Small (8cm)", stock: 12 }, { id: "m", label: "Medium (10cm)", stock: 18 }] }],
    features: ["Cervical spine alignment", "Firm yet comfortable fill", "Removable cotton cover", "Multipurpose — sleep, rest, yoga"],
    inStock: true,
    rating: 4.6,
    reviewCount: 67,
    related: ["memory-foam-neck-pillow", "ergonomic-lumbar-support"],
  },

  // ── Carpets & Rugs ────────────────────────────────────────
  {
    slug: "moroccan-berber-rug",
    name: "Moroccan Berber Area Rug",
    tagline: "Artisan-crafted, timeless character",
    description:
      "Each Moroccan Berber rug is individually crafted with traditional geometric patterns in a neutral palette that complements any interior. Thick, plush pile adds warmth and texture to living rooms, bedrooms and dining spaces.",
    category: "carpets-rugs",
    price: 89000,
    comparePrice: 115000,
    badge: "Bestseller",
    images: [
      { src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=900&q=85", alt: "Moroccan berber rug — full view" },
      { src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85", alt: "Moroccan berber rug — close up" },
      { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=85", alt: "Moroccan berber rug — room setting" },
    ],
    variants: [{ label: "Size", options: [{ id: "s", label: "120 × 170 cm", stock: 5 }, { id: "m", label: "160 × 230 cm", stock: 3 }, { id: "l", label: "200 × 300 cm", stock: 2 }] }],
    features: ["Hand-knotted wool construction", "Traditional geometric Berber pattern", "Thick 20mm pile height", "Non-slip backing", "Fade-resistant dyes"],
    specs: [{ label: "Material", value: "100% Wool" }, { label: "Pile Height", value: "20mm" }, { label: "Origin", value: "Moroccan artisan" }, { label: "Care", value: "Professional clean recommended" }],
    inStock: true,
    rating: 4.9,
    reviewCount: 89,
    related: ["geometric-flatweave-rug", "luxury-shaggy-rug"],
  },
  {
    slug: "geometric-flatweave-rug",
    name: "Geometric Flatweave Rug",
    tagline: "Modern geometry meets artisan craft",
    description:
      "A contemporary flatweave rug featuring bold geometric patterns in a muted, versatile colour palette. The low-profile weave is easy to clean and suits high-traffic areas, hallways and open-plan living spaces.",
    category: "carpets-rugs",
    price: 54000,
    images: [
      { src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85", alt: "Geometric flatweave rug" },
      { src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=900&q=85", alt: "Geometric flatweave rug — detail" },
    ],
    variants: [{ label: "Size", options: [{ id: "s", label: "120 × 180 cm", stock: 8 }, { id: "l", label: "160 × 240 cm", stock: 4 }] }],
    features: ["Durable flatweave construction", "Bold geometric pattern", "Low-profile — easy to clean", "Suitable for high-traffic areas", "Non-slip latex backing"],
    inStock: true,
    rating: 4.7,
    reviewCount: 43,
    related: ["moroccan-berber-rug", "luxury-shaggy-rug"],
  },
  {
    slug: "luxury-shaggy-rug",
    name: "Luxury Deep-Pile Shaggy Rug",
    tagline: "Sink-in softness underfoot",
    description:
      "Ultra-soft, deep-pile shaggy rug that transforms any room into a cosy retreat. The premium microfibre construction is incredibly soft underfoot and maintains its lush appearance wash after wash.",
    category: "carpets-rugs",
    price: 67500,
    badge: "New",
    images: [
      { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=85", alt: "Luxury shaggy rug" },
      { src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=900&q=85", alt: "Luxury shaggy rug — close-up" },
    ],
    variants: [
      { label: "Colour", options: [{ id: "ivory", label: "Ivory", stock: 6 }, { id: "taupe", label: "Taupe", stock: 4 }, { id: "blush", label: "Blush Pink", stock: 3 }] },
      { label: "Size", options: [{ id: "s", label: "120 × 170 cm", stock: 7 }, { id: "l", label: "160 × 230 cm", stock: 3 }] },
    ],
    features: ["Ultra-soft premium microfibre", "50mm deep pile", "Machine washable (small sizes)", "Anti-slip backing", "Fade and stain resistant"],
    inStock: true,
    rating: 4.8,
    reviewCount: 56,
    related: ["moroccan-berber-rug", "geometric-flatweave-rug"],
  },

  // ── Home Comfort ──────────────────────────────────────────
  {
    slug: "luxury-throw-cushion",
    name: "Velvet Luxury Throw Cushion",
    tagline: "Sumptuous texture, tailored finish",
    description:
      "Elevate any sofa, chair or bed with our signature velvet throw cushions. The rich fabric drapes beautifully and comes filled with a premium hollow-fibre insert for a plump, structured look that holds its shape.",
    category: "home-comfort",
    price: 7800,
    badge: "Bestseller",
    images: [
      { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=85", alt: "Velvet throw cushion" },
      { src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85", alt: "Velvet throw cushion — lifestyle" },
    ],
    variants: [{ label: "Colour", options: [{ id: "emerald", label: "Emerald Green", stock: 20 }, { id: "navy", label: "Navy", stock: 15 }, { id: "mustard", label: "Mustard", stock: 10 }, { id: "blush", label: "Blush", stock: 12 }] }],
    features: ["Premium velvet outer fabric", "Hollow-fibre filled insert included", "Hidden zip closure", "50 × 50 cm", "Spot clean recommended"],
    inStock: true,
    rating: 4.7,
    reviewCount: 203,
    related: ["knitted-throw-blanket", "bolster-pillow"],
  },
  {
    slug: "knitted-throw-blanket",
    name: "Chunky Knit Throw Blanket",
    tagline: "Warmth you can feel and see",
    description:
      "A generously sized chunky knit throw in a classic basket-weave pattern. Made from soft premium acrylic yarn that is warm, lightweight, and machine washable. The perfect finishing layer for a sofa or bed.",
    category: "home-comfort",
    price: 18500,
    images: [
      { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=85", alt: "Chunky knit throw" },
      { src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85", alt: "Chunky knit throw — draped" },
    ],
    variants: [{ label: "Colour", options: [{ id: "oatmeal", label: "Oatmeal", stock: 14 }, { id: "grey", label: "Storm Grey", stock: 9 }, { id: "rust", label: "Rust", stock: 7 }] }],
    features: ["Chunky basket-weave knit", "130 × 170 cm generous size", "Machine washable", "Soft premium acrylic yarn", "Tassel trim detail"],
    inStock: true,
    rating: 4.9,
    reviewCount: 178,
    related: ["luxury-throw-cushion", "bolster-pillow"],
  },
  {
    slug: "bolster-pillow",
    name: "Linen Bolster Pillow",
    tagline: "Refined support, elegant form",
    description:
      "A classic cylindrical bolster pillow upholstered in natural-washed linen. Provides lumbar or neck support on a bed or sofa and doubles as a stylish decorative accent.",
    category: "home-comfort",
    price: 11200,
    images: [
      { src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85", alt: "Linen bolster pillow" },
      { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=85", alt: "Linen bolster pillow — room view" },
    ],
    variants: [{ label: "Colour", options: [{ id: "natural", label: "Natural Linen", stock: 10 }, { id: "sand", label: "Sand", stock: 8 }] }],
    features: ["Washed 100% linen cover", "Firm hollow-fibre insert", "Button-end closure", "60 × 20 cm", "Machine washable cover"],
    inStock: true,
    rating: 4.6,
    reviewCount: 92,
    related: ["luxury-throw-cushion", "knitted-throw-blanket"],
  },

  // ── Adjusters & Supports ──────────────────────────────────
  {
    slug: "ergonomic-lumbar-support",
    name: "Ergonomic Lumbar Support Cushion",
    tagline: "Engineered for the working day",
    description:
      "Our high-density foam lumbar support cushion attaches securely to any chair and maintains the natural curve of your lower spine. Designed for prolonged desk work, driving and travel.",
    category: "adjusters-supports",
    price: 14500,
    comparePrice: 19000,
    badge: "Sale",
    images: [
      { src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=900&q=85", alt: "Ergonomic lumbar support" },
      { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=85", alt: "Ergonomic lumbar support — in chair" },
    ],
    features: ["Orthopedic-grade foam", "Adjustable elastic strap — fits any chair", "Breathable mesh cover", "Maintains natural lumbar curve", "Suitable for office, car and travel"],
    specs: [{ label: "Material", value: "High-density foam + mesh cover" }, { label: "Dimensions", value: "38 × 30 × 10 cm" }, { label: "Strap width", value: "Adjustable 30–55 cm" }],
    inStock: true,
    rating: 4.7,
    reviewCount: 145,
    related: ["memory-foam-neck-pillow", "posture-corrector-strap", "cervical-roll-pillow"],
  },
  {
    slug: "posture-corrector-strap",
    name: "Adjustable Posture Corrector",
    tagline: "Align. Strengthen. Stand tall.",
    description:
      "A fully adjustable, discreet posture corrector designed to gently retract the shoulders and align the spine. Wear under or over clothing for 30–60 minutes a day to build postural muscle memory.",
    category: "adjusters-supports",
    price: 9800,
    badge: "New",
    images: [
      { src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=900&q=85", alt: "Posture corrector strap" },
    ],
    variants: [{ label: "Size", options: [{ id: "s-m", label: "S/M (60–90cm chest)", stock: 20 }, { id: "l-xl", label: "L/XL (90–120cm chest)", stock: 15 }] }],
    features: ["Breathable neoprene + mesh construction", "Fully adjustable shoulder and waist straps", "Discreet under clothing", "Suitable for men and women", "30-day posture programme guide included"],
    inStock: true,
    rating: 4.5,
    reviewCount: 88,
    related: ["ergonomic-lumbar-support", "memory-foam-neck-pillow"],
  },

  // ── Storage & Organisation ────────────────────────────────
  {
    slug: "bamboo-storage-organiser",
    name: "Bamboo Drawer Organiser Set",
    tagline: "Natural organisation, lasting quality",
    description:
      "A set of six sustainable bamboo drawer dividers and trays designed to bring order to any drawer, wardrobe or desk surface. The natural finish complements any interior and the interlocking design is fully customisable.",
    category: "storage-organisation",
    price: 16800,
    images: [
      { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85", alt: "Bamboo storage organiser set" },
      { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=85", alt: "Bamboo organiser — in drawer" },
    ],
    features: ["Set of 6 bamboo trays and dividers", "Fully customisable interlocking layout", "Sustainable bamboo construction", "Smooth sanded finish", "Suitable for drawers, desks, shelves"],
    inStock: true,
    rating: 4.8,
    reviewCount: 67,
    related: ["linen-storage-basket", "velvet-wardrobe-organiser"],
  },
  {
    slug: "linen-storage-basket",
    name: "Handwoven Linen Storage Basket",
    tagline: "Beautiful utility",
    description:
      "A handwoven natural linen storage basket with structured sides and reinforced handles. Elegant enough to display on a shelf, durable enough to hold blankets, toys, magazines and more.",
    category: "storage-organisation",
    price: 13200,
    images: [
      { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85", alt: "Linen storage basket" },
    ],
    variants: [{ label: "Size", options: [{ id: "s", label: "Small (20L)", stock: 10 }, { id: "m", label: "Medium (35L)", stock: 7 }, { id: "l", label: "Large (50L)", stock: 4 }] }],
    features: ["Natural handwoven linen", "Reinforced rope handles", "Structured rigid base", "Collapsible for storage", "Multipurpose — laundry, toys, blankets"],
    inStock: true,
    rating: 4.6,
    reviewCount: 54,
    related: ["bamboo-storage-organiser", "velvet-wardrobe-organiser"],
  },

  // ── Wellness ──────────────────────────────────────────────
  {
    slug: "acupressure-massage-mat",
    name: "Acupressure Massage Mat & Pillow Set",
    tagline: "Thousands of pressure points. One mat.",
    description:
      "Our premium acupressure mat features 6,210 precisely positioned acupressure points across a dense foam base. Use for 15–20 minutes daily to relieve muscle tension, improve circulation and promote relaxation.",
    category: "wellness",
    price: 22000,
    comparePrice: 28000,
    badge: "Bestseller",
    images: [
      { src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&q=85", alt: "Acupressure massage mat" },
      { src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=900&q=85", alt: "Acupressure mat — in use" },
    ],
    variants: [{ label: "Colour", options: [{ id: "purple", label: "Amethyst Purple", stock: 12 }, { id: "teal", label: "Teal", stock: 9 }] }],
    features: ["6,210 acupressure points", "Matching neck pillow included", "Eco-friendly linen cover", "Dense foam base", "Carry bag included"],
    inStock: true,
    rating: 4.8,
    reviewCount: 211,
    related: ["foam-roller-set", "ergonomic-lumbar-support"],
  },
  {
    slug: "foam-roller-set",
    name: "Premium Foam Roller Set",
    tagline: "Recover faster. Move better.",
    description:
      "A three-piece foam roller set including a standard 45cm roller, a targeted trigger-point roller, and a compact travel roller. Suitable for myofascial release, post-workout recovery and flexibility training.",
    category: "wellness",
    price: 17500,
    images: [
      { src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&q=85", alt: "Foam roller set" },
    ],
    features: ["Set of 3 rollers (45cm, 30cm, 15cm)", "High-density EVA foam", "Grid-texture surface for trigger-point work", "Hollow core — lightweight", "Includes exercise guide"],
    inStock: true,
    rating: 4.6,
    reviewCount: 98,
    related: ["acupressure-massage-mat", "ergonomic-lumbar-support"],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string) {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.badge === "Bestseller").slice(0, 4);
}

export function getRelatedProducts(slugs: string[]) {
  return products.filter((p) => slugs.includes(p.slug)).slice(0, 4);
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 0 }).format(amount);
}
