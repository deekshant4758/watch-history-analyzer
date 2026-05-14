export default function Footer() {
  return (
    <footer className="w-full py-12 bg-surface-container-lowest border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-center px-5 md:px-[64px] max-w-[1440px] mx-auto gap-8">
        <div className="font-headline text-[48px] leading-none text-primary opacity-80 tracking-tighter">
          TRAKT ANALYZER
        </div>
        <div className="flex gap-8">
          {["Privacy", "Terms", "API Status", "Support"].map((l) => (
            <a
              key={l}
              href="#"
              className="font-body text-[16px] text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100"
            >
              {l}
            </a>
          ))}
        </div>
        <p className="font-body text-[16px] text-on-surface-variant opacity-60">
          © 2024 TRAKT ANALYZER. DATA VITALITY SYSTEM.
        </p>
      </div>
    </footer>
  );
}
