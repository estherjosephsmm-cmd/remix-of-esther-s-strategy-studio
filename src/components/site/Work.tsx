import { Reveal, ScriptLabel } from "./shared";

/**
 * Portfolio items. Swap `image` and `caption` individually as real work lands.
 */
const WORK_ITEMS = [
  {
    image: "https://placehold.co/900x1100/FCE4EC/EC5E8A?text=Carousel+01",
    alt: "Instagram carousel slides designed for a hair brand",
    caption: "Instagram carousel for a hair brand",
  },
  {
    image: "https://placehold.co/900x1100/F8BBD0/1B1B1B?text=Design+02",
    alt: "Content design layouts created for a wellness brand",
    caption: "Content design for a wellness brand",
  },
  {
    image: "https://placehold.co/900x1100/FCE4EC/C8A2E0?text=Carousel+03",
    alt: "Educational carousel designed for an aesthetic clinic",
    caption: "Educational carousel for an aesthetic clinic",
  },
  {
    image: "https://placehold.co/900x1100/F8BBD0/EC5E8A?text=Graphic+04",
    alt: "Promotional graphic set designed for a skincare brand",
    caption: "Promotional graphics for a skincare brand",
  },
  {
    image: "https://placehold.co/900x1100/FCE4EC/1B1B1B?text=Carousel+05",
    alt: "Story-led carousel designed for a beauty studio",
    caption: "Story-led carousel for a beauty studio",
  },
  {
    image: "https://placehold.co/900x1100/C8A2E0/FFFFFF?text=Design+06",
    alt: "Brand template set designed for a lifestyle brand",
    caption: "Brand template set for a lifestyle brand",
  },
];

export function Work() {
  return (
    <section id="work" className="bg-cloud py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <ScriptLabel>My Work</ScriptLabel>
          <h2 className="mt-3 font-display text-3xl leading-tight font-black tracking-tight text-balance sm:text-4xl">
            A look at the content I create
          </h2>
          <p className="mt-4 text-base text-slate">
            Carousels, graphics, and content design pulled from real projects.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORK_ITEMS.map((item, index) => (
            <Reveal as="li" key={item.caption} delay={(index % 3) * 120}>
              <figure className="group h-full">
                <div className="overflow-hidden rounded-3xl bg-blush">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={900}
                    height={1100}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-slate">{item.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
