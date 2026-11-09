# Esther's Strategy Studio

# Esther Joseph Portfolio Website — Lovable Build Prompt (Pink Version)

Build a single-page portfolio website for a social media strategist. Use React + TypeScript + Tailwind CSS + shadcn/ui. Fully mobile responsive, soft and girlish, generous white space, playful but tasteful. Subtle and performant animations only, nothing heavy or gimmicky.

## Brand Details

Name: Esther Joseph
Position: Social Media Strategist for Medical Aesthetic Clinics
Tagline: "Content and strategy that book out your calendar, not just fill your feed."

Colour palette (soft, playful, girlish):

- Cloud #FFFFFF, primary background
- Blush #FCE4EC, secondary background and cards
- Bubblegum #F8BBD0, soft pink pills and secondary buttons
- Rose #EC5E8A, primary accent, buttons, hover states, highlights
- Lavender #C8A2E0, secondary accent and soft touches
- Ink #1B1B1B, headings and dark contact and footer background
- Slate #4A4A4A, body text

Never introduce colours outside this palette.

Typography:

- "Archivo" (heavy and black weights) for large display headings
- "Caveat" for handwritten script section labels such as "A little about me", "Services", "Reviews"
- "Poppins" for all body text, clean, rounded and friendly

Style rules: no em dashes and no en dashes anywhere in the copy. British spelling throughout. Warm but professional, never salesy, no AI buzzwords or hype language. No bullet points inside flowing paragraph copy.

Use https://placehold.co/ for all images for now, correct aspect ratios per section. Real photos and portfolio graphics will be swapped in later, so structure the code so image sources are easy to find and replace.

## Girlish animation direction

Keep everything soft and light. Gentle fade and rise on scroll for each section. A soft pulsing pink and lavender ring behind the hero photo. A few slow floating hearts or sparkles drifting in the hero background at low opacity. Service cards get a Rose accent bar that slides in from the left on hover, plus a soft lift and shadow. Count-up animation on the stat boxes. A gentle heart touch on primary button hover. Subtle gradient shimmer across the hero background. No parallax overload, nothing that hurts load speed.

## Sections (in this order)

### 1. Fixed Navigation

Logo left: "Esther Joseph" in Archivo, with a small heart mark in Rose. Nav links right: Home, About, Services, Work, Process, Reviews. Rose "Book a Free Strategy Call" button linking to https://cal.com/esther-joseph/30-mins-social-media-strategy in a new tab. Nav starts transparent over the hero and becomes solid Cloud with a soft shadow on scroll.

### 2. Hero

Eyebrow label: "Social Media Strategist for Medical Aesthetic Clinics"

Headline: "Content and strategy that book out your calendar, not just fill your feed." Make "book out your calendar" a Rose coloured span with a subtle typewriter or reveal animation on load.

Subtext: "Hi, I'm Esther. I help solo-owned and co-owned aesthetic clinics turn their Instagram into a steady stream of booked consultations, without the guesswork."

Two buttons: "See My Work" that smooth-scrolls to the Work section, and "Book a Free Strategy Call" that opens the cal.com link in a new tab.

Right side: placeholder circular profile photo with a soft pulsing Rose and Bubblegum ring animation behind it, and a couple of slow floating hearts nearby at low opacity.

### 3. About

Left: placeholder profile photo in a rounded rectangle with a Moss-style dark Ink badge overlay: "Serving clinics across the UK, US, Canada, Australia and Europe"

Right: script label in Caveat "A little about me", heading "The person behind the strategy", then this bio (use exactly, split into short paragraphs):

I'm Esther Joseph, a Social Media Manager passionate about helping brands use social media with intention. I believe great content should build trust, strengthen brand positioning, and support real business growth.

My approach combines research, consumer psychology, and storytelling to create strategies that connect with the right audience and turn business goals into purposeful content.

While I work with businesses that value strategic marketing, I have a particular focus on medical aesthetic clinics, helping them communicate their expertise with clarity, build credibility, and create a stronger online presence.

Based in Lagos, Nigeria. Working with clinics everywhere.

One badge pill below the bio: "Medical Aesthetic Niche Specialist"

Three animated count-up stat boxes beneath:

- Clinics across 5 countries in active outreach
- 100% niche focus on medical aesthetics
- Full brand audits delivered with clear, actionable roadmaps

### 4. Services

