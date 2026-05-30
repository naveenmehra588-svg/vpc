import { siteUrl } from "@/lib/seo";
export default function robots() { return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/private"] }], sitemap: `${siteUrl}/sitemap.xml` }; }
