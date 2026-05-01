import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { TEAM } from "../../data/site";

export default function Team() {
  return (
    <section
      id="team"
      data-testid="team-section"
      className="relative py-24 md:py-32 bg-[hsl(39_28%_92%)] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-end mb-14">
          <div className="col-span-12 lg:col-span-7">
            <div className="overline mb-5">08 — Team & staff</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              The people <em className="not-italic text-[hsl(195_60%_38%)]">behind</em> the work.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed">
              A team of researchers, practitioners, and field organisers — the
              majority of whom were born in the regions where we work.
            </p>
            <Link
              to="/team"
              data-testid="team-detail-link"
              className="inline-flex items-center gap-2 mt-5 text-foreground hover:text-[hsl(195_60%_38%)] transition-colors"
            >
              <span className="text-sm font-medium underline underline-offset-4">
                See the full team
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-5 lg:gap-6">
          {TEAM.map((m, i) => (
            <motion.article
              key={m.name}
              data-testid={`team-member-${i}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className="col-span-12 sm:col-span-6 lg:col-span-4 bg-card border border-black/5 rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[15%] group-hover:grayscale-0"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="overline text-[hsl(195_60%_38%)] mb-2">
                  {m.role}
                </div>
                <h3 className="font-display text-2xl tracking-tight">
                  {m.name}
                </h3>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                  {m.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
