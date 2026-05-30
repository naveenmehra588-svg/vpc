"use client";
import Link from "next/link";
import { HeartPulse, Moon, ShoppingCart, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
export function Navbar() {
  const { theme, setTheme } = useTheme();
  const count = useCart((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  return <header className="sticky top-0 z-50 border-b border-white/20 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
      <Link href="/" className="flex items-center gap-2 text-xl font-black"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-emerald-400 text-white shadow-glow"><HeartPulse /></span>VetPetCare</Link>
      <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 dark:text-slate-300 md:flex"><Link href="/consultation">Consult</Link><Link href="/store">Store</Link><Link href="/dashboard">Pet Health</Link><Link href="/vet">Vet Dashboard</Link><Link href="/admin">Admin</Link></nav>
      <div className="flex items-center gap-2"><button aria-label="Toggle theme" className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button><Link className="relative rounded-full p-2 hover:bg-slate-100 dark:hover:bg-white/10" href="/store#cart"><ShoppingCart size={20}/>{count > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-coral text-xs text-white">{count}</span>}</Link><Link href="/consultation"><Button size="sm">Consult now</Button></Link></div>
    </div>
  </header>;
}
