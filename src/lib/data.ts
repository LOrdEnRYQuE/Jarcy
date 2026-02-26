export type ShadeFamily = "clear" | "peach" | "rose" | "mocha";
export type Finish = "glass" | "sheer" | "buildable";
export type Undertone = "neutral" | "warm" | "cool";

export interface ProductImage {
  src: string;
  alt: string;
  type: "hero" | "lips" | "swirl" | "still" | "lifestyle";
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shade_family: ShadeFamily;
  price: number;
  currency: string;
  short_description: string;
  description: string;
  benefits: string[];
  ingredients: string;
  finish: Finish;
  undertone: Undertone;
  // Primary visuals (backwards compat)
  image: string;
  swirl: string;
  color: string;
  background: string;
  // Extended image set
  images: ProductImage[];
  // SEO
  seo_title: string;
  seo_description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "shade-clear",
    slug: "glass",
    name: "01 Glass",
    shade_family: "clear",
    price: 28,
    currency: "GBP",
    short_description: "The original crystal-clear, reflective glass finish.",
    description:
      "Pure, luminous, and weightless. The Glass formula amplifies your natural lip colour with a mirror-like shine that never feels heavy. A capsule staple.",
    benefits: [
      "Ultra-reflective glass finish",
      "Deep botanical hydration",
      "Featherlight, non-sticky wear",
    ],
    ingredients:
      "Ricinus Communis Seed Oil, Helianthus Annuus Seed Oil, Tocopheryl Acetate (Vitamin E), Rosa Damascena Flower Oil, Caprylic/Capric Triglyceride.",
    finish: "glass",
    undertone: "neutral",
    image: "/assets/brand/jarcy_product_render.png",
    swirl: "/assets/brand/jarcy_macro_swirl.png",
    color: "#F0EDED",
    background: "#FAFAF9",
    images: [
      { src: "/assets/brand/jarcy_product_render.png", alt: "01 Glass lip oil bottle", type: "hero" },
      { src: "/assets/brand/jarcy_glossy_peach-tinted-lips.png", alt: "Glass finish on lips", type: "lips" },
      { src: "/assets/brand/jarcy_macro_swirl.png", alt: "Glass oil texture swirl", type: "swirl" },
      { src: "/assets/brand/jarcy-image1.png", alt: "Glass lifestyle still life", type: "still" },
    ],
    seo_title: "01 Glass Lip Oil — Crystal-Clear Shine | JARCY",
    seo_description:
      "The original Jarcy Glass Lip Oil. Crystal-clear, mirror-like shine with deep botanical hydration. £28.",
  },
  {
    id: "shade-rose",
    slug: "petal",
    name: "02 Petal",
    shade_family: "rose",
    price: 28,
    currency: "GBP",
    short_description: "A delicate sheer wash of romantic rose pink.",
    description:
      "Soft. Ethereal. Effortless. Petal lays a translucent veil of romantic pink over your natural lip tone, catching every ray of light with a glass-like glow.",
    benefits: [
      "Sheer rose tint that flatters all skin tones",
      "Builds from whisper to statement",
      "Rose damascena oil for softness",
    ],
    ingredients:
      "Ricinus Communis Seed Oil, CI 15850 (Red 7), Rosa Damascena Flower Oil, Helianthus Annuus Seed Oil, Tocopheryl Acetate.",
    finish: "sheer",
    undertone: "cool",
    image: "/assets/brand/jarcy_shade_rose_render.png",
    swirl: "/assets/brand/jarcy_shade_rose_swirl.png",
    color: "#E5989B",
    background: "#FAFAF9",
    images: [
      { src: "/assets/brand/jarcy_shade_rose_render.png", alt: "02 Petal rose lip oil bottle", type: "hero" },
      { src: "/assets/brand/jarcy_glossy_peach-tinted-lips.png", alt: "Petal shade on lips", type: "lips" },
      { src: "/assets/brand/jarcy_shade_rose_swirl.png", alt: "Petal rose oil texture swirl", type: "swirl" },
      { src: "/assets/brand/jarcy-image1.png", alt: "Petal lifestyle editorial", type: "lifestyle" },
    ],
    seo_title: "02 Petal Lip Oil — Sheer Rose Pink | JARCY",
    seo_description:
      "Jarcy Petal Lip Oil. A sheer, romantic rose tint with glass-like shine. Buildable colour payoff. £28.",
  },
  {
    id: "shade-peach",
    slug: "nectar",
    name: "03 Nectar",
    shade_family: "peach",
    price: 28,
    currency: "GBP",
    short_description: "A sun-kissed peach coral for a healthy, vibrant glow.",
    description:
      "Ripe. Radiant. Alive. Nectar fuses a warm peach glow with the architectural shine Jarcy is known for. The perfect hint of colour for effortless summer-year-round skin.",
    benefits: [
      "Warm peach-coral tint, universally flattering",
      "Glass-like radiance without glitter",
      "Nourishes with peach kernel & baobab oil",
    ],
    ingredients:
      "Ricinus Communis Seed Oil, Prunus Persica Kernel Oil, Adansonia Digitata Oil, CI 15985 (Yellow 6), CI 15850 (Red 7), Tocopheryl Acetate.",
    finish: "glass",
    undertone: "warm",
    image: "/assets/brand/jarcy_product_render.png",
    swirl: "/assets/brand/jarcy_macro_swirl.png",
    color: "#FFB4A2",
    background: "#FFF5F0",
    images: [
      { src: "/assets/brand/jarcy_product_render.png", alt: "03 Nectar peach lip oil bottle", type: "hero" },
      { src: "/assets/brand/jarcy_glossy_peach-tinted-lips.png", alt: "Nectar shade on lips", type: "lips" },
      { src: "/assets/brand/jarcy_macro_swirl.png", alt: "Nectar peach oil texture swirl", type: "swirl" },
      { src: "/assets/brand/jarcy_image2.png", alt: "Nectar lifestyle editorial", type: "lifestyle" },
    ],
    seo_title: "03 Nectar Lip Oil — Peach Coral Glow | JARCY",
    seo_description:
      "Jarcy Nectar Lip Oil. A warm peach coral tint with glass-like shine. Perfect for a healthy, sun-kissed look. £28.",
  },
  {
    id: "shade-espresso",
    slug: "mocha",
    name: "04 Mocha",
    shade_family: "mocha",
    price: 28,
    currency: "GBP",
    short_description: "A deep, translucent brown for sophisticated, bold depth.",
    description:
      "The statement shade. Mocha layers deep, translucent brown into a glossy architectural finish that commands a room. For when effortless needs a sharp edge.",
    benefits: [
      "Rich mocha tint with depth and dimension",
      "Stays glossy for 6+ hours",
      "Infused with marula oil for intensive repair",
    ],
    ingredients:
      "Ricinus Communis Seed Oil, Sclerocarya Birrea Seed Oil (Marula), CI 77499 (Iron Oxides), CI 75470 (Carmine), Tocopheryl Acetate.",
    finish: "buildable",
    undertone: "warm",
    image: "/assets/brand/jarcy_shade_espresso_render.png",
    swirl: "/assets/brand/jarcy_shade_espresso_swirl.png",
    color: "#463830",
    background: "#1C1917",
    images: [
      { src: "/assets/brand/jarcy_shade_espresso_render.png", alt: "04 Mocha espresso lip oil bottle", type: "hero" },
      { src: "/assets/brand/jarcy-image3-mocha.png", alt: "Mocha shade on lips", type: "lips" },
      { src: "/assets/brand/jarcy_shade_espresso_swirl.png", alt: "Mocha espresso oil texture swirl", type: "swirl" },
      { src: "/assets/brand/jarcy-image4-mocha.png", alt: "Mocha editorial lifestyle", type: "lifestyle" },
    ],
    seo_title: "04 Mocha Lip Oil — Deep Brown Glass Finish | JARCY",
    seo_description:
      "Jarcy Mocha Lip Oil. A deep, translucent brown for sophisticated depth and a glass-like shine. £28.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByFamily(family: ShadeFamily): Product[] {
  return PRODUCTS.filter((p) => p.shade_family === family);
}
