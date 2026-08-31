import { Reveal, ScriptLabel, CountUp } from "./shared";

// Image source: swap this URL for the real about portrait.
const ABOUT_PORTRAIT = "https://placehold.co/900x1100/F8BBD0/1B1B1B?text=Esther";

const STATS = [
  { value: 5, suffix: "", label: "Clinics across 5 countries in active outreach" },
  { value: 100, suffix: "%", label: "Niche focus on medical aesthetics" },
  { value: 0, suffix: "", label: "Full brand audits delivered with clear, actionable roadmaps" },
];

export function About() {
  return (
    <section id="about" className="bg-cloud py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <img
              src={ABOUT_PORTRAIT}
              alt="Esther Joseph working on a clinic content strategy"
              width={900}
              height={1100}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-4xl object-cover shadow-soft"
            />
            <p className="absolute bottom-5 left-5 max-w-[85%] rounded-2xl bg-ink px-5 py-3 text-xs leading-relaxed font-medium text-cloud sm:text-sm">
              Serving clinics across the UK, US, Canada, Australia and Europe
            </p>
          </Reveal>

          <Reveal delay={120} className="min-w-0">
            <ScriptLabel>A little about me</ScriptLabel>
            <h2 className="mt-3 font-display text-3xl leading-tight font-black tracking-tight sm:text-4xl">
              The person behind the strategy
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate">
              <p>
                I&apos;m Esther Joseph, a Social Media Manager passionate about helping brands use
                social media with intention. I believe great content should build trust, strengthen
                brand positioning, and support real business growth.
              </p>
              <p>
                My approach combines research, consumer psychology, and storytelling to create
                strategies that connect with the right audience and turn business goals into
                purposeful content.
              </p>
              <p>
                While I work with businesses that value strategic marketing, I have a particular
                focus on medical aesthetic clinics, helping them communicate their expertise with
                clarity, build credibility, and create a stronger online presence.
              </p>
              <p>Based in Lagos, Nigeria. Working with clinics everywhere.</p>
            </div>

            <p className="mt-7 inline-flex rounded-full bg-blush px-5 py-2 text-sm font-medium text-ink">
              Medical Aesthetic Niche Specialist
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-3">
          {STATS.map((stat, index) => (
            <Reveal as="li" key={stat.label} delay={index * 120}>
              <div className="h-full rounded-3xl bg-blush p-7">
                <p className="font-display text-4xl font-black text-rose">
                  {stat.value === 0 ? (
                    "Full"
                  ) : (
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  )}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
