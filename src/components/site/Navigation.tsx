import { useEffect, useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CAL_LINK } from "./shared";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Meet Esther", href: "#introduction" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Free Audit", href: "/clinic-audit" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-cloud shadow-soft" : "bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:flex lg:justify-between"
      >
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2 font-display text-lg font-black tracking-tight text-ink"
        >
          <Heart className="size-4 shrink-0 fill-rose text-rose" aria-hidden="true" />
          <span className="truncate">Esther Joseph</span>
        </a>

        <ul className="hidden items-center gap-3 xl:gap-5 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              {link.href === "/clinic-audit" ? (
                <Link
                  to="/clinic-audit"
                  className="text-sm font-medium text-slate transition-colors hover:text-rose"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  href={link.href}
                  className="text-sm font-medium text-slate transition-colors hover:text-rose"
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button asChild variant="hero" size="pill">
            <a href={CAL_LINK} target="_blank" rel="noopener noreferrer">
              Book a Free Strategy Call
              <Heart className="heart size-4 fill-current" aria-hidden="true" />
            </a>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-blush text-ink lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="bg-cloud px-5 pb-6 shadow-soft lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                {link.href === "/clinic-audit" ? (
                  <Link
                    to="/clinic-audit"
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate transition-colors hover:bg-blush hover:text-rose"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate transition-colors hover:bg-blush hover:text-rose"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <Button asChild variant="hero" size="pill" className="mt-4 w-full">
            <a href={CAL_LINK} target="_blank" rel="noopener noreferrer">
              Book a Free Strategy Call
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
