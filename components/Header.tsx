import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/episodes", label: "Episodes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-void/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl border border-signal/30 bg-signal/10 shadow-glow">
            <span className="h-3 w-3 rounded-full bg-signal shadow-[0_0_18px_rgba(118,247,255,0.9)]" />
          </span>
          <span>
            <span className="block text-lg font-black tracking-wide text-white">
              MasterCoder
            </span>
            <span className="block text-xs uppercase tracking-[0.32em] text-signal/80">
              Story Universe
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-signal">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/episodes"
          className="rounded-full border border-signal/30 px-4 py-2 text-sm font-semibold text-signal transition hover:bg-signal hover:text-void"
        >
          Start Reading
        </Link>
      </div>
    </header>
  );
}
