import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <main className="flex-1 flex items-center justify-center px-5">
        <div className="text-center">
          <div className="w-24 h-24 neon-gradient rounded-full flex items-center justify-center mx-auto mb-8 glow-primary">
            <span className="material-symbols-outlined text-[48px] text-white">search_off</span>
          </div>
          <h1 className="font-headline text-[64px] leading-none text-on-surface mb-4">404</h1>
          <p className="font-body text-[18px] text-on-surface-variant mb-8 max-w-md mx-auto">
            This card doesn't exist or has expired. Cards are available for 1 year after creation.
          </p>
          <Link
            href="/"
            className="neon-gradient px-10 py-4 rounded-full font-label text-[12px] tracking-[0.1em] font-bold text-white glow-primary hover:scale-105 active:scale-95 transition-all inline-block"
          >
            GO HOME
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
