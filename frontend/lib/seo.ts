import type { Metadata } from "next";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vetpetcare.vercel.app";
export function createMetadata(title: string, description: string, path = "/"): Metadata {
  return { title, description, metadataBase: new URL(siteUrl), alternates: { canonical: path }, openGraph: { title, description, url: path, siteName: "VetPetCare", type: "website", images: ["/og.svg"] }, twitter: { card: "summary_large_image", title, description, images: ["/og.svg"] } };
}
export const organizationSchema = { "@context": "https://schema.org", "@type": "VeterinaryCare", name: "VetPetCare", url: siteUrl, sameAs: ["https://instagram.com/vetpetcare"], areaServed: "India", medicalSpecialty: "VeterinaryMedicine" };
export const faqSchema = (items: { question: string; answer: string }[]) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) });
export const productSchema = (product: { name: string; description: string; price: number; slug: string }) => ({ "@context": "https://schema.org", "@type": "Product", name: product.name, description: product.description, offers: { "@type": "Offer", priceCurrency: "INR", price: product.price, availability: "https://schema.org/InStock", url: `${siteUrl}/store/product/${product.slug}` } });
