import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { episodes, getEpisodeBySlug, getNextEpisode } from "@/data/episodes";

type EpisodePageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return episodes.map((episode) => ({
    slug: episode.slug
  }));
}

export function generateMetadata({ params }: EpisodePageProps): Metadata {
  const episode = getEpisodeBySlug(params.slug);

  if (!episode) {
    return {
      title: "Episode Not Found"
    };
  }

  return {
    title: episode.title,
    description: episode.excerpt,
    openGraph: {
      title: `${episode.title} | MasterCoder`,
      description: episode.excerpt,
      type: "article"
    }
  };
}

export default function EpisodePage({ params }: EpisodePageProps) {
  const episode = getEpisodeBySlug(params.slug);

  if (!episode) {
    notFound();
  }

  const nextEpisode = getNextEpisode(episode.slug);

  return (
    <article className="mx-auto max-w-4xl px-5 py-14 md:py-20">
      <Link href="/episodes" className="text-sm font-bold text-signal hover:text-white">
        ← Back to all episodes
      </Link>

      <header className="mt-8 border-b border-white/10 pb-10">
        <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.28em] text-signal/80">
          <span>{episode.part}</span>
          <span>Episode {episode.episodeNumber}</span>
          <span>{episode.readTime}</span>
        </div>

        <h1 className="mt-5 text-4xl font-black tracking-tight text-white md:text-6xl">
          {episode.title}
        </h1>

        <p className="mt-4 text-xl leading-8 text-violet-200/80">
          {episode.subtitle}
        </p>

        <p className="mt-6 text-base leading-8 text-white/55">
          {episode.excerpt}
        </p>
      </header>

      <div className="prose-story mt-10">
        {episode.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-14 border-t border-white/10 pt-8">
        {nextEpisode ? (
          <Link
            href={`/episodes/${nextEpisode.slug}`}
            className="block rounded-3xl border border-signal/25 bg-signal/10 p-6 transition hover:bg-signal/15"
          >
            <span className="text-sm font-bold uppercase tracking-[0.28em] text-signal">
              Read next part
            </span>
            <span className="mt-2 block text-2xl font-black text-white">
              {nextEpisode.title}
            </span>
            <span className="mt-2 block text-sm leading-7 text-white/55">
              {nextEpisode.excerpt}
            </span>
          </Link>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-6">
            <p className="text-xl font-black text-white">More episodes coming soon.</p>
            <p className="mt-2 text-sm leading-7 text-white/55">
              Add the next episode inside <code>data/episodes.ts</code>.
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
