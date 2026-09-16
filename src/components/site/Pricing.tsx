import { Check, Heart, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAL_LINK, Reveal, ScriptLabel } from "./shared";

const PACKAGES = [
  {
    name: "Starter Presence",
    price: 250,
    tagline: "Get consistent, on-brand content flowing.",
    features: [
      "12 posts/month (feed + carousel), designed and captioned in your brand voice",
      "Content calendar shared bi-weekly for your approval",
      "Local-discovery hashtag + caption strategy",
      "Monthly performance report",
    ],
    featured: false,
  },
  {
    name: "Growth Engine",
    price: 400,
    tagline: "Grow an audience that actually books.",
    features: [
      "20 posts/month including Reels",
      "3x/week Story sequences to nurture followers toward booking",
      "Daily comment/DM engagement so leads don't go cold",
      "Monthly 1:1 strategy call",
    ],
    featured: false,
  },
  {
    name: "Booked-Out Blueprint",
    price: 650,
    tagline: "Fully managed content that fills your calendar.",
    features: [
      "Daily content (30+ pieces/month): posts, Reels, Stories, fully managed",
      "Daily DM + comment engagement management",
      "Monthly 1:1 strategy call + live content calendar",
      "Bonus: lead-capture funnel/link-in-bio built to convert followers into booked consults",
      "Bonus: quarterly competitor + trend audit",
      "Bonus: 48-hour turnaround on urgent/promo content",
    ],
    featured: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-blush/50 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <ScriptLabel>Pricing</ScriptLabel>
          <h2 className="mt-3 font-display text-3xl leading-tight font-black tracking-tight text-balance sm:text-4xl">
            Packages that pay for themselves
          </h2>
          <p className="mt-4 text-base text-slate">
            Simple monthly pricing, no lock-in surprises. Pick the pace that fits your clinic.
          </p>
        </Reveal>

        <ul className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
          {PACKAGES.map((pkg, index) => (
            <Reveal as="li" key={pkg.name} delay={index * 120} className="h-full">
              <article
                className={
                  pkg.featured
                    ? "relative flex h-full flex-col rounded-3xl bg-ink p-8 text-cloud shadow-lift transition-all duration-300 hover:-translate-y-1.5"
                    : "relative flex h-full flex-col overflow-hidden rounded-3xl bg-cloud p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
                }
              >
                {pkg.featured && (
                  <span className="absolute top-5 right-5 rounded-full bg-bubblegum px-3 py-1 font-display text-xs font-bold tracking-wide text-ink uppercase">
                    Most Popular
                  </span>
                )}
                <h3
                  className={
                    pkg.featured
                      ? "font-display text-xl font-black tracking-tight text-cloud"
                      : "font-display text-xl font-black tracking-tight"
                  }
                >
                  {pkg.name}
                </h3>
                <p
                  className={
                    pkg.featured
                      ? "mt-2 text-sm text-bubblegum"
                      : "mt-2 text-sm text-slate"
                  }
                >
                  {pkg.tagline}
                </p>
                <p className="mt-6 flex items-baseline gap-1">
                  <span
                    className={
                      pkg.featured
                        ? "font-display text-4xl font-black text-bubblegum"
                        : "font-display text-4xl font-black text-rose"
                    }
                  >
                    ${pkg.price}
                  </span>
                  <span
                    className={
                      pkg.featured ? "text-sm text-cloud/70" : "text-sm text-slate"
                    }
                  >
                    /mo
                  </span>
                </p>

                <ul className="mt-6 flex-1 space-y-3 border-t pt-6"
                  style={{ borderColor: pkg.featured ? "color-mix(in oklab, var(--cloud) 15%, transparent)" : undefined }}
                >
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-relaxed">
                      <Check
                        className={pkg.featured ? "mt-0.5 size-4 shrink-0 text-bubblegum" : "mt-0.5 size-4 shrink-0 text-rose"}
                        aria-hidden="true"
                      />
                      <span className={pkg.featured ? "text-cloud/85" : "text-slate"}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  variant={pkg.featured ? "hero" : "outline"}
                  size="pill"
                  className="mt-8 w-full"
                >
                  <a href={CAL_LINK} target="_blank" rel="noopener noreferrer">
                    {pkg.featured ? (
                      <>
                        Book a Free Strategy Call
                        <Heart className="heart size-4 fill-current" aria-hidden="true" />
                      </>
                    ) : (
                      "Get Started"
                    )}
                  </a>
                </Button>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={200}>
          <div className="mx-auto mt-10 flex max-w-2xl items-start gap-3 rounded-3xl bg-cloud p-6 shadow-soft">
            <ShieldCheck className="mt-0.5 size-6 shrink-0 text-rose" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-slate">
              <span className="font-display font-black text-ink">My guarantee:</span> if
              inquiries don&apos;t measurably increase in 60 days, the next month is free.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
