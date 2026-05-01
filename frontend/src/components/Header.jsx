import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Leaf, Facebook, Linkedin, Youtube } from "lucide-react";
import { Button } from "../components/ui/button";
import { NAV_LINKS, ORG } from "../data/site";

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -80, duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    if (onHome) {
      scrollToId(id);
    } else {
      navigate(`/#${id}`);
      setTimeout(() => scrollToId(id), 60);
    }
  };

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-background/80 border-b border-black/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-6">
        <Link
          to="/"
          data-testid="brand-logo-link"
          className="flex items-center gap-2.5 group shrink-0"
          onClick={() => window.__lenis?.scrollTo(0, { duration: 0.8 })}
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-primary-foreground">
            <Leaf className="w-4 h-4" strokeWidth={1.5} />
          </span>
          <div className="leading-none">
            <div className="font-display text-xl tracking-tight text-foreground">
              {ORG.short}
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-foreground/55 mt-0.5 hidden sm:block">
              {ORG.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" data-testid="primary-nav">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-link-${l.id}`}
              onClick={() => handleNav(l.id)}
              className="px-3 py-2 text-sm whitespace-nowrap text-foreground/80 hover:text-foreground transition-colors relative group"
            >
              {l.label}
              <span className="absolute left-3 right-3 -bottom-0.5 h-px bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden xl:flex items-center gap-1 mr-2">
            <a
              href={ORG.socials.facebook}
              target="_blank"
              rel="noreferrer"
              data-testid="header-social-facebook"
              aria-label="Facebook"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full text-foreground/65 hover:text-foreground hover:bg-foreground/5 transition-colors"
            >
              <Facebook className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href={ORG.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              data-testid="header-social-linkedin"
              aria-label="LinkedIn"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full text-foreground/65 hover:text-foreground hover:bg-foreground/5 transition-colors"
            >
              <Linkedin className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href={ORG.socials.youtube}
              target="_blank"
              rel="noreferrer"
              data-testid="header-social-youtube"
              aria-label="YouTube"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full text-foreground/65 hover:text-foreground hover:bg-foreground/5 transition-colors"
            >
              <Youtube className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
          <Button
            data-testid="header-donate-cta"
            asChild
            className="hidden md:inline-flex rounded-full bg-[hsl(11_41%_48%)] hover:bg-[hsl(11_41%_42%)] text-primary-foreground px-5"
          >
            <a href={ORG.donateUrl} onClick={(e) => { e.preventDefault(); handleNav("contact"); }}>
              Donate →
            </a>
          </Button>
          <button
            data-testid="mobile-menu-toggle"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-black/10 bg-card"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          data-testid="mobile-nav"
          className="lg:hidden border-t border-black/5 bg-background/95 backdrop-blur-xl"
        >
          <div className="px-6 py-4 grid grid-cols-2 gap-1">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                data-testid={`mobile-nav-link-${l.id}`}
                onClick={() => handleNav(l.id)}
                className="text-left py-2 text-sm text-foreground/80 hover:text-foreground"
              >
                {l.label}
              </button>
            ))}
            <Button
              data-testid="mobile-donate-cta"
              onClick={() => handleNav("contact")}
              className="col-span-2 mt-3 rounded-full bg-[hsl(11_41%_48%)] hover:bg-[hsl(11_41%_42%)] text-primary-foreground"
            >
              Donate →
            </Button>
            <div className="col-span-2 mt-3 flex items-center justify-center gap-2 pt-3 border-t border-black/5">
              <a href={ORG.socials.facebook} target="_blank" rel="noreferrer" className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-foreground/5">
                <Facebook className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a href={ORG.socials.linkedin} target="_blank" rel="noreferrer" className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-foreground/5">
                <Linkedin className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a href={ORG.socials.youtube} target="_blank" rel="noreferrer" className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-foreground/5">
                <Youtube className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
