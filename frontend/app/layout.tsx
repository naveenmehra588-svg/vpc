import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { createMetadata, organizationSchema } from "@/lib/seo";
export const metadata: Metadata = createMetadata("VetPetCare | Online Vet Consultation, Pharmacy & Pet Store", "Book instant veterinary audio/video/chat consultations, manage pet health records, and shop trusted pet pharmacy and ecommerce subscriptions.");
export const viewport: Viewport = { themeColor: "#06b6d4", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" suppressHydrationWarning><body><ThemeProvider><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} /><Navbar />{children}<Footer /><a href="/consultation" className="fixed bottom-5 right-5 z-50 rounded-full bg-coral px-5 py-3 font-bold text-white shadow-2xl">Emergency consult</a></ThemeProvider></body></html>; }
