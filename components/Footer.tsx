import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-void/80">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-xl font-black text-white">MasterCoder</p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/60">
            A premium sci-fi story brand by M. A. Vale. Built for readers who like
            futuristic worlds, mystery, artificial intelligence, memory, control, and rebellion.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-white/65 md:items-end">
          <Link href="/episodes" className="hover:text-signal">Episodes</Link>
          <Link href="/about" className="hover:text-signal">About the Story</Link>
          <Link href="/contact" className="hover:text-signal">Contact</Link>
          <p className="pt-3 text-xs text-white/35">© {new Date().getFullYear()} MasterCoder</p>
        </div>
      </div>
    </footer>
  );
}
