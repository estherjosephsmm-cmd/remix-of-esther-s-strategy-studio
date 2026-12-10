import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Download, Heart, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  buildClinicAuditResult,
  CADENCE_OPTIONS,
  CHALLENGE_OPTIONS,
  parseClinicAuditAnswers,
  SERVICE_OPTIONS,
  SIGNAL_OPTIONS,
  type ClinicAuditAnswers,
  type ClinicAuditResult,
} from "@/lib/clinic-audit";
import { CAL_LINK } from "@/components/site/shared";

const TITLE = "Free Clinic Content-to-Consultation Audit | Esther Joseph";
const DESCRIPTION =
  "Take a quick, free self-assessment for your aesthetic clinic and get one practical content recommendation plus a downloadable 7-day content plan.";

const QUESTIONS = [
  {
    key: "service",
    title: "Which service would you most like more people to enquire about?",
    options: SERVICE_OPTIONS,
  },
  {
    key: "challenge",
    title: "Where does your content feel most stuck right now?",
    options: CHALLENGE_OPTIONS,
  },
  {
    key: "cadence",
    title: "How often are you sharing content at the moment?",
    options: CADENCE_OPTIONS,
  },
  {
    key: "signal",
    title: "What kind of content tends to get the strongest response?",
    options: SIGNAL_OPTIONS,
  },
] as const;

export const Route = createFileRoute("/clinic-audit")({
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
  component: ClinicAuditPage,
});

function downloadPlan(result: ClinicAuditResult) {
  const content = [
    "Esther Joseph | 7-Day Clinic Content Plan",
    `Focus service: ${result.serviceLabel}`,
    `Self-assessment focus: ${result.challengeLabel}`,
    "",
    "YOUR PRACTICAL RECOMMENDATION",
    result.recommendationTitle,
    result.recommendation,
    "",
    "YOUR 7-DAY CONTENT PLAN",
    result.cadenceNote,
    "",
    ...result.plan.flatMap((item) => [
      `${item.day} — ${item.format}: ${item.title}`,
      item.prompt,
      "",
    ]),
    "This is a self-assessment based on your answers, not a live Instagram audit or a promise of bookings.",
  ].join("\n");
  const file = new Blob([content], { type: "text/plain;charset=utf-8" });
  const fileUrl = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = fileUrl;
  link.download = "esther-joseph-7-day-clinic-content-plan.txt";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
}

