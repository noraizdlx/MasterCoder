import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.32em] text-signal">
        404
      </p>
      <h1 className="mt-4 text-4xl font-black text-white">Page not found</h1>
      <p className="mt-4 text-white/60">
        This page may have moved to another part of the system.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-signal px-6 py-3 text-sm font-black uppercase tracking-[0.2em] text-void"
      >
        Return Home
      </Link>
    </section>
  );
}
