import EpisodeCard from "@/components/EpisodeCard";
import SectionTitle from "@/components/SectionTitle";
import { episodes } from "@/data/episodes";

export const metadata = {
  title: "Episodes",
  description: "Read all MasterCoder sci-fi story episodes."
};

export default function EpisodesPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <SectionTitle
        eyebrow="Episode Archive"
        title="Read the MasterCoder series"
        description="Every episode is arranged in one place so readers can continue without getting lost across social platforms."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {episodes.map((episode) => (
          <EpisodeCard key={episode.slug} episode={episode} />
        ))}
      </div>
    </section>
  );
}
