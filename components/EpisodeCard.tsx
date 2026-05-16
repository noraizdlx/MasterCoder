import Link from "next/link";
import type { Episode } from "@/data/episodes";

export default function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <article className="group rounded-3xl border border-white/10 bg-white/[0.045] p-5 shadow-glow transition hover:-translate-y-1 hover:border-signal/40 hover:bg-white/[0.07]">
      <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.22em] text-signal/80">
        <span>{episode.part}</span>
        <span>Episode {episode.episodeNumber}</span>
      </div>

      <h3 className="mt-4 text-2xl font-black tracking-tight text-white">
        {episode.title}
      </h3>

      <p className="mt-2 text-sm font-medium text-violet-200/80">
        {episode.subtitle}
      </p>

      <p className="mt-4 line-clamp-3 text-sm leading-7 text-white/62">
        {episode.excerpt}
      </p>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
        <span className="text-white/45">{episode.readTime}</span>
        <Link
          href={`/episodes/${episode.slug}`}
          className="font-bold text-signal transition group-hover:translate-x-1"
        >
          Read episode →
        </Link>
      </div>
    </article>
  );
}
