import { Star } from "lucide-react";
import { Reveal, ScriptLabel } from "./shared";

/** Placeholder testimonials. Replace quote, name and clinic with the real ones. */
const REVIEWS = [
  {
    quote: "Placeholder testimonial. Replace with a real client quote.",
    name: "Client Name",
    clinic: "Clinic Name",
  },
  {
    quote: "Placeholder testimonial. Replace with a real client quote.",
    name: "Client Name",
    clinic: "Clinic Name",
  },
  {
    quote: "Placeholder testimonial. Replace with a real client quote.",
    name: "Client Name",
    clinic: "Clinic Name",
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="bg-cloud py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <ScriptLabel>Reviews</ScriptLabel>
          <h2 className="mt-3 font-display text-3xl leading-tight font-black tracking-tight text-balance sm:text-4xl">
            What clinic owners are saying
          </h2>
          <p className="mt-4 text-base text-slate">
            Real words from the brands I&apos;ve worked with.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal as="li" key={index} delay={index * 120}>
              <figure className="h-full rounded-3xl bg-blush p-8">
                <div className="flex gap-1" aria-label="Rated five out of five">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} className="size-4 fill-rose text-rose" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-5 text-base leading-relaxed text-slate">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="block font-semibold text-ink">{review.name}</span>
                  <span className="block text-slate">{review.clinic}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
