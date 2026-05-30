import * as React from "react";
import { cn } from "@/lib/utils";
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger"; size?: "sm" | "md" | "lg" };
const variants = { primary: "bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950", secondary: "bg-white text-slate-950 hover:bg-slate-100 dark:bg-slate-900 dark:text-white", ghost: "hover:bg-slate-100 dark:hover:bg-white/10", danger: "bg-coral text-white hover:brightness-95" };
const sizes = { sm: "h-9 px-3 text-sm", md: "h-11 px-5", lg: "h-13 px-7 text-lg" };
export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) { return <button className={cn("focus-ring inline-flex items-center justify-center rounded-full font-semibold transition", variants[variant], sizes[size], className)} {...props} />; }
