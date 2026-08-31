import { ClipboardCheck, BookHeart, Sparkles } from "lucide-react";
import { Reveal, ScriptLabel } from "./shared";

const SERVICES = [
  {
    icon: ClipboardCheck,
    title: "Full Brand Audit",
    description:
      "A deep look at your current presence, positioning, and content, with a clear roadmap for what to fix and what to build.",
  },
  {
    icon: BookHeart,
    title: "Content Bible",
    description:
      "Your clinic's full content system: pillars, voice, visual direction, and a ready-to-post calendar built around your ideal client.",
  },
  {
    icon: Sparkles,
    title: "Ongoing Retainer",
    description:
      "Consistent content, strategy, and support so your social media keeps working long after the audit ends.",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-blush/50 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <ScriptLabel>Services</ScriptLabel>
          <h2 className="mt-3 font-display text-3xl leading-tight font-black tracking-tight text-balance sm:text-4xl">
            Everything your clinic needs to grow on social
          </h2>
          <p className="mt-4 text-base text-slate">
            Pick one, pick all, either way you&apos;re covered.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal as="li" key={service.title} delay={index * 120}>
              <article className="group relative h-full overflow-hidden rounded-3xl bg-cloud p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-full w-1.5 origin-left scale-x-0 bg-rose transition-transform duration-300 group-hover:scale-x-100"
                />
                <span className="grid size-12 place-items-center rounded-2xl bg-blush text-rose">
                  <service.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-xl font-black tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
