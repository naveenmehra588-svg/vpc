import "./styles.css";
export const metadata = { title: "VetPetCare Admin", description: "Operations CMS for VetPetCare" };
export default function AdminLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
