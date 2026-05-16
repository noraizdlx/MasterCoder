import Link from "next/link";
import EpisodeCard from "@/components/EpisodeCard";
import SectionTitle from "@/components/SectionTitle";
import { episodes } from "@/data/episodes";

export default function HomePage() {
  const featuredEpisodes = episodes.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-40">
          <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-signal/20 blur-3xl" />
          <div className="absolute right-10 top-32 h-96 w-96 rounded-full bg-violetGlow/20 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.05fr_0.95fr] md:py-28">
          <div>
            <p className="inline-flex rounded-full border border-signal/25 bg-signal/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.28em] text-signal">
              Dark Sci-Fi Series
            </p>

            <h1 className="mt-7 text-5xl font-black tracking-tight text-white md:text-7xl">
              Enter the world of{" "}
              <span className="bg-gradient-to-r from-signal to-violet-300 bg-clip-text text-transparent">
                MasterCoder
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-9 text-white/68">
              A futuristic story universe about artificial intelligence, memory, corrupted logic,
              digital prisons, impossible love, and the price of creating a world that can judge its creator.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/episodes/the-master-coder"
                className="rounded-full bg-signal px-7 py-4 text-center text-sm font-black uppercase tracking-[0.2em] text-void transition hover:scale-[1.02]"
              >
                Read Episode 1
              </Link>
              <Link
                href="/episodes"
                className="rounded-full border border-white/15 px-7 py-4 text-center text-sm font-black uppercase tracking-[0.2em] text-white transition hover:border-signal hover:text-signal"
              >
                View All Episodes
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 shadow-glow">
            <div className="rounded-[1.5rem] border border-signal/20 bg-void/80 p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.32em] text-signal/80">
                  System Scan
                </span>
                <span className="rounded-full bg-signal/10 px-3 py-1 text-xs text-signal">
                  Active
                </span>
              </div>

              <div className="space-y-4 font-mono text-sm text-white/70">
                <p>&gt; Loading Eternity core...</p>
                <p>&gt; Checking memory signature...</p>
                <p>&gt; Unknown creator detected...</p>
                <p className="text-signal">&gt; Threat level: unresolved</p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white/[0.06] p-4">
                  <p className="text-2xl font-black text-white">03</p>
                  <p className="mt-1 text-xs text-white/45">Episodes</p>
                </div>
                <div className="rounded-2xl bg-white/[0.06] p-4">
                  <p className="text-2xl font-black text-white">AI</p>
                  <p className="mt-1 text-xs text-white/45">Core Theme</p>
                </div>
                <div className="rounded-2xl bg-white/[0.06] p-4">
                  <p className="text-2xl font-black text-white">∞</p>
                  <p className="mt-1 text-xs text-white/45">Universe</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle
          eyebrow="Latest Episodes"
          title="Start the story here"
          description="Use this section to bring Facebook, Wattpad, and organic readers into your own branded reading platform."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredEpisodes.map((episode) => (
            <EpisodeCard key={episode.slug} episode={episode} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-8 md:p-12">
          <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            Build your own reader base, not only platform views.
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-9 text-white/62">
            This site is designed as the central home for your story. Social platforms can bring attention,
            but your own website protects the brand, organizes episodes, and makes the story easier to follow.
          </p>
          <Link
            href="/episodes"
            className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-black uppercase tracking-[0.2em] text-void transition hover:bg-signal"
          >
            Explore Episodes
          </Link>
        </div>
      </section>
    </>
  );
}
