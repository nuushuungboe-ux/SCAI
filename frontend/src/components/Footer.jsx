import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ORG, NAV_LINKS } from "../data/site";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-primary text-primary-foreground mt-32 grain"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2 mb-6">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary-foreground text-primary">
              <Leaf className="w-4 h-4" strokeWidth={1.5} />
            </span>
            <span className="font-display text-2xl">{ORG.name}</span>
          </div>
          <p className="font-display text-3xl md:text-4xl leading-tight max-w-md">
            {ORG.tagline}
          </p>
          <p className="mt-6 text-primary-foreground/70 text-sm max-w-md leading-relaxed">
            An independent research and implementation institute working with
            communities at the front line of climate change since {ORG.founded}.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="overline text-primary-foreground/60 mb-5">
            Navigate
          </div>
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`/#${l.id}`}
                  data-testid={`footer-nav-${l.id}`}
                  className="text-primary-foreground/85 hover:text-primary-foreground transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="overline text-primary-foreground/60 mb-5">
            Contact
          </div>
          <ul className="space-y-3 text-primary-foreground/85">
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-1 shrink-0" strokeWidth={1.5} />
              <a href={`mailto:${ORG.email}`} data-testid="footer-email">
                {ORG.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 mt-1 shrink-0" strokeWidth={1.5} />
              <span data-testid="footer-phone">{ORG.phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-1 shrink-0" strokeWidth={1.5} />
              <span data-testid="footer-address">{ORG.address}</span>
            </li>
          </ul>
          <div className="mt-8 flex gap-3">
            <Link
              to="/contact"
              data-testid="footer-contact-cta"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-primary-foreground text-primary text-sm font-medium hover:bg-primary-foreground/90 transition-colors"
            >
              Send us a message
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-primary-foreground/60">
          <span>© {new Date().getFullYear()} {ORG.name}. All rights reserved.</span>
          <span>Registered nonprofit · {ORG.hq}</span>
        </div>
      </div>
    </footer>
  );
}
