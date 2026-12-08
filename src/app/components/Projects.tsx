"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaExternalLinkAlt, FaGithub, FaRegFolder } from "react-icons/fa";
import { useLanguage, type Lang } from "../lib/i18n";

type Project = {
  title: string;
  description: Record<Lang, string>;
  techs: string[];
  github: string;
  demo?: string;
  featured?: boolean;
  badge?: "fullstack";
  image: string;
};

const projects: Project[] = [
  {
    title: "Cine-Busca",
    description: {
      pt: "Aplicação web para pesquisa e descoberta de filmes, com busca por título, exibição de detalhes e informações atualizadas a partir de uma API de filmes.",
      en: "Web application for searching and discovering movies, with title search, detail pages and up-to-date information fetched from a movie API.",
    },
    techs: ["React", "Next.js", "Tailwind CSS"],
    github: "https://github.com/Hfeijo06/cine-busca",
    demo: "https://cine-busca-gamma.vercel.app",
    featured: true,
    image: "/projects/cine-busca.webp",
  },
  {
    title: "Sistema de Gestão de Vendas",
    description: {
      pt: "Sistema completo desenvolvido como TCC para automatizar a operação de um depósito de água e gás: cadastro de clientes e produtos, controle de estoque em tempo real, vendas, entregas, autenticação de usuários e relatórios com exportação em PDF e Excel.",
      en: "Complete system built as a capstone project to automate the operation of a water and gas depot: customer and product registration, real-time stock control, sales, deliveries, user authentication and reports exportable to PDF and Excel.",
    },
    techs: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    github: "https://github.com/Hfeijo06/Sistema-TCC",
    badge: "fullstack",
    image: "/projects/sistema-vendas.webp",
  },
  {
    title: "Reviews Project",
    description: {
      pt: "Aplicação de página de reviews construída com React e Tailwind CSS no front-end e Node.js no back-end, utilizando Vite como build tool e ESLint para qualidade de código.",
      en: "Reviews page application built with React and Tailwind CSS on the front-end and Node.js on the back-end, using Vite as the build tool and ESLint for code quality.",
    },
    techs: ["React", "Tailwind CSS", "Node.js", "Vite"],
    github: "https://github.com/Hfeijo06/Reviews-Project",
    image: "/projects/reviews-project.webp",
  },
  {
    title: "Music Player",
    description: {
      pt: "Front-end de um player de música construído com HTML e CSS puros, com foco em fidelidade de layout e estilização de componentes de interface.",
      en: "Music player front-end built with plain HTML and CSS, focused on layout fidelity and interface component styling.",
    },
    techs: ["HTML5", "CSS3"],
    github: "https://github.com/Hfeijo06/Music-Player",
    image: "/projects/music-player.webp",
  },
];

export const Projects = () => {
  const { t, lang } = useLanguage();
  const p = t.projects;

  return (
    <section className="py-24 px-6 max-w-6xl min-h-screen mx-auto" id="projects">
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
            {p.label}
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
          {p.titleA}
          <span className="text-brand-primary">{p.titleB}</span>
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            className={`group relative flex flex-col p-8 rounded-2xl border bg-background-secondary/30 backdrop-blur-sm hover:border-brand-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-brand-primary/10 hover:-translate-y-1 ${
              project.featured
                ? "md:col-span-2 lg:col-span-3 border-brand-primary/40"
                : "border-border/50 md:last:col-span-2 lg:last:col-span-1"
            }`}
          >
            <div
              className={`relative -mx-8 -mt-8 mb-6 overflow-hidden rounded-t-2xl border-b border-border/50 bg-background-accent ${
                project.featured ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[16/10]"
              }`}
            >
              <Image
                src={project.image}
                alt={`${p.screenshotOf} ${project.title}`}
                fill
                unoptimized
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-4">
                <div className="text-brand-primary">
                  <FaRegFolder size={32} strokeWidth={1} />
                </div>
                {(project.featured || project.badge) && (
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-primary border border-brand-primary/40 px-2 py-1 rounded-full">
                    {project.featured ? p.featured : p.fullstack}
                  </span>
                )}
              </div>
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-brand-primary transition-all hover:scale-110"
                  title={p.viewCode}
                  aria-label={`${p.codeOf} ${project.title} ${p.onGithub}`}
                >
                  <FaGithub size={22} />
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-brand-primary transition-all hover:scale-110"
                    title={p.liveDemo}
                    aria-label={`${p.demoOf} ${project.title}`}
                  >
                    <FaExternalLinkAlt size={20} />
                  </a>
                )}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-text-heading tracking-tight group-hover:text-brand-primary transition-colors mb-4">
              {project.title}
            </h3>

            <p className="text-text-secondary font-light leading-relaxed mb-6 flex-grow">
              {project.description[lang]}
            </p>

            <div className="flex flex-wrap gap-3">
              {project.techs.map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] font-mono uppercase tracking-widest text-text-secondary border border-border px-2 py-1 rounded group-hover:border-brand-primary/30 group-hover:text-text-primary transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-16 flex justify-center"
      >
        <a
          href="https://github.com/Hfeijo06?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-mono text-brand-primary border-b border-brand-primary pb-1 hover:border-text-heading hover:text-text-heading transition-all"
        >
          {p.more}
        </a>
      </motion.div>
    </section>
  );
};
