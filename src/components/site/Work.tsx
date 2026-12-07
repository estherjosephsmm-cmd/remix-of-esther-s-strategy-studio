import { portfolioAssetUrl, Reveal, ScriptLabel } from "./shared";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import hair1 from "@/assets/hair_1.png.asset.json";
import hair2 from "@/assets/hair_2.png.asset.json";
import hair3 from "@/assets/hair_3.png.asset.json";
import hair4 from "@/assets/hair_4.png.asset.json";
import hair5 from "@/assets/hair_5.png.asset.json";
import wellness1 from "@/assets/wellness_1.png.asset.json";
import wellness2 from "@/assets/wellness_2.png.asset.json";
import wellness3 from "@/assets/wellness_3.png.asset.json";
import wellness4 from "@/assets/wellness_4.png.asset.json";
import wellness5 from "@/assets/wellness_5.png.asset.json";
import wellness6 from "@/assets/wellness_6.png.asset.json";
import derma1 from "@/assets/derma_1.png.asset.json";
import derma2 from "@/assets/derma_2.png.asset.json";
import derma3 from "@/assets/derma_3.png.asset.json";
import derma4 from "@/assets/derma_4.png.asset.json";
import derma5 from "@/assets/derma_5.png.asset.json";
import skincare1 from "@/assets/skincare_1.png.asset.json";
import skincare2 from "@/assets/skincare_2.png.asset.json";
import skincare3 from "@/assets/skincare_3.png.asset.json";
import skincare4 from "@/assets/skincare_4.png.asset.json";
import instagram1 from "@/assets/instagram_1.png.asset.json";
import instagram2 from "@/assets/instagram_2.png.asset.json";
import instagram3 from "@/assets/instagram_3.png.asset.json";
import instagram4 from "@/assets/instagram_4.png.asset.json";

/** Slides for the featured Instagram carousel (swipeable). */
const CAROUSEL_01 = [
  { src: portfolioAssetUrl(hair1.url), alt: "Carousel cover: the signs most women ignore until it's too late" },
  { src: portfolioAssetUrl(hair2.url), alt: "Slide: the tangling won't quit" },
  { src: portfolioAssetUrl(hair3.url), alt: "Slide: the color stopped blending" },
  { src: portfolioAssetUrl(hair4.url), alt: "Slide: you can feel them now" },
  { src: portfolioAssetUrl(hair5.url), alt: "Closing slide: book a consultation" },
];

/** Slides for the wellness services carousel (swipeable). */
const CAROUSEL_02 = [
  { src: portfolioAssetUrl(wellness1.url), alt: "Cover slide: Our Wellness Services" },
  { src: portfolioAssetUrl(wellness2.url), alt: "Slide: medical weight loss services" },
  { src: portfolioAssetUrl(wellness3.url), alt: "Slide: vitamin injections" },
  { src: portfolioAssetUrl(wellness4.url), alt: "Slide: hormone therapy" },
  { src: portfolioAssetUrl(wellness5.url), alt: "Slide: sexual health and wellness" },
  { src: portfolioAssetUrl(wellness6.url), alt: "Closing slide: book a consultation today" },
];

/** Slides for the dermal filler educational carousel (swipeable). */
const CAROUSEL_03 = [
  { src: portfolioAssetUrl(derma1.url), alt: "Cover slide: Thinking about filler?" },
  { src: portfolioAssetUrl(derma2.url), alt: "Slide: what is dermal filler" },
  { src: portfolioAssetUrl(derma3.url), alt: "Slide: what does it do" },
  { src: portfolioAssetUrl(derma4.url), alt: "Slide: common treatment areas" },
  { src: portfolioAssetUrl(derma5.url), alt: "Slide: what to expect" },
];

/** Slides for the skincare habits carousel (swipeable). */
const CAROUSEL_04 = [
  { src: portfolioAssetUrl(skincare1.url), alt: "Slide: daily habits that may worsen rosacea" },
  { src: portfolioAssetUrl(skincare2.url), alt: "Slide: over-exfoliation warning" },
  { src: portfolioAssetUrl(skincare3.url), alt: "Slide: hot showers and skin barrier" },
  { src: portfolioAssetUrl(skincare4.url), alt: "Slide: skipping sunscreen risks" },
];

/** Slides for the Instagram content-concepts carousel (swipeable). */
const CAROUSEL_05 = [
  { src: portfolioAssetUrl(instagram1.url), alt: "Instagram profile concept: skinbymia" },
  { src: portfolioAssetUrl(instagram2.url), alt: "Instagram profile concept: Lightskin skincare" },
  { src: portfolioAssetUrl(instagram3.url), alt: "Instagram profile concept: Glamhouse jewelry" },
  { src: portfolioAssetUrl(instagram4.url), alt: "Instagram profile concept: Prestige Nail Bar" },
];

/** Swipeable slide deck used for carousel portfolio pieces. */
function SlideCarousel({
  slides,
  caption,
}: {
  slides: { src: string; alt: string }[];
  caption: string;
}) {
  return (
    <figure className="group">
      <Carousel opts={{ loop: true }} className="w-full">
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.src}>
              <div className="overflow-hidden rounded-3xl bg-blush">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                  draggable={false}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3 hidden sm:flex" />
        <CarouselNext className="right-3 hidden sm:flex" />
      </Carousel>
      <figcaption className="mt-3 text-sm text-slate">{caption}</figcaption>
    </figure>
  );
}

export function Work() {
  return (
    <section id="work" className="bg-cloud py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-3xl">
          <ScriptLabel>My Work</ScriptLabel>
          <h2 className="mt-3 font-display text-3xl leading-tight font-black tracking-tight text-balance sm:text-4xl">
            A selection of content concepts that demonstrate my approach to strategic storytelling, visual consistency, and audience-focused content creation.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <SlideCarousel
              slides={CAROUSEL_01}
              caption="Instagram carousel for a hair brand — swipe through the slides"
            />
          </Reveal>
          <Reveal delay={120}>
            <SlideCarousel
              slides={CAROUSEL_02}
              caption="Wellness services carousel for an aesthetic clinic — swipe through the slides"
            />
          </Reveal>
          <Reveal delay={240}>
            <SlideCarousel
              slides={CAROUSEL_03}
              caption="Educational carousel for a med spa — swipe through the slides"
            />
          </Reveal>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal as="li">
            <SlideCarousel
              slides={CAROUSEL_04}
              caption="Skincare habit carousel for a med spa — swipe through the slides"
            />
          </Reveal>
          <Reveal as="li" delay={120}>
            <SlideCarousel
              slides={CAROUSEL_05}
              caption="Instagram profile concepts — swipe through the storytelling approach"
            />
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
