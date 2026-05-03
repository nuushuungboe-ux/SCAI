import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { TEAM } from "../../data/site";

function FeaturedCard({ member, index, idx }) {
  const imageOnLeft = idx % 2 === 0;
  return (
    <motion.article
      data-testid={`team-featured-${idx}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-12 gap-0 bg-card border border-black/5 rounded-3xl overflow-hidden shadow-[0_20px_60px_-30px_rgba(15,40,40,0.25)]"
    >
      <div
        className={`col-span-12 md:col-span-5 relative ${
          imageOnLeft ? "md:order-1" : "md:order-2"
        }`}
      >
        <div className="aspect-[4/5] md:aspect-auto md:h-full w-full overflow-hidden bg-[hsl(195_35%_14%)]">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        </div>
      </div>
      <div
        className={`col-span-12 md:col-span-7 p-8 md:p-12 flex flex-col ${
          imageOnLeft ? "md:order-2" : "md:order-1"
        }`}
      >
        <div className="overline text-[hsl(195_60%_38%)] mb-3">
          {member.role}
        </div>
        <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05]">
          {member.name}
        </h3>
        <p className="mt-5 text-foreground/75 leading-relaxed text-base md:text-[17px]">
          {member.bio}
        </p>

        {member.credentials && (
          <div className="mt-7 border-t border-border pt-6">
            <div className="overline mb-4 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" strokeWidth={1.5} />
              Credentials
            </div>
            <ul className="space-y-2">
              {member.credentials.map((c) => (
                <li
                  key={c}
                  className="text-sm text-foreground/75 leading-relaxed flex gap-3"
                >
                  <span className="mt-2 inline-block w-1.5 h-1.5 shrink-0 rounded-full bg-[hsl(170_50%_28%)]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Team() {
  const featured = TEAM.filter((m) => m.credentials && !m.placeholder && !m.hidden);
  const placeholders = TEAM.filter((m) => (!m.credentials || m.placeholder) && !m.hidden);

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
              The people <em className="not-italic text-[hsl(195_60%_38%)]">leading</em> the work.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed">
              A team of researchers, policy advisors, and practitioners working
              at the intersection of evidence, community, and climate action.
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

        {/* Featured profiles (alternating image sides) */}
        <div className="space-y-10 mb-12">
          {featured.map((m, idx) => (
            <FeaturedCard key={m.name} member={m} index={idx} idx={idx} />
          ))}
        </div>

        {/* Remaining placeholder roles */}
        {placeholders.length > 0 && (
          <div className="grid grid-cols-12 gap-5 lg:gap-6">
            {placeholders.map((m, i) => (
              <motion.article
                key={m.name}
                data-testid={`team-member-${i}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="col-span-12 sm:col-span-6 lg:col-span-4 bg-card border border-black/5 rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform"
              >
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[15%] group-hover:grayscale-0"
                    loading="lazy"
                  />
                  {m.placeholder && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] bg-background/85 backdrop-blur text-foreground/70 border border-black/5">
                      Profile coming soon
                    </span>
                  )}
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
        )}
      </div>
    </section>
  );
}
