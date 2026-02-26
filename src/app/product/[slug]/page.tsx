import { notFound } from "next/navigation";
import { Metadata } from "next";
import { PRODUCTS, getProductBySlug } from "@/lib/data";
import PDPClient from "@/app/product/[slug]/PDPClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found | JARCY" };
  return {
    title: product.seo_title,
    description: `${product.short_description} The formula absorbs instantly, leaving lips soft, luminous, and glass-like—all day. ${product.seo_description}`,
    openGraph: {
      title: product.seo_title,
      description: `${product.short_description} The formula absorbs instantly, leaving lips soft, luminous, and glass-like—all day. ${product.seo_description}`,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = PRODUCTS.filter(
    (p) => p.slug !== product.slug
  ).slice(0, 3);

  // JSON-LD Product Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((img) => img.src),
    brand: { "@type": "Brand", name: "JARCY" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: product.currency,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PDPClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}
