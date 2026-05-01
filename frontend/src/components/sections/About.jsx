import { motion } from "framer-motion";
import { ABOUT, IMAGES } from "../../data/site";

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-32 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <div className="overline mb-5">01 — About the organization</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              An evidence-based, climate-resilient <em className="not-italic text-[hsl(195_60%_38%)]">Africa</em>.
            </h2>
            <div className="mt-8 rounded-3xl overflow-hidden border border-black/5">
              <img
                src={IMAGES.about}
                alt="SCAI team in a co-design session with ministry and community partners"
                className="w-full h-72 lg:h-96 object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:pl-10">
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
              {ABOUT.mission}
            </p>
            <p className="mt-6 text-base md:text-lg text-foreground/65 leading-relaxed">
              <span className="font-display italic text-foreground/90">Our vision — </span>
              {ABOUT.vision}
            </p>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
              {ABOUT.pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="bg-card p-7"
                  data-testid={`about-pillar-${i}`}
                >
                  <div className="font-display text-3xl text-[hsl(170_50%_28%)]">
                    0{i + 1}
                  </div>
                  <h3 className="mt-3 font-display text-2xl tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                    {p.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
