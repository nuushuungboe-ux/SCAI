import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { EVALUATION } from "../../data/site";

export default function Evaluation() {
  return (
    <section
      id="evaluation"
      data-testid="evaluation-section"
      className="relative py-24 md:py-32 bg-[hsl(39_28%_92%)] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 mb-14">
          <div className="col-span-12 lg:col-span-6">
            <div className="overline mb-5">06 — Evaluation</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              Measure, learn, <em className="not-italic text-[hsl(195_60%_38%)]">improve</em>.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:pl-10 self-end">
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed">
              {EVALUATION.intro}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-5 lg:gap-6">
          {EVALUATION.framework.map((f, i) => (
            <motion.div
              key={f.title}
              data-testid={`evaluation-pillar-${i}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="col-span-12 sm:col-span-6 lg:col-span-3 bg-card border border-black/5 rounded-2xl p-7 hover:-translate-y-1 transition-transform"
            >
              <CheckCircle2
                className="w-6 h-6 text-[hsl(170_50%_28%)]"
                strokeWidth={1.5}
              />
              <h3 className="mt-5 font-display text-xl md:text-2xl tracking-tight">
                {f.title}
              </h3>
              <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                {f.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-card border border-black/5 p-7 md:p-9 grid grid-cols-12 gap-6 items-center">
          <div className="col-span-12 md:col-span-8">
            <div className="overline mb-2">Public learning</div>
            <h3 className="font-display text-2xl md:text-3xl tracking-tight">
              Independent audits & external evaluations.
            </h3>
            <p className="mt-2 text-foreground/65 max-w-xl">
              For every multi-year program. With after-action reviews, annual
              learning briefs, and course corrections approved by steering
              committees.
            </p>
          </div>
          <div className="col-span-12 md:col-span-4 md:text-right">
            <a
              href="#contact"
              data-testid="evaluation-report-cta"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("contact");
                if (el && window.__lenis) window.__lenis.scrollTo(el, { offset: -80 });
                else el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center px-5 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium"
            >
              Request the latest report
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
