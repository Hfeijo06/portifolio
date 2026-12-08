"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "../lib/i18n";

// Mesma ordem dos itens em i18n (jobs / studies).
const jobLogos = ["/logos/avt.webp", "/logos/goodyear.webp"];
const studyLogos = [
  "/logos/unisal.webp",
  "/logos/senai.svg",
  "/logos/politec.webp",
];

const LogoTile = ({ src, name }: { src: string; name: string }) => (
  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm">
    <Image
      src={src}
      alt={`Logo ${name}`}
      fill
      unoptimized
      sizes="80px"
      className="object-contain p-2"
    />
  </div>
);

export const Experience = () => {
  const { t } = useLanguage();
  const { experience: ex } = t;

  return (
    <section
      className="relative py-24 px-6 max-w-5xl mx-auto"
      id="experience"
    >
      <div className="flex flex-col items-center mb-16 space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-[1px] bg-brand-primary" />
          <span className="text-brand-primary font-mono text-sm tracking-widest uppercase">
            {ex.label}
          </span>
          <div className="w-8 h-[1px] bg-brand-primary" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-text-heading tracking-tight"
        >
          {ex.titleA}
          <span className="text-brand-primary">{ex.titleB}</span>
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-3">
          <h3 className="text-xs text-text-secondary uppercase tracking-[0.2em] mb-8 font-semibold">
            {ex.work}
          </h3>
          <ol className="relative border-l border-border/60 space-y-10 ml-2">
            {ex.jobs.map((job, i) => (
              <motion.li
                key={job.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="pl-8 relative"
              >
                <span className="absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full bg-brand-primary" />
                <div className="flex items-center gap-4 mb-4">
                  <LogoTile src={jobLogos[i]} name={job.company} />
                  <div>
                    <p className="text-xs font-mono text-brand-primary uppercase tracking-widest">
                      {job.period}
                    </p>
                    <h4 className="text-xl font-bold text-text-heading mt-1">
                      {job.role}
                    </h4>
                    <p className="text-text-secondary">{job.company}</p>
                  </div>
                </div>
                <ul className="space-y-2 text-text-secondary font-light leading-relaxed list-disc pl-4 marker:text-brand-primary">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-xs text-text-secondary uppercase tracking-[0.2em] mb-8 font-semibold">
            {ex.education}
          </h3>
          <ul className="space-y-6">
            {ex.studies.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 p-5 rounded-2xl border border-border/50 bg-background-secondary/30"
              >
                <LogoTile src={studyLogos[i]} name={s.place} />
                <div className="min-w-0">
                  <p className="text-xs font-mono text-brand-primary uppercase tracking-widest">
                    {s.period}
                  </p>
                  <h4 className="font-bold text-text-heading mt-1">
                    {s.title}
                  </h4>
                  <p className="text-text-secondary text-sm">{s.place}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
