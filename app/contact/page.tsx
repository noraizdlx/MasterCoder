import SectionTitle from "@/components/SectionTitle";

export const metadata = {
  title: "Contact",
  description: "Contact MasterCoder."
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16 md:py-24">
      <SectionTitle
        eyebrow="Contact"
        title="Connect with MasterCoder"
        description="Use this page for reader messages, collaboration, publishing updates, or social links."
      />

      <div className="mt-12 rounded-[2rem] border border-white/10 bg-white/[0.045] p-8">
        <p className="text-lg leading-9 text-white/68">
          Replace these placeholder links with your real Facebook page, Wattpad profile,
          email address, or newsletter form.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a
            href="#"
            className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 font-bold text-white transition hover:border-signal hover:text-signal"
          >
            Facebook Page
          </a>
          <a
            href="#"
            className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 font-bold text-white transition hover:border-signal hover:text-signal"
          >
            Wattpad Profile
          </a>
          <a
            href="mailto:hello@example.com"
            className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 font-bold text-white transition hover:border-signal hover:text-signal"
          >
            Email
          </a>
          <a
            href="/episodes"
            className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 font-bold text-white transition hover:border-signal hover:text-signal"
          >
            Episode Archive
          </a>
        </div>
      </div>
    </section>
  );
}
