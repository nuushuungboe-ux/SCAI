import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { IMPACT_METRICS, IMPACT_OUTCOMES } from "../../data/site";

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
              What we expect <em className="not-italic text-[hsl(11_41%_42%)]">to leave behind</em>.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:pl-10 self-end">
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed">
              Impact is the difference between intervention and abandonment.
              We measure ours over decades, not press cycles — and we report
              it back to the communities first.
            </p>
          </div>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-3xl overflow-hidden border border-border">
          {IMPACT_METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              data-testid={`impact-metric-${i}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="bg-card p-7 md:p-8"
            >
              <div className="font-display text-4xl md:text-5xl lg:text-6xl text-[hsl(106_23%_28%)] tracking-tight">
                {m.value}
              </div>
              <div className="mt-3 text-xs uppercase tracking-[0.18em] text-foreground/60">
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Outcomes */}
        <div className="mt-16 grid grid-cols-12 gap-6 lg:gap-8">
          {IMPACT_OUTCOMES.map((o, i) => (
            <motion.div
              key={o.title}
              data-testid={`impact-outcome-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="col-span-12 md:col-span-4 bg-card border border-black/5 rounded-2xl p-8 hover:-translate-y-1 transition-transform"
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[hsl(106_23%_33%)] text-primary-foreground mb-5">
                <TrendingUp className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl tracking-tight">
                {o.title}
              </h3>
              <p className="mt-3 text-foreground/70 leading-relaxed">{o.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
