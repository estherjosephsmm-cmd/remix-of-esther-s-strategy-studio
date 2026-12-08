# Clinic Content-to-Consultation Audit

## Goal
Give aesthetic clinic owners a quick, useful self-assessment that demonstrates Esther’s strategy and leads naturally to a free strategy call.

## Experience
- Add a shareable `/clinic-audit` page with its own search and social metadata, plus clear links from the portfolio navigation and homepage.
- Use a short set of guided choices to surface one practical content recommendation. Describe the result as a self-assessment, not a live Instagram audit or a promise of bookings.
- End with a personalized, immediately available 7-day clinic content plan as the freebie. Visitors can read it on screen and download it without giving an email address or signing up.
- Include a direct booking-call link and a way to restart the audit.

## Technical details
- Keep quiz answers and recommendation logic in the browser; collect no personal data and add no backend.
- Use fixed, validated choices and render generated plan text as normal React content; create the downloadable plan locally.
- Follow the existing site tokens and shadcn controls, add route-specific metadata, and record the route/logic structure in `AGENTS.md`.
- Verify a complete quiz, the recommendation, the downloadable plan, mobile layout, and the booking link.