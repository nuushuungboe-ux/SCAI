import { motion } from "framer-motion";
import { Microscope, Share2, GraduationCap, Megaphone } from "lucide-react";
import { IMPACT_OUTCOMES } from "../../data/site";

const ICONS = [Microscope, Share2, GraduationCap, Megaphone];

export default function Impact() {
  return (
    <section
      id="impact"
      data-testid="impact-section"
      className="relative py-24 md:py-32 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 mb-14">
          <div className="col-span-12 lg:col-span-6">
            <div className="overline mb-5">03 — Expected impact</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              Translating research into <em className="not-italic text-[hsl(195_60%_38%)]">measurable action</em>.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:pl-10 self-end">
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed">
              SCAI aims to deliver significant, lasting impacts aligned with the
              SDGs by translating research, advocacy, and public-policy support
              into concrete, measurable action — to harness climate-smart
              action across Africa.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-5 lg:gap-6">
          {IMPACT_OUTCOMES.map((o, i) => {
            const Icon = ICONS[i] || Microscope;
            return (
              <motion.div
                key={o.title}
                data-testid={`impact-outcome-${i}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="col-span-12 sm:col-span-6 lg:col-span-3 bg-card border border-black/5 rounded-2xl p-7 md:p-8 hover:-translate-y-1 transition-transform"
              >
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[hsl(170_50%_28%)] text-primary-foreground mb-5">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div className="font-display text-2xl tracking-tight leading-tight">
                  {o.title}
                </div>
                <p className="mt-3 text-foreground/70 leading-relaxed text-sm md:text-base">
                  {o.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
