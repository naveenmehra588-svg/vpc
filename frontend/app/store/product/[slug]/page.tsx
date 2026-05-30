import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { products } from "@/lib/data";
import { currency } from "@/lib/utils";
import { productSchema } from "@/lib/seo";
export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const product = products.find((item) => item.slug === slug); if (!product) notFound(); return <main className="mx-auto max-w-7xl px-4 py-12"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema(product)) }} /><div className="grid gap-10 lg:grid-cols-2"><Image src={product.image} alt={product.name} width={900} height={700} className="rounded-4xl object-cover"/><div><span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700">{product.category}</span><h1 className="mt-5 text-5xl font-black">{product.name}</h1><p className="mt-4 text-lg text-slate-500">{product.description}</p><p className="mt-6 text-3xl font-black">{currency(product.price)}</p><div className="mt-6 flex gap-3"><Button size="lg">Add to cart</Button><Button size="lg" variant="secondary">Subscribe & save</Button></div><Card className="mt-8"><h2 className="font-black">Prescription and safety</h2><p className="mt-2 text-slate-500">RX products require an uploaded prescription or a digital prescription from a VetPetCare consultation.</p></Card></div></div></main>; }
