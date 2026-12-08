"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "../lib/i18n";

const technologies = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "PHP",
  "MySQL",
  "Framer Motion",
  "Zeev (low-code)",
];

export const About = () => {
  const { t } = useLanguage();

  return (
    <section
      className="relative flex items-center justify-center min-h-screen py-24 px-6 bg-background-primary overflow-hidden"
      id="about"
    >
      <div className="max-w-5xl w-full mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row gap-16 items-center"
        >
          <motion.div
            className="w-full md:w-2/5 flex justify-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="relative group">
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-brand-primary/30 rounded-2xl transition-all duration-500 group-hover:-bottom-2 group-hover:-right-2" />

              <div className="relative w-72 h-72 md:w-80 md:h-96 overflow-hidden rounded-2xl bg-background-secondary border border-border">
                <Image
                  src="/me.jpg"
                  alt={t.about.photoAlt}
                  fill
                  sizes="(min-width: 768px) 320px, 288px"
                  className="object-cover transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-primary/40 to-transparent" />
              </div>
            </div>
          </motion.div>

          <div className="w-full md:w-3/5 space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-[1px] bg-brand-primary" />
                <span className="text-brand-primary font-mono text-sm tracking-widest uppercase">
                  {t.about.label}
                </span>
              </motion.div>

              <motion.h2
                className="text-4xl md:text-5xl font-bold text-text-heading tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                {t.about.titleA}
                <span className="text-brand-primary">{t.about.titleB}</span>
              </motion.h2>
            </div>

            <motion.div
              className="space-y-4 text-text-primary text-lg leading-relaxed font-light"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p>
                {t.about.p1a}
                <span className="text-text-heading font-medium">
                  {t.about.p1b}
                </span>
                {t.about.p1c}
              </p>
              <p>{t.about.p2}</p>
            </motion.div>

            <motion.div
              className="pt-6 border-t border-border/50"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-xs text-text-secondary uppercase tracking-[0.2em] mb-6 font-semibold">
                {t.about.arsenal}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {technologies.map((tech) => (
                  <motion.div
                    key={tech}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-text-secondary hover:text-brand-primary transition-colors duration-300"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                    <span className="font-mono text-sm">{tech}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 opacity-[0.03] pointer-events-none select-none"
      >
        <p className="text-[20rem] font-bold leading-none translate-y-20 translate-x-20">
          ABOUT
        </p>
      </div>
    </section>
  );
};
