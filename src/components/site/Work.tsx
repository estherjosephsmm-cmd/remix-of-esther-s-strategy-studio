
import { portfolioAssetUrl, Reveal, ScriptLabel } from "./shared";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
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

const COLLECTIONS = [
  {
    number: "01",
    title: "Hair & beauty",
    category: "Beauty and personal care",
    note: "Educational storytelling and service-led carousel content.",
    slides: [hair1, hair2, hair3, hair4, hair5].map((x, i) => ({
      src: portfolioAssetUrl(x.url),
      alt: `Hair brand carousel slide ${i + 1}`,
    })),
  },
  {
    number: "02",
    title: "Wellness",
    category: "Wellness and lifestyle",
    note: "Service explainers and approachable wellness information.",
    slides: [wellness1, wellness2, wellness3, wellness4, wellness5, wellness6].map((x, i) => ({
      src: portfolioAssetUrl(x.url),
      alt: `Wellness carousel slide ${i + 1}`,
    })),
  },
  {
    number: "03",
    title: "Aesthetics & skincare",
    category: "Healthcare and skincare",
    note: "Treatment education and audience-focused skincare content.",
    slides: [derma1, derma2, derma3, derma4, derma5].map((x, i) => ({
      src: portfolioAssetUrl(x.url),
      alt: `Aesthetic education carousel slide ${i + 1}`,
    })),
  },
  {
    number: "04",
    title: "Skincare education",
    category: "Beauty and personal care",
    note: "Practical educational content designed to make information easy to follow.",
    slides: [skincare1, skincare2, skincare3, skincare4].map((x, i) => ({
      src: portfolioAssetUrl(x.url),
      alt: `Skincare education slide ${i + 1}`,
    })),
  },
  {
    number: "05",
    title: "Social profile concepts",
    category: "Brand and social media concepts",
    note: "Visual direction and content concepts across different consumer brands.",
    slides: [instagram1, instagram2, instagram3, instagram4].map((x, i) => ({
      src: portfolioAssetUrl(x.url),
      alt: `Social profile concept ${i + 1}`,
    })),
  },
];

function SlideCarousel({ slides }: { slides: { src: string; alt: string }[] }) {
  return (
    <Carousel opts={{ loop: true }} className="group/carousel relative w-full">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide.src}>
            <div className="overflow-hidden rounded-[1.15rem] bg-[#f3eee9]">
              <img
                src={slide.src}
                alt={slide.alt}
                loading="lazy"
                className="aspect-[4/4.5] w-full object-cover transition-transform duration-700 group-hover/carousel:scale-[1.015]"
                draggable={false}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-3 hidden border-0 bg-white/90 shadow-md sm:flex" />
      <CarouselNext className="right-3 hidden border-0 bg-white/90 shadow-md sm:flex" />
    </Carousel>
  );
}

