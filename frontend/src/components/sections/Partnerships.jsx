import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PARTNERS } from "../../data/site";

export default function Partnerships() {
  // Repeat list for marquee
  const looped = [...PARTNERS, ...PARTNERS];

  return (
    <section
      id="partnerships"
      data-testid="partnerships-section"
      className="relative py-24 md:py-32 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-end mb-14">
          <div className="col-span-12 lg:col-span-7">
            <div className="overline mb-5">07 — Partnerships</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              We deliver <em className="not-italic text-[hsl(195_60%_38%)]">together</em>.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed">
              SCAI partners across government, civil society, academia, the
              private sector, and EdTech — with the right partners for the
              right phase of each program.
            </p>
            <Link
              to="/partnerships"
              data-testid="partnerships-detail-link"
              className="inline-flex items-center gap-2 mt-5 text-foreground hover:text-[hsl(195_60%_38%)] transition-colors"
            >
              <span className="text-sm font-medium underline underline-offset-4">
                See all current partners
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Marquee strip */}
        <div className="marquee relative overflow-hidden border-y border-border py-8 mb-12">
          <div className="marquee-track flex gap-12 whitespace-nowrap">
            {looped.map((p, i) => (
              <div
                key={`${p.name}-${i}`}
                className="font-display text-2xl md:text-3xl text-foreground/45 hover:text-foreground transition-colors flex items-center gap-3"
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[hsl(195_60%_50%)]" />
                {p.name}
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        </div>

        {/* Detailed partners grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PARTNERS.slice(0, 8).map((p, i) => (
            <motion.div
              key={p.name}
              data-testid={`partner-${i}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className="bg-card border border-black/5 rounded-2xl p-6 hover:-translate-y-1 transition-transform"
            >
              <div className="text-xs uppercase tracking-[0.18em] text-[hsl(195_60%_38%)] font-semibold">
                {p.type}
              </div>
              <div className="mt-3 font-display text-xl tracking-tight leading-tight">
                {p.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
