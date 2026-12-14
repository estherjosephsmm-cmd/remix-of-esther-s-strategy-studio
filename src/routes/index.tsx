import { createFileRoute } from "@tanstack/react-router";

import { Navigation } from "@/components/site/Navigation";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Introduction } from "@/components/site/Introduction";
import { Services } from "@/components/site/Services";
import { Pricing } from "@/components/site/Pricing";
import { Work } from "@/components/site/Work";
import { Process } from "@/components/site/Process";
import { Reviews } from "@/components/site/Reviews";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

const TITLE = "Esther Joseph | Social Media Strategist for Aesthetic Clinics";
const DESCRIPTION =
  "Esther Joseph is a social media strategist for medical aesthetic clinics, creating content and strategy that book out your calendar, not just fill your feed.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-cloud">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Introduction />
        <Services />
        <Pricing />
        <Work />
        <Process />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
