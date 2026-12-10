export const SERVICE_OPTIONS = [
  { value: "injectables", label: "Injectables and fillers" },
  { value: "skin", label: "Skin treatments" },
  { value: "hair", label: "Hair restoration or removal" },
  { value: "wellness", label: "Wellness and weight care" },
  { value: "other", label: "Another clinic service" },
] as const;

export const CHALLENGE_OPTIONS = [
  { value: "discoverability", label: "The right local people are not finding us" },
  { value: "enquiries", label: "People view our content, but few enquire" },
  { value: "booking", label: "Enquiries are not turning into consultations" },
  { value: "consistency", label: "We struggle to post consistently" },
] as const;

export const CADENCE_OPTIONS = [
  { value: "less-than-weekly", label: "Less than once a week" },
  { value: "one-to-two", label: "About 1–2 times a week" },
  { value: "three-or-more", label: "3 or more times a week" },
] as const;

export const SIGNAL_OPTIONS = [
  { value: "education", label: "Helpful education" },
  { value: "offers", label: "Offers and promotions" },
  { value: "proof", label: "Client stories or results" },
  { value: "behind-the-scenes", label: "Behind the scenes" },
  { value: "unsure", label: "I am not sure yet" },
] as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]["value"];

export type ClinicAuditAnswers = {
  service: OptionValue<typeof SERVICE_OPTIONS>;
  challenge: OptionValue<typeof CHALLENGE_OPTIONS>;
  cadence: OptionValue<typeof CADENCE_OPTIONS>;
  signal: OptionValue<typeof SIGNAL_OPTIONS>;
};

export type ClinicAuditPlanDay = {
  day: string;
  format: string;
  title: string;
  prompt: string;
};

export type ClinicAuditResult = {
  serviceLabel: string;
  challengeLabel: string;
  signalLabel: string;
  recommendationTitle: string;
  recommendation: string;
  cadenceNote: string;
  signalNote: string;
  plan: ClinicAuditPlanDay[];
};

const containsOption = <T extends readonly { value: string }[]>(
  options: T,
  value: string | undefined,
): value is OptionValue<T> =>
  value !== undefined && options.some((option) => option.value === value);

export function parseClinicAuditAnswers(
  input: Partial<Record<keyof ClinicAuditAnswers, string>>,
): ClinicAuditAnswers | null {
  if (
    !containsOption(SERVICE_OPTIONS, input.service) ||
    !containsOption(CHALLENGE_OPTIONS, input.challenge) ||
    !containsOption(CADENCE_OPTIONS, input.cadence) ||
    !containsOption(SIGNAL_OPTIONS, input.signal)
  ) {
    return null;
  }

  return {
    service: input.service,
    challenge: input.challenge,
    cadence: input.cadence,
    signal: input.signal,
  };
}

const CHALLENGE_GUIDANCE: Record<
  ClinicAuditAnswers["challenge"],
  { label: string; title: string; recommendation: (service: string) => string }
> = {
  discoverability: {
    label: "local discovery",
    title: "Make your service easier to find",
    recommendation: (service) =>
      `For ${service}, answer one specific question a local client might search for. Lead with their words, mention your area naturally, and finish with one clear invitation to learn about a consultation.`,
  },
  enquiries: {
    label: "turning views into enquiries",
    title: "Give interested viewers a clear next step",
    recommendation: (service) =>
      `Pair useful information about ${service} with who the consultation is for, what happens next, and one simple way to enquire. Keep the invitation easy to spot instead of stacking several calls to action.`,
  },
  booking: {
    label: "helping enquiries feel ready to book",
    title: "Make the consultation process feel clear",
    recommendation: (service) =>
      `Show what a consultation for ${service} involves, the questions your team can answer, and how someone can ask whether it may suit them. Clear expectations can reduce uncertainty without promising a particular outcome.`,
  },
  consistency: {
    label: "a steady posting rhythm",
    title: "Build a repeatable content rhythm",
    recommendation: (service) =>
      `Rotate three simple themes around ${service}: helpful education, the people and process behind the clinic, and consultation guidance. Rework one useful topic into a feed post and a few Story frames rather than starting from scratch each time.`,
  },
};

const CADENCE_NOTES: Record<ClinicAuditAnswers["cadence"], string> = {
  "less-than-weekly":
    "Use the seven prompts as a menu, not seven required feed posts. Start with two feed posts and turn the other ideas into light Story updates.",
  "one-to-two":
    "Keep your current one or two feed posts and use the remaining prompts as Stories, short FAQs, or saved ideas for the next week.",
  "three-or-more":
    "Keep your current rhythm sustainable. Mix in the Story prompts and make each feed post serve one clear purpose.",
};

function optionLabel<T extends readonly { value: string; label: string }[]>(
  options: T,
  value: T[number]["value"],
) {
  return options.find((option) => option.value === value)?.label ?? "";
}

export function buildClinicAuditResult(answers: ClinicAuditAnswers): ClinicAuditResult {
  const serviceLabel = optionLabel(SERVICE_OPTIONS, answers.service);
  const challenge = CHALLENGE_GUIDANCE[answers.challenge];
  const signalLabel = optionLabel(SIGNAL_OPTIONS, answers.signal);
  const signalNote =
    answers.signal === "unsure"
      ? "For the next few weeks, note which posts earn saves, replies, profile visits, and relevant enquiries. Use those signals to choose what to repeat."
      : `You said ${signalLabel.toLowerCase()} tends to resonate. Reuse that strength in one of this week's ideas, then compare saves, replies, and relevant enquiries.`;

  return {
    serviceLabel,
    challengeLabel: challenge.label,
    signalLabel,
    recommendationTitle: challenge.title,
    recommendation: challenge.recommendation(serviceLabel.toLowerCase()),
    cadenceNote: CADENCE_NOTES[answers.cadence],
    signalNote,
    plan: [
      {
        day: "Day 1",
        format: "Carousel or short video",
        title: `Answer one question about ${serviceLabel.toLowerCase()}`,
        prompt:
          "Choose a real question your team hears often. Give a clear, general answer and invite people to ask your qualified team about their own situation.",
      },
      {
        day: "Day 2",
        format: "Stories",
        title: "Introduce the people behind the care",
        prompt:
          "Share a friendly team introduction or a calm look around the clinic. Add a question sticker about what people would like explained.",
      },
      {
        day: "Day 3",
        format: "Feed post",
        title: "Explain what a consultation looks like",
        prompt:
          "Walk through the first step, the questions your team asks, and how someone can find out whether ${serviceLabel.toLowerCase()} is appropriate for them.",
      },
      {
        day: "Day 4",
        format: "Stories or FAQ",
        title: "Clear up one common misconception",
        prompt:
          "Use a question your team can answer accurately. Keep the explanation balanced, avoid guarantees, and point personal medical questions to a qualified clinician.",
      },
      {
        day: "Day 5",
        format: "Client story, with permission",
        title: "Share an authentic client perspective",
        prompt:
          "If you have written permission, share a real client quote or experience with context. Do not imply that one person's experience is typical or guaranteed.",
      },
      {
        day: "Day 6",
        format: "Behind the scenes",
        title: "Show one thoughtful part of your process",
        prompt:
          "Share a preparation detail, consultation space, or team routine that helps people understand the care experience without showing private client information.",
      },
      {
        day: "Day 7",
        format: "Feed post or Stories",
        title: "Make the next step easy to understand",
        prompt:
          "State who can contact the clinic, how to enquire about ${serviceLabel.toLowerCase()}, and what happens after they reach out. Use one direct, low-pressure call to action.",
      },
    ],
  };
}