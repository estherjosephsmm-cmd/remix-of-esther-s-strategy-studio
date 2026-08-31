import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAL_LINK, EMAIL, Reveal } from "./shared";

export function Contact() {
  return (
    <section id="contact" className="bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <p className="font-script text-3xl leading-none text-bubblegum">Let&apos;s Talk</p>
          <h2 className="mt-3 font-display text-3xl leading-tight font-black tracking-tight text-balance text-cloud sm:text-5xl">
            Ready to book out your calendar?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-bubblegum">
            Whether you&apos;re a solo or co-owned clinic, let&apos;s have a real conversation about
            what&apos;s possible for your content.
          </p>

          <div className="mt-9 flex flex-col items-center gap-4">
            <Button asChild variant="hero" size="pill">
              <a href={CAL_LINK} target="_blank" rel="noopener noreferrer">
                Book a Free Strategy Call
                <Heart className="heart size-4 fill-current" aria-hidden="true" />
              </a>
            </Button>
            <a
              href={`mailto:${EMAIL}`}
              className="text-sm text-bubblegum underline-offset-4 transition-colors hover:text-rose hover:underline"
            >
              {EMAIL}
            </a>
          </div>

          <p className="font-script mt-14 text-4xl leading-tight text-lavender sm:text-5xl">
            Great content doesn&apos;t shout. It converts.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
