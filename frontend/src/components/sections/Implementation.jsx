import { motion } from "framer-motion";
import { IMPLEMENTATION_PHASES, IMAGES } from "../../data/site";

export default function Implementation() {
  return (
    <section
      id="implementation"
      data-testid="implementation-section"
      className="relative py-24 md:py-32 bg-[hsl(106_18%_18%)] text-[hsl(40_29%_94%)] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 mb-16">
          <div className="col-span-12 lg:col-span-7">
            <div className="overline text-[hsl(40_29%_94%)]/60 mb-5">
              04 — Implementation of projects & activities
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              A four-phase rhythm — <em className="not-italic text-[hsl(11_41%_70%)]">unhurried by design</em>.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 self-end">
            <p className="text-base md:text-lg text-[hsl(40_29%_94%)]/75 leading-relaxed">
              We resist the urge to scale before we understand. Each program
              moves through the same four phases, and any phase can send the
              work back to the one before it.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-5 lg:gap-6">
          {IMPLEMENTATION_PHASES.map((p, i) => (
            <motion.div
              key={p.phase}
              data-testid={`implementation-phase-${p.phase}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="col-span-12 md:col-span-6 lg:col-span-3 relative bg-[hsl(106_18%_22%)] border border-white/10 rounded-2xl p-7 hover:-translate-y-1 transition-transform"
            >
              <div className="font-display text-5xl text-[hsl(11_41%_70%)] tracking-tight">
                {p.phase}
              </div>
              <h3 className="mt-4 font-display text-2xl tracking-tight">
                {p.name}
              </h3>
              <p className="mt-3 text-sm text-[hsl(40_29%_94%)]/70 leading-relaxed">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footnote with image */}
        <div className="mt-16 grid grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="col-span-12 md:col-span-5 rounded-3xl overflow-hidden border border-white/10">
            <img
              src={IMAGES.activities2}
              alt="Researchers in the field"
              className="w-full h-72 md:h-80 object-cover"
              loading="lazy"
            />
          </div>
          <div className="col-span-12 md:col-span-7 md:pl-6">
            <div className="overline text-[hsl(40_29%_94%)]/60 mb-3">
              In the field
            </div>
            <p className="font-display text-2xl md:text-3xl leading-snug">
              "We will not begin a program in a community until we have spent
              real time simply showing up. The relationship is the
              intervention."
            </p>
            <div className="mt-4 text-sm text-[hsl(40_29%_94%)]/65">
              — Desmond Alugnoa, Director of Programs
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
