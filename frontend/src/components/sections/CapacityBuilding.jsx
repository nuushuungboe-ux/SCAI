import { motion } from "framer-motion";
import { GraduationCap, Wrench, Users, Network, Share2 } from "lucide-react";
import { CAPACITY_TRACKS, IMAGES } from "../../data/site";

const ICONS = [GraduationCap, Wrench, Users, Network, Share2];

export default function CapacityBuilding() {
  return (
    <section
      id="capacity"
      data-testid="capacity-section"
      className="relative py-24 md:py-32 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-end mb-14">
          <div className="col-span-12 lg:col-span-7">
            <div className="overline mb-5">
              05 — Capacity building & technology transfer
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              Capacity that <em className="not-italic text-[hsl(195_60%_38%)]">stays</em>.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed">
              SCAI catalyzes positive change by promoting innovative solutions,
              fostering collaboration, and empowering communities — through
              institutional strengthening, technical training, and open
              technology transfer.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 lg:gap-8">
          <div className="col-span-12 lg:col-span-5 rounded-3xl overflow-hidden border border-black/5 self-start">
            <img
              src={IMAGES.capacity}
              alt="SCAI boardroom reviewing MRV dashboards and climate-data analytics"
              className="w-full h-[28rem] lg:h-[36rem] object-cover"
              loading="lazy"
            />
          </div>

          <div className="col-span-12 lg:col-span-7 grid grid-cols-1 gap-5">
            {CAPACITY_TRACKS.map((t, i) => {
              const Icon = ICONS[i] || GraduationCap;
              return (
                <motion.div
                  key={t.title}
                  data-testid={`capacity-track-${i}`}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  className="bg-card border border-black/5 rounded-2xl p-7 md:p-8 flex flex-col md:flex-row gap-6 hover:-translate-y-0.5 transition-transform"
                >
                  <div className="md:w-14 md:shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-[hsl(170_50%_28%)] text-primary-foreground inline-flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-2xl md:text-3xl tracking-tight">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-foreground/70 leading-relaxed">
                      {t.body}
                    </p>
                    <div className="mt-5 inline-flex items-center px-3.5 py-1.5 rounded-full bg-[hsl(39_25%_88%)] text-sm text-foreground/80">
                      {t.stat}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