Script label in Caveat: "Services"

Heading: "Everything your clinic needs to grow on social"

Sub: "Pick one, pick all, either way you're covered."

Three cards, each with an icon, title, description, and a Rose accent bar that slides in from the left on hover:

- Full Brand Audit. A deep look at your current presence, positioning, and content, with a clear roadmap for what to fix and what to build.
- Content Bible. Your clinic's full content system: pillars, voice, visual direction, and a ready-to-post calendar built around your ideal client.
- Ongoing Retainer. Consistent content, strategy, and support so your social media keeps working long after the audit ends.

### 5. My Work

Script label in Caveat: "My Work"

Heading: "A look at the content I create"

Sub: "Carousels, graphics, and content design pulled from real projects."

A responsive image gallery grid (4 to 6 placeholder slots) for carousel slides and graphic design work, not clinic-branded case study cards, since much of the portfolio spans other niches too. Each card has an image and one short caption below it, for example "Instagram carousel for a hair brand" or "Content design for a wellness brand". Structure the code so image sources and captions are clearly labelled and easy to swap out individually.

### 6. Process

Script label in Caveat: "The Process"

Heading: "How we'd work together"

Sub: "No fluff. Just a clear path from first call to booked-out calendar."

Four numbered steps, horizontal on desktop and stacked on mobile, with the number in soft Bubblegum:

1. Free Strategy Call. We talk through your clinic, your audience, and where the gaps are.
2. Audit and Plan. I review your current presence and map out what needs to change.
3. Build and Launch. Content strategy, calendar, and creative go live.
4. Grow and Refine. We track what's working and keep sharpening it.

### 7. Reviews

Script label in Caveat: "Reviews"

Heading: "What clinic owners are saying"

Sub: "Real words from the brands I've worked with."

A responsive row of three testimonial cards in Blush, each with a five-star Rose rating, a short quote, and a name and clinic line beneath. Use clearly marked placeholder quotes so real testimonials can be pasted in later, and keep the name and clinic fields easy to edit.

- "Placeholder testimonial. Replace with a real client quote." Client Name, Clinic Name
- "Placeholder testimonial. Replace with a real client quote." Client Name, Clinic Name
- "Placeholder testimonial. Replace with a real client quote." Client Name, Clinic Name

### 8. FAQ

Script label in Caveat: "FAQ"

Heading: "Questions clients usually ask"

An accessible accordion (shadcn/ui accordion), one question open by default. Use these:

- Do you only work with aesthetic clinics? I work with businesses that value strategic marketing, with a particular focus on medical aesthetic clinics, where I understand the niche best.
- Where are you based, and who do you work with? I'm based in Lagos, Nigeria, and work with clinics across the UK, US, Canada, Australia and Europe.
- What's included in a Content Bible? Your full content system: pillars, brand voice, visual direction and a ready-to-post calendar built around your ideal client.
- Do you offer ongoing support after the audit? Yes. The ongoing retainer keeps your content, strategy and support running so your social media keeps working over time.
- How do we get started? Book a free strategy call and we'll talk through your clinic, your audience and where the gaps are.

### 9. Contact

Dark Ink background section for contrast.

Script label in Caveat: "Let's Talk"

Heading: "Ready to book out your calendar?"

Body: "Whether you're a solo or co-owned clinic, let's have a real conversation about what's possible for your content."

Primary CTA button in Rose: "Book a Free Strategy Call" linking to https://cal.com/esther-joseph/30-mins-social-media-strategy

Secondary contact: estherjoseph.smm@gmail.com

Closing line in a large friendly script style: "Great content doesn't shout. It converts."

### 10. Footer

Dark Ink background, light text.

Brand: "Esther Joseph | Social Media Strategist"

Tagline: "Content and strategy that book out your calendar."

Links: Instagram, LinkedIn, Email

Copyright: "© 2026 Esther Joseph. All rights reserved."

## Technical Requirements

- Semantic HTML and accessible markup, proper heading hierarchy, alt text placeholders, visible focus states
- Smooth-scroll navigation between sections
- Mobile-first responsive breakpoints
- Fast load, no unnecessary heavy libraries
- Clean, componentised code, one component per section, so individual sections are easy to edit later
- Google Fonts for Archivo, Caveat and Poppins

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://strategy-esther.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0ceaa7a1-3daf-4944-b36d-4dd8501fe722).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