function ClinicAuditPage() {
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<keyof ClinicAuditAnswers, string>>>({});

  const parsedAnswers = parseClinicAuditAnswers(answers);
  const result = parsedAnswers ? buildClinicAuditResult(parsedAnswers) : null;
  const question = QUESTIONS[step];
  const currentAnswer = question ? answers[question.key] : undefined;

  const restart = () => {
    setStarted(false);
    setCompleted(false);
    setStep(0);
    setAnswers({});
  };

  return (
    <div className="min-h-screen bg-cloud text-ink">
      <header className="border-b border-blush bg-cloud/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Link
            to="/"
            className="inline-flex min-w-0 items-center gap-2 font-display text-base font-black text-ink"
          >
            <Heart className="size-4 shrink-0 fill-rose text-rose" aria-hidden="true" />
            <span>Esther Joseph</span>
          </Link>
          <Button asChild variant="soft" size="sm">
            <a href={CAL_LINK} target="_blank" rel="noopener noreferrer">
              Book a free call
            </a>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 sm:py-16">
        {!started ? (
          <section className="mx-auto max-w-3xl py-4 sm:py-10">
            <p className="font-script text-3xl leading-none text-rose">A practical check-in</p>
            <h1 className="mt-3 max-w-2xl text-4xl leading-tight font-black text-balance sm:text-5xl">
              Clinic Content-to-Consultation Audit
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
              Answer four quick questions to find one useful content focus for your clinic. You’ll
              also get a practical 7-day content plan to read here or download for free.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button variant="hero" size="pill" onClick={() => setStarted(true)}>
                Start the free audit <ArrowRight aria-hidden="true" />
              </Button>
              <span className="text-sm text-slate">No email or sign-up required</span>
            </div>
            <p className="mt-10 max-w-2xl border-l-2 border-bubblegum pl-4 text-sm leading-relaxed text-slate">
              This is a self-assessment based on your answers, not a live Instagram audit or a
              promise of bookings.
            </p>
          </section>
        ) : completed && result ? (
          <section className="mx-auto max-w-3xl" aria-labelledby="result-title">
            <p className="font-script text-3xl leading-none text-rose">Your audit result</p>
            <h1 id="result-title" className="mt-3 text-4xl leading-tight font-black text-balance">
              A clearer content focus for {result.serviceLabel.toLowerCase()}
            </h1>
            <p className="mt-3 text-sm text-slate">
              Based on your answers: {result.challengeLabel} · strongest response from {result.signalLabel.toLowerCase()}
            </p>

            <section className="mt-8 rounded-md border-l-4 border-rose bg-blush p-5 sm:p-7">
              <p className="text-xs font-semibold tracking-wide text-rose uppercase">
                Your practical recommendation
              </p>
              <h2 className="mt-2 text-2xl leading-snug font-bold">{result.recommendationTitle}</h2>
              <p className="mt-3 leading-relaxed text-slate">{result.recommendation}</p>
              <p className="mt-4 border-t border-bubblegum pt-4 text-sm leading-relaxed text-slate">
                {result.signalNote}
              </p>
            </section>

            <section className="mt-10" aria-labelledby="plan-title">
              <p className="font-script text-3xl leading-none text-rose">Your free resource</p>
              <h2 id="plan-title" className="mt-2 text-3xl leading-tight font-black">
                7-day clinic content plan
              </h2>
              <p className="mt-3 leading-relaxed text-slate">{result.cadenceNote}</p>

              <ol className="mt-6 divide-y divide-blush border-y border-blush">
                {result.plan.map((item) => (
                  <li key={item.day} className="grid gap-2 py-5 sm:grid-cols-[5.5rem_1fr] sm:gap-5">
                    <span className="text-sm font-semibold text-rose">{item.day}</span>
                    <div>
                      <p className="text-xs font-medium text-slate">{item.format}</p>
                      <h3 className="mt-1 text-lg leading-snug font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate">{item.prompt}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button variant="outline" size="lg" onClick={() => downloadPlan(result)}>
                <Download aria-hidden="true" /> Download your free plan
              </Button>
              <Button asChild variant="hero" size="lg">
                <a href={CAL_LINK} target="_blank" rel="noopener noreferrer">
                  Book a free strategy call <Heart className="fill-current" aria-hidden="true" />
                </a>
              </Button>
            </div>
            <Button className="mt-4" variant="ghost" onClick={restart}>
              <RotateCcw aria-hidden="true" /> Start again
            </Button>
            <p className="mt-5 text-xs leading-relaxed text-slate">
              This self-assessment offers general content ideas based on your answers. It is not a
              live review of your Instagram account or a promise of bookings.
            </p>
          </section>
        ) : question ? (
          <section className="mx-auto max-w-3xl" aria-labelledby="question-title">
            <div className="mb-8">
              <p className="font-script text-3xl leading-none text-rose">Your clinic check-in</p>
              <div
                className="mt-5 flex gap-2"
                role="progressbar"
                aria-label={`Question ${step + 1} of ${QUESTIONS.length}`}
                aria-valuemin={1}
                aria-valuemax={QUESTIONS.length}
                aria-valuenow={step + 1}
              >
                {QUESTIONS.map((item, index) => (
                  <span
                    key={item.key}
                    className={`h-1.5 flex-1 rounded-full ${index <= step ? "bg-rose" : "bg-blush"}`}
                  />
                ))}
              </div>
              <p className="mt-3 text-xs font-medium text-slate">
                Question {step + 1} of {QUESTIONS.length}
              </p>
            </div>

            <h1 id="question-title" className="text-3xl leading-tight font-black text-balance sm:text-4xl">
              {question.title}
            </h1>
            <fieldset className="mt-6">
              <legend className="sr-only">Choose one answer</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {question.options.map((option) => {
                  const selected = currentAnswer === option.value;
                  return (
                    <Button
                      key={option.value}
                      type="button"
                      variant={selected ? "secondary" : "outline"}
                      className="h-auto min-h-14 w-full justify-start whitespace-normal px-4 py-3 text-left"
                      aria-pressed={selected}
                      onClick={() =>
                        setAnswers((previous) => ({
                          ...previous,
                          [question.key]: option.value,
                        }))
                      }
                    >
                      {option.label}
                    </Button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="ghost"
                disabled={step === 0}
                onClick={() => setStep((current) => Math.max(0, current - 1))}
              >
                <ArrowLeft aria-hidden="true" /> Back
              </Button>
              <Button
                variant="hero"
                disabled={!currentAnswer}
                onClick={() => {
                  if (step === QUESTIONS.length - 1) setCompleted(true);
                  else setStep((current) => current + 1);
                }}
              >
                {step === QUESTIONS.length - 1 ? "Show my recommendation" : "Next question"}
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
            <p className="mt-8 text-xs leading-relaxed text-slate">
              Your answers stay in this browser session. They are not sent to Esther or stored.
            </p>
          </section>
        ) : null}
      </main>
    </div>
  );
}