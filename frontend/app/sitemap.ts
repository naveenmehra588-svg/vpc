import { articles, products } from "@/lib/data";
import { siteUrl } from "@/lib/seo";
export default function sitemap() { const staticRoutes = ["", "/consultation", "/store", "/dashboard", "/vet", "/admin"].map((route) => ({ url: `${siteUrl}${route}`, lastModified: new Date() })); return [...staticRoutes, ...products.map((product) => ({ url: `${siteUrl}/store/product/${product.slug}`, lastModified: new Date() })), ...articles.map((article) => ({ url: `${siteUrl}/blog/${article.slug}`, lastModified: new Date() }))]; }
