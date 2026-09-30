import { EMAIL } from "./shared";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/social_joeesther/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/esther-joseph-617b0a42b" },
  { label: "Email", href: `mailto:${EMAIL}` },
];

export function Footer() {
  return (
    <footer className="border-t border-slate/30 bg-ink py-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="min-w-0">
          <p className="font-display text-lg font-black tracking-tight text-cloud">
            Esther Joseph | Social Media Strategist
          </p>
          <p className="mt-2 text-sm text-bubblegum">
            Content and strategy that book out your calendar.
          </p>
        </div>

        <ul className="flex flex-wrap gap-6">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-sm text-bubblegum transition-colors hover:text-rose"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mx-auto mt-10 max-w-6xl px-5 text-xs text-bubblegum/70">
        © 2026 Esther Joseph. All rights reserved.
      </p>
    </footer>
  );
}
