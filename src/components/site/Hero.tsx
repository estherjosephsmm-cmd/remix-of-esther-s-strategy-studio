import { Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CAL_LINK, portfolioAssetUrl } from "./shared";
import estherAsset from "@/assets/esther.png.asset.json";

const HERO_PORTRAIT = portfolioAssetUrl(estherAsset.url);

const FLOATING_HEARTS = [
  { left: "6%", top: "62%", size: 22, delay: "0s", duration: "11s" },
  { left: "26%", top: "80%", size: 14, delay: "2.5s", duration: "9s" },
  { left: "72%", top: "72%", size: 18, delay: "1.2s", duration: "12s" },
  { left: "88%", top: "40%", size: 12, delay: "4s", duration: "10s" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="bg-hero-gradient relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FLOATING_HEARTS.map((heart, index) => (
          <Heart
            key={index}
            className="animate-float-heart absolute fill-rose text-rose opacity-25"
            style={{
              left: heart.left,
              top: heart.top,
              width: heart.size,
              height: heart.size,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          <p className="inline-flex rounded-full bg-cloud/70 px-4 py-1.5 text-xs font-medium tracking-wide text-rose uppercase">
            Social Media Strategist for Medical Aesthetic Clinics
          </p>

          <h1 className="mt-6 font-display text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Content and strategy that{" "}
            <span className="animate-reveal-fade text-rose">
              book out your calendar
            </span>
            , not just fill your feed.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
            Hi, I&apos;m Esther. I help solo-owned and co-owned aesthetic clinics turn their
            Instagram into a steady stream of booked consultations, without the guesswork.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="pill">
              <a href="#work">
                See My Work
                <Heart className="heart size-4 fill-current" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="soft" size="pill">
              <a href={CAL_LINK} target="_blank" rel="noopener noreferrer">
                Book a Free Strategy Call
              </a>
            </Button>
            <Button asChild variant="outline" size="pill">
              <Link to="/clinic-audit">Take the free clinic audit</Link>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div
            aria-hidden="true"
            className="animate-soft-pulse absolute inset-0 -m-6 rounded-full bg-rose/25 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="animate-soft-pulse absolute inset-0 -m-2 rounded-full border-8 border-bubblegum"
            style={{ animationDelay: "1.4s" }}
          />
          <img
            src={HERO_PORTRAIT}
            alt="Portrait of Esther Joseph, social media strategist"
            width={800}
            height={800}
            className="relative aspect-square w-full rounded-full object-cover shadow-lift"
          />
        </div>
      </div>
    </section>
  );
}
