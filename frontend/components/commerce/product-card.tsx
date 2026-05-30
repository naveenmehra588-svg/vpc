"use client";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { currency } from "@/lib/utils";
import { useCart } from "@/store/cart";
export function ProductCard({ product }: { product: { slug: string; name: string; category: string; price: number; compareAt: number; rating: number; badge: string; image: string; description: string } }) { const addItem = useCart((state) => state.addItem); return <Card className="group overflow-hidden p-3"><Link href={`/store/product/${product.slug}`} className="block overflow-hidden rounded-3xl"><Image src={product.image} alt={product.name} width={700} height={520} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" /></Link><div className="p-3"><div className="flex items-center justify-between"><span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">{product.badge}</span><span className="flex items-center gap-1 text-sm font-bold"><Star size={14} className="fill-amber-400 text-amber-400"/>{product.rating}</span></div><Link href={`/store/product/${product.slug}`}><h3 className="mt-4 text-lg font-black">{product.name}</h3></Link><p className="mt-1 text-sm text-slate-500">{product.category}</p><div className="mt-4 flex items-center justify-between"><p><b>{currency(product.price)}</b> <span className="text-sm text-slate-400 line-through">{currency(product.compareAt)}</span></p><Button size="sm" onClick={() => addItem({ slug: product.slug, name: product.name, price: product.price, image: product.image })}>Add</Button></div></div></Card>; }
