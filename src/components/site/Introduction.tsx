import { Play } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import estherAsset from "@/assets/esther.png.asset.json";
import { CAL_LINK, portfolioAssetUrl, Reveal, ScriptLabel } from "./shared";

const PORTRAIT = portfolioAssetUrl(estherAsset.url);

const INTRO_CAPTIONS = [
  "Hi, I’m Esther Joseph. I help medical aesthetic clinics make social media more intentional.",
  "I start by understanding your audience and what they need to feel confident taking the next step.",
  "Then I turn that insight into thoughtful posts, Reels and Stories that educate, build trust, and guide people towards a consultation.",
  "My goal is clear, consistent content that supports real business growth.",
  "Start with my free clinic audit or book a free strategy call—I’d love to help your content work harder.",
];

export function Introduction() {
  return (
    <section id="introduction" className="relative overflow-hidden bg-blush/45 py-24 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-12 size-80 rounded-full bg-lavender/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <div className="rounded-[2rem] bg-bubblegum/60 p-3 shadow-lift">
            <div className="overflow-hidden rounded-[1.55rem] bg-cloud">
              <img
                src={PORTRAIT}
                alt="Esther Joseph, social media strategist for medical aesthetic clinics"
                width={800}
                height={800}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-5 -right-2 rounded-2xl bg-cloud px-5 py-3 shadow-soft sm:-right-5">
            <p className="font-display text-sm font-bold text-ink">Esther Joseph</p>
            <p className="mt-0.5 text-xs text-slate">Social Media Strategist</p>
          </div>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <ScriptLabel>A quick hello</ScriptLabel>
          <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight font-black tracking-tight text-balance sm:text-4xl">
            Strategy that feels personal—and gives every post a purpose.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate">
            I’m Esther. I help medical aesthetic clinics turn audience insight into thoughtful social
            content that educates, builds trust, and makes the next step feel clear.
          </p>

          <div className="mt-8 rounded-3xl border border-bubblegum/70 bg-cloud/90 p-3 shadow-soft sm:p-4">
            <div
              role="group"
              aria-label="Placeholder for Esther’s approved avatar introduction video"
              className="relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-2xl bg-ink px-5 py-8 text-center"
            >
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-br from-lavender/40 via-ink to-rose/30" />
              <div className="relative mb-3 grid size-12 place-items-center rounded-full border border-cloud/40 bg-cloud/15 text-cloud">
                <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
              </div>
              <p className="relative font-display text-lg font-bold text-cloud">Avatar introduction</p>
              <p className="relative mt-1 text-sm text-cloud/80">Your approved video will appear here</p>

              <div className="absolute inset-x-3 bottom-3 rounded-xl bg-ink/85 px-4 py-2.5 text-cloud shadow-soft sm:inset-x-5 sm:bottom-4">
                <p className="mb-1 text-[0.65rem] font-semibold tracking-[0.14em] text-bubblegum uppercase">
                  Caption preview · draft
                </p>
                <p className="text-xs leading-relaxed sm:text-sm">{INTRO_CAPTIONS[0]}</p>
              </div>
            </div>
            <p className="px-2 pt-3 text-xs leading-relaxed text-slate">
              Caption preview is a draft and will be aligned with the final approved video.
            </p>
          </div>

          <details className="group mt-5 rounded-2xl border border-bubblegum/70 bg-cloud/80 px-5 py-4">
            <summary className="cursor-pointer list-none font-medium text-ink focus-visible:rounded-sm">
              <span className="group-open:text-rose">Read the draft transcript</span>
              <span className="ml-2 text-xs font-normal text-slate">(to align with the approved video)</span>
            </summary>
            <div className="mt-4 space-y-3 border-t border-blush pt-4 text-sm leading-relaxed text-slate">
              {INTRO_CAPTIONS.map((caption) => (
                <p key={caption}>{caption}</p>
              ))}
            </div>
          </details>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="pill">
              <a href={CAL_LINK} target="_blank" rel="noopener noreferrer">
                Book a free strategy call
              </a>
            </Button>
            <Button asChild variant="outline" size="pill">
              <Link to="/clinic-audit">Try the free clinic audit</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}