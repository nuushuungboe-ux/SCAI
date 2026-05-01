import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "../ui/button";
import { ORG, IMAGES } from "../../data/site";

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-12 gap-6 lg:gap-10 items-end">
        <div className="col-span-12 lg:col-span-7 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="overline mb-6"
          >
            <span className="inline-block w-8 h-px bg-foreground/40 align-middle mr-3" />
            {ORG.tagline} · Est. {ORG.founded}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[0.98] tracking-tight font-medium text-foreground"
          >
            Leading the way<br />
            to a{" "}
            <span className="italic text-[hsl(11_41%_42%)]">greener</span>
            <br />
            future.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-8 max-w-xl text-base md:text-lg text-foreground/70 leading-relaxed"
          >
            {ORG.name} ({ORG.short}) is a youth-led non-profit promoting
            environmental sustainability and reducing the vulnerability of
            local communities to natural hazards and socio-economic risks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button
              data-testid="hero-explore-cta"
              onClick={() => scrollToId("activities")}
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-6 text-base"
            >
              Explore our work
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              data-testid="hero-donate-cta"
              onClick={() => scrollToId("contact")}
              className="rounded-full bg-[hsl(11_41%_48%)] hover:bg-[hsl(11_41%_42%)] text-primary-foreground px-6 py-6 text-base"
            >
              Donate →
            </Button>
            <Button
              data-testid="hero-contact-cta"
              variant="outline"
              onClick={() => scrollToId("contact")}
              className="rounded-full border-foreground/20 bg-transparent hover:bg-foreground/5 px-6 py-6 text-base"
            >
              Get in touch
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="col-span-12 lg:col-span-5 relative"
        >
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] max-h-[80vh] shadow-[0_30px_80px_-20px_rgba(40,60,30,0.25)] border border-black/5">
            <img
              src={IMAGES.hero}
              alt="Sustainable agriculture field with green crop rows"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-primary-foreground">
              <div className="overline text-primary-foreground/80 mb-2">
                Field site · Greater Accra
              </div>
              <div className="font-display text-2xl leading-tight">
                Community-led tree restoration entering its sixth season.
              </div>
            </div>
          </div>
          <div className="hidden lg:block absolute -left-10 -bottom-10 w-44 h-44 rounded-full bg-[hsl(11_41%_58%/0.18)] blur-2xl -z-10" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-16 md:mt-24 flex items-center gap-3 text-foreground/50">
        <ArrowDown className="w-4 h-4 animate-bounce" />
        <span className="text-xs uppercase tracking-[0.2em]">Scroll to explore</span>
      </div>
    </section>
  );
}
