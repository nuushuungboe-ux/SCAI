import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ACTIVITIES, IMAGES } from "../../data/site";

export default function Activities() {
  return (
    <section
      id="activities"
      data-testid="activities-section"
      className="relative py-24 md:py-32 bg-[hsl(39_28%_92%)] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-end mb-14 md:mb-20">
          <div className="col-span-12 lg:col-span-7">
            <div className="overline mb-5">02 — Activities</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              Six programs, one shared <em className="not-italic text-[hsl(195_60%_38%)]">throughline</em>.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed">
              SCAI's activities advance the SDGs through evidence-based policy,
              inclusive engagement, and technology-enabled learning — six
              programs, all grounded in measurable impact.
            </p>
            <Link
              to="/activities"
              data-testid="activities-detail-link"
              className="inline-flex items-center gap-2 mt-5 text-foreground hover:text-[hsl(195_60%_38%)] transition-colors"
            >
              <span className="text-sm font-medium underline underline-offset-4">
                Read the full programs page
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.07 } },
          }}
          className="grid grid-cols-12 gap-5 lg:gap-6 auto-rows-fr"
        >
          {ACTIVITIES.map((a, i) => {
            // Asymmetric spans
            const spans = [
              "col-span-12 md:col-span-7",
              "col-span-12 md:col-span-5",
              "col-span-12 md:col-span-5",
              "col-span-12 md:col-span-4",
              "col-span-12 md:col-span-3",
              "col-span-12 md:col-span-12 lg:col-span-12",
            ];
            const isFeature = i === 0;
            return (
              <motion.article
                key={a.code}
                data-testid={`activity-card-${a.code}`}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.55 }}
                className={`${spans[i]} group relative bg-card rounded-2xl border border-black/5 p-7 md:p-8 hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_20px_50px_-25px_rgba(40,60,30,0.25)] flex flex-col`}
              >
                {isFeature && (
                  <div className="relative -m-7 -mt-7 mb-6 md:-m-8 md:mb-7 rounded-t-2xl overflow-hidden h-56 md:h-64">
                    <img
                      src={IMAGES.activities1}
                      alt={a.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                )}
                <div className="flex items-start justify-between gap-4">
                  <div className="font-display text-3xl text-[hsl(170_50%_28%)]">
                    {a.code}
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-[hsl(195_60%_38%)] group-hover:rotate-12 transition-all" />
                </div>
                <h3 className="mt-4 font-display text-2xl md:text-3xl tracking-tight leading-tight">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-foreground/70 leading-relaxed">
                  {a.summary}
                </p>
                <div className="mt-auto pt-5 flex flex-wrap gap-2">
                  {a.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full bg-[hsl(39_25%_85%)] text-foreground/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