export function Work() {
  return (
    <section id="graphics" className="relative overflow-hidden bg-[#f7f4f0] py-24 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-rose/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="overflow-hidden rounded-[2rem] border border-rose/25 bg-[#F5EFE8] text-[#171717] shadow-[0_28px_80px_-35px_rgba(23,23,23,.16)]">
          <div className="grid min-h-[330px] items-center gap-8 px-7 py-10 sm:px-10 lg:grid-cols-[1.1fr_.9fr] lg:px-16 lg:py-14">
            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[.28em] text-rose">
                The visual portfolio · 2026
              </p>
              <h2 className="mt-5 font-display text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
                Carousel design with <span className="text-rose">purpose and personality.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[#171717]/70 sm:text-base">
                Swipe-through social content, thoughtfully sequenced to educate, engage and give each brand a recognisable visual voice.
              </p>
              <a href="#graphics-collections" className="mt-8 inline-flex items-center gap-3 rounded-full border border-rose bg-rose px-5 py-3 text-xs font-semibold tracking-wide text-white transition-all hover:bg-rose/90">
                Explore the collections <span aria-hidden="true">↘</span>
              </a>
            </div>

            <div className="grid grid-cols-3 items-center gap-3 sm:gap-4 lg:pl-5">
              <div className="mt-8 rotate-[-5deg] overflow-hidden rounded-2xl border border-white/80 bg-white p-1.5 shadow-2xl">
                <img src={portfolioAssetUrl(hair1.url)} alt="Hair and beauty graphic preview" className="aspect-[3/4] w-full rounded-xl object-cover" loading="lazy" />
              </div>
              <div className="-mt-8 overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-1.5 shadow-2xl">
                <img src={portfolioAssetUrl(wellness1.url)} alt="Wellness graphic preview" className="aspect-[3/4] w-full rounded-xl object-cover" loading="lazy" />
              </div>
              <div className="mt-8 rotate-[5deg] overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-1.5 shadow-2xl">
                <img src={portfolioAssetUrl(derma1.url)} alt="Aesthetics graphic preview" className="aspect-[3/4] w-full rounded-xl object-cover" loading="lazy" />
              </div>
            </div>
          </div>
        </Reveal>

        <div id="graphics-collections" className="scroll-mt-24 pt-20 lg:pt-24">
          <div className="flex flex-col justify-between gap-5 border-b border-[#d9d2ca] pb-7 md:flex-row md:items-end">
            <div>
              <ScriptLabel>Swipe-through storytelling</ScriptLabel>
              <h3 className="mt-3 font-display text-3xl font-black tracking-tight text-[#252a26] sm:text-4xl">
                Carousel designs
              </h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#6d716d]">
              These are multi-slide carousel projects, not single-post graphics. Use the arrows or swipe each preview to move through the sequence.
            </p>
          </div>

          <div className="mt-9 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {COLLECTIONS.map((collection, index) => (
              <Reveal key={collection.title} delay={index * 75}>
                <article className="group h-full rounded-[1.65rem] border border-[#e8e1da] bg-white p-3 shadow-[0_10px_35px_-25px_rgba(30,35,31,.35)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_55px_-30px_rgba(30,35,31,.35)]">
                  <div className="relative">
                    <SlideCarousel slides={collection.slides} />
                    <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.16em] text-[#303630] shadow-sm backdrop-blur">
                      {collection.number} / 05
                    </span>
                  </div>
                  <div className="px-3 pb-4 pt-5">
                    <p className="text-[9px] font-bold uppercase tracking-[.19em] text-[#a56e60]">{collection.category}</p>
                    <div className="mt-2 flex items-start justify-between gap-3">
                      <h4 className="font-display text-2xl font-bold tracking-tight text-[#252a26]">{collection.title}</h4>
                      <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-[#e8e1da] text-sm text-[#555d55] transition-all group-hover:border-[#252a26] group-hover:bg-[#252a26] group-hover:text-white" aria-hidden="true">↗</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#70756f]">{collection.note}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#eee9e3] pt-4 text-[10px] font-semibold uppercase tracking-[.13em] text-[#888d86]">
                      <span>{collection.slides.length}-slide carousel</span>
                      <span>Swipe to explore</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <section id="creative-graphics" className="scroll-mt-24 mt-24 border-t border-[#d9d2ca] pt-20 lg:mt-32 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <div>
              <ScriptLabel>Beyond the carousel</ScriptLabel>
              <h3 className="mt-3 max-w-xl font-display text-4xl font-black leading-[1.05] tracking-tight text-[#252a26] sm:text-5xl">
                Creative graphics, made to <span className="text-[#a56e60]">stop the scroll.</span>
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#6d716d] lg:justify-self-end">
              A separate space for standalone visual communication: campaign artwork, promotional layouts and brand-led graphic directions. Each format has a different job, but every detail earns its place.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="group relative min-h-[360px] overflow-hidden rounded-[1.7rem] bg-[#d9e3d8] p-7 shadow-[0_18px_45px_-32px_rgba(30,35,31,.4)] transition-transform duration-500 hover:-translate-y-1">
              <div className="absolute -right-10 -top-12 size-52 rounded-full border-[26px] border-[#718a78]/25" />
              <p className="relative text-[9px] font-bold uppercase tracking-[.24em] text-[#526858]">01 / Campaign artwork</p>
              <div className="relative mt-12 max-w-[230px]">
                <p className="font-display text-5xl font-black leading-[.92] tracking-[-.05em] text-[#263c30]">Make<br />space for<br /><i className="font-normal">wellbeing.</i></p>
                <div className="mt-7 h-px w-16 bg-[#526858]" />
                <p className="mt-4 max-w-[180px] text-[10px] leading-5 text-[#526858]">A strong central message, supported by a considered visual mood.</p>
              </div>
              <span className="absolute bottom-7 right-7 rounded-full border border-[#526858]/40 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-widest text-[#526858]">Concept direction</span>
            </article>

            <article className="group relative min-h-[360px] overflow-hidden rounded-[1.7rem] bg-[#ead8ce] p-7 shadow-[0_18px_45px_-32px_rgba(30,35,31,.4)] transition-transform duration-500 hover:-translate-y-1">
              <div className="absolute -bottom-16 -right-10 size-64 rounded-full bg-[#bd8b78]/35" />
              <div className="absolute bottom-10 right-8 size-40 rounded-full border border-[#8f5e50]/50" />
              <p className="relative text-[9px] font-bold uppercase tracking-[.24em] text-[#875b4e]">02 / Promotional design</p>
              <div className="relative mt-12">
                <p className="font-display text-5xl font-black leading-[.9] tracking-[-.05em] text-[#593d35]">A little<br /><span className="italic font-normal">something</span><br />special.</p>
                <p className="mt-5 max-w-[190px] text-[10px] leading-5 text-[#79594f]">Promotions with a clear focal point and a distinctive brand feel.</p>
              </div>
              <span className="absolute bottom-7 left-7 rounded-full border border-[#875b4e]/40 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-widest text-[#875b4e]">Concept direction</span>
            </article>

            <article className="group relative min-h-[360px] overflow-hidden rounded-[1.7rem] bg-[#292f2a] p-7 shadow-[0_18px_45px_-32px_rgba(30,35,31,.4)] transition-transform duration-500 hover:-translate-y-1">
              <div className="absolute -right-12 top-16 h-64 w-40 rotate-[28deg] rounded-full border border-[#d9b9a8]/35" />
              <div className="absolute -right-3 top-24 h-64 w-28 rotate-[28deg] rounded-full border border-[#d9b9a8]/25" />
              <p className="relative text-[9px] font-bold uppercase tracking-[.24em] text-[#d9b9a8]">03 / Brand-led visuals</p>
              <div className="relative mt-12">
                <p className="font-display text-5xl font-black leading-[.9] tracking-[-.05em] text-[#f4e9df]">Less<br /><i className="font-normal">noise.</i><br />More<br />meaning.</p>
                <p className="mt-5 max-w-[190px] text-[10px] leading-5 text-white/75">A visual identity expressed through typography, space and detail.</p>
              </div>
              <span className="absolute bottom-7 left-7 rounded-full border border-white/35 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-widest text-white/85">Concept direction</span>
            </article>
          </div>
        </section>

        <section id="standalone-graphics" className="scroll-mt-24 mt-24 border-t border-[#d9d2ca] pt-20 lg:mt-32 lg:pt-24">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <ScriptLabel>Single-post creative</ScriptLabel>
              <h3 className="mt-3 font-display text-3xl font-black tracking-tight text-[#252a26] sm:text-4xl">Graphic design collection</h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#6d716d]">
              Standalone designs across pet care, beauty, aesthetics, wellness and lifestyle. Select a collection to explore the visual work.
            </p>
          </div>

          {[
            {
              title: "Why dogs lick their paws",
              category: "Pet care education",
              files: [
                "Why dogs lick their paws.png",
                "Why dogs lick their paws (1).png",
                "Why dogs lick their paws (2).png",
                "Why dogs lick their paws (3).png",
                "Why dogs lick their paws (4).png",
                "Why dogs lick their paws (5).png",
                "Why dogs lick their paws (6).png",
                "Why dogs lick their paws_ (2).png",
                "Why dogs lick their paws_ (3).png",
                "Why dogs lick their paws_ (4).png",
                "Why dogs lick their paws_ (5).png",
                "Why dogs lick their paws_ (6).png",
              ],
            },
            {
              title: "Smile",
              category: "Beauty and lifestyle",
              files: [
                "smile.png",
                "smile (2).png",
                "smile (3).png",
                "smile (4).png",
                "smile (5).png",
                "smile (6).png",
                "smile (7).png",
                "smile (8).png",
                "smile (9).png",
                "smile (10).png",
                "smile (14).png",
                "smile (15).png",
              ],
            },
            {
              title: "Don't let your clinic's Instagram become a Ghost Town",
              category: "Aesthetic clinic content",
              files: [
                "Don't let your clinic's Instagram become a... GHOST TOWN..png",
                "Don't let your clinic's Instagram become a... GHOST TOWN. (1).png",
                "Don't let your clinic's Instagram become a... GHOST TOWN. (2).png",
                "Don't let your clinic's Instagram become a... GHOST TOWN. (5).png",
                "Don't let your clinic's Instagram become a... GHOST TOWN. (6).png",
                "Don't let your clinic's Instagram become a... GHOST TOWN. (7).png",
                "Don't let your clinic's Instagram become a... GHOST TOWN. (9).png",
                "Don't let your clinic's Instagram become a... GHOST TOWN. (10).png",
                "Don't let your clinic's Instagram become a... GHOST TOWN. (11).png",
                "Don't let your clinic's Instagram become a... GHOST TOWN. (12).png",
                "Don't let your clinic's Instagram become a... GHOST TOWN. (13).png",
              ],
            },
            {
              title: "Stays Beyond Routine",
              category: "Brand campaign",
              files: [
                "Stays Beyond Routine..png",
                "Stays Beyond Routine. (1).png",
                "Stays Beyond Routine. (2).png",
              ],
            },
            {
              title: "Product and lifestyle",
              category: "Lifestyle creative",
              files: ["Deep Burgundy Bouclé Nook 🤎 Rare Design Accent Chair.jpg"],
            },
          ].map((group) => (
            <div key={group.title} className="mt-12">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[.19em] text-[#a56e60]">{group.category}</p>
                  <h4 className="mt-1 font-display text-2xl font-bold text-[#252a26]">{group.title}</h4>
                </div>
                <span className="text-[10px] uppercase tracking-[.14em] text-[#888d86]">{group.files.length} designs</span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {group.files.map((file, index) => (
                  <Reveal key={file} delay={(index % 5) * 45}>
                    <figure className="overflow-hidden rounded-2xl border border-[#e8e1da] bg-white p-2 shadow-[0_10px_30px_-25px_rgba(30,35,31,.35)]">
                      <img
                        src={`/${encodeURIComponent(file)}`}
                        alt={`${group.title} graphic ${index + 1}`}
                        loading="lazy"
                        className="aspect-[4/5] w-full rounded-xl bg-[#f3eee9] object-contain transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section id="video-work" className="scroll-mt-24 mt-24 border-t border-[#d9d2ca] pt-20 lg:mt-32 lg:pt-24">
          <div className="grid gap-6 md:grid-cols-[1fr_.8fr] md:items-end">
            <div>
              <ScriptLabel>Short-form video</ScriptLabel>
              <h3 className="mt-3 font-display text-3xl font-black tracking-tight text-[#252a26] sm:text-4xl">Video work</h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#6d716d] md:justify-self-end">
              A selection of video content and edits. Use the built-in player controls to watch each piece.
            </p>
          </div>

          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Beauty in The East", file: "Beauty_in_The_East_2 (1) (1).mp4", category: "Beauty and lifestyle" },
              { name: "Botane", file: "botane vid.mp4", category: "Brand content" },
              { name: "Coffee", file: "coffee vid.mp4", category: "Food and beverage" },
              { name: "Dogs — Part 1", file: "dogs 1.mp4", category: "Pet care" },
              { name: "Dogs — Part 2", file: "dogs 2.mp4", category: "Pet care" },
              { name: "Haven & Hue", file: "Haven & Hue.mp4", category: "Home and lifestyle" },
              { name: "Video edit 01", file: "WhatsApp Video 2026-12-04 at 2.14.27 AM.mp4", category: "Short-form video" },
              { name: "Video edit 02", file: "WhatsApp Video 2026-12-04 at 2.14.35 AM.mp4", category: "Short-form video" },
            ].map((video, index) => (
              <Reveal key={video.file} delay={(index % 3) * 65}>
                <article className="overflow-hidden rounded-[1.5rem] border border-[#e8e1da] bg-white p-3 shadow-[0_12px_35px_-26px_rgba(30,35,31,.35)]">
                  <div className="overflow-hidden rounded-[1.1rem] bg-[#f3eee9]">
                    <video controls playsInline preload="metadata" className="aspect-[9/16] max-h-[520px] w-full object-contain" aria-label={video.name}>
                      <source src={`/${encodeURIComponent(video.file)}`} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  <div className="px-2 pb-2 pt-4">
                    <p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#a56e60]">{video.category}</p>
                    <h4 className="mt-1 font-display text-xl font-bold text-[#252a26]">{video.name}</h4>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="client-reviews" className="scroll-mt-24 mt-24 border-t border-[#d9d2ca] pt-20 lg:mt-32 lg:pt-24">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <ScriptLabel>Client feedback</ScriptLabel>
              <h3 className="mt-3 font-display text-3xl font-black tracking-tight text-[#252a26] sm:text-4xl">Words from clients</h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#6d716d]">
              A selection of client feedback from my Upwork profile.
            </p>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Screenshot 2026-12-21 113346.png",
              "Screenshot 2026-12-21 113430.png",
              "Screenshot 2026-12-21 113751.png",
            ].map((file, index) => (
              <Reveal key={file} delay={index * 75}>
                <figure className="overflow-hidden rounded-[1.5rem] border border-[#e8e1da] bg-white p-3 shadow-[0_12px_35px_-26px_rgba(30,35,31,.35)]">
                  <img
                    src={`/${encodeURIComponent(file)}`}
                    alt={`Upwork client review ${index + 1}`}
                    loading="lazy"
                    className="w-full rounded-xl object-contain"
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
