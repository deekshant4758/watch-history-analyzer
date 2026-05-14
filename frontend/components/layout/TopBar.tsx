"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { label: "OVERVIEW", href: "/" },
  { label: "UPLOAD",   href: "/upload" },
];

export default function TopBar() {
  const path = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <nav className="flex justify-between items-center px-5 md:px-[64px] py-4 max-w-[1440px] mx-auto">
        <Link href="/" className="font-headline text-[48px] leading-none text-primary tracking-tighter hover:opacity-80 transition-opacity">
          TRAKT ANALYZER
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`font-label text-[12px] tracking-[0.1em] font-bold transition-all ${
                path === n.href
                  ? "text-primary border-b-2 border-primary pb-0.5"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors select-none">
            filter_alt
          </span>
          <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors select-none">
            account_circle
          </span>
        </div>
      </nav>
    </header>
  );
}
