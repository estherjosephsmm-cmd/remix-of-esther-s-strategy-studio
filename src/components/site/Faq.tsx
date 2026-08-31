import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal, ScriptLabel } from "./shared";

const FAQS = [
  {
    question: "Do you only work with aesthetic clinics?",
    answer:
      "I work with businesses that value strategic marketing, with a particular focus on medical aesthetic clinics, where I understand the niche best.",
  },
  {
    question: "Where are you based, and who do you work with?",
    answer:
      "I'm based in Lagos, Nigeria, and work with clinics across the UK, US, Canada, Australia and Europe.",
  },
  {
    question: "What's included in a Content Bible?",
    answer:
      "Your full content system: pillars, brand voice, visual direction and a ready-to-post calendar built around your ideal client.",
  },
  {
    question: "Do you offer ongoing support after the audit?",
    answer:
      "Yes. The ongoing retainer keeps your content, strategy and support running so your social media keeps working over time.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free strategy call and we'll talk through your clinic, your audience and where the gaps are.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-blush/50 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <ScriptLabel>FAQ</ScriptLabel>
          <h2 className="mt-3 font-display text-3xl leading-tight font-black tracking-tight text-balance sm:text-4xl">
            Questions clients usually ask
          </h2>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${index}`}
                className="rounded-2xl border-0 bg-cloud px-6"
              >
                <AccordionTrigger className="text-left font-display text-base font-bold text-ink hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-slate">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
