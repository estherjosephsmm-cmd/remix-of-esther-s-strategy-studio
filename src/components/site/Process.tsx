import { Reveal, ScriptLabel } from "./shared";

const STEPS = [
  {
    number: "01",
    title: "Free Strategy Call",
    description: "We talk through your clinic, your audience, and where the gaps are.",
  },
  {
    number: "02",
    title: "Audit and Plan",
    description: "I review your current presence and map out what needs to change.",
  },
  {
    number: "03",
    title: "Build and Launch",
    description: "Content strategy, calendar, and creative go live.",
  },
  {
    number: "04",
    title: "Grow and Refine",
    description: "We track what's working and keep sharpening it.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-blush/50 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <ScriptLabel>The Process</ScriptLabel>
          <h2 className="mt-3 font-display text-3xl leading-tight font-black tracking-tight text-balance sm:text-4xl">
            How we&apos;d work together
          </h2>
          <p className="mt-4 text-base text-slate">
            No fluff. Just a clear path from first call to booked-out calendar.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <Reveal as="li" key={step.number} delay={index * 110}>
              <div className="h-full rounded-3xl bg-cloud p-7 transition-shadow duration-300 hover:shadow-soft">
                <span className="font-display text-5xl font-black text-bubblegum">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-black tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
