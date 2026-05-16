import SectionTitle from "@/components/SectionTitle";

export const metadata = {
  title: "About",
  description: "About the MasterCoder sci-fi story universe."
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16 md:py-24">
      <SectionTitle
        eyebrow="About"
        title="A sci-fi universe about memory, power, and creation"
        description="MasterCoder is built for readers who enjoy high-concept science fiction with emotion, mystery, and philosophical conflict."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Core Theme",
            text: "A creator becomes trapped inside the system he designed, where logic can protect civilization and destroy identity at the same time."
          },
          {
            title: "Story Style",
            text: "Dark futuristic world-building, emotional stakes, mystery-driven episodes, and cinematic chapter endings."
          },
          {
            title: "Author",
            text: "Published under the pen name M. A. Vale."
          }
        ].map((item) => (
          <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.045] p-6">
            <h2 className="text-2xl font-black text-white">{item.title}</h2>
            <p className="mt-4 text-sm leading-7 text-white/62">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
