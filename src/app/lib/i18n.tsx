"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Lang = "pt" | "en";

const pt = {
  nav: {
    home: "Home",
    about: "Sobre",
    skills: "Skills",
    experience: "Experiência",
    projects: "Projetos",
    contact: "Contatos",
    cv: "CV",
    downloadCv: "Baixar CV",
    lightMode: "Modo Claro",
    darkMode: "Modo Escuro",
    toggleTheme: "Alternar tema",
    toggleMenu: "Abrir ou fechar menu",
    switchLang: "Mudar idioma para inglês",
    langShort: "EN",
  },
  hero: {
    available: "Disponível para estágio",
    hello: "Olá, eu sou ",
    titles: [
      "Desenvolvedor Full-Stack em formação",
      "Do back-end ao front-end",
      "Criador de Experiências Web",
    ],
    seeProjects: "Veja meus projetos",
    contactMe: "Entre em contato",
  },
  about: {
    label: "01. Sobre mim",
    titleA: "Transformando código em ",
    titleB: "arte digital.",
    p1a: "Olá! Sou o Henrique, um desenvolvedor full-stack focado no ecossistema ",
    p1b: "React & Next.js",
    p1c: ", com back-end em Node.js e PHP. Minha jornada é movida pela curiosidade de como as coisas funcionam sob o capô e pela paixão de criar sistemas que não apenas funcionam, mas encantam.",
    p2: "Acredito que um bom software é a ponte invisível entre a lógica complexa e a experiência humana. Por isso, cuido de toda a jornada: APIs, banco de dados, automação de processos e interfaces, com foco em performance, acessibilidade e, claro, um design impecável.",
    arsenal: "Meu Arsenal Tecnológico",
    photoAlt: "Foto de Henrique Feijó",
  },
  skills: {
    label: "02. Arsenal",
    titleA: "Tecnologias e ",
    titleB: "Ferramentas",
    subtitle:
      "Do banco de dados à interface: as ferramentas que uso para construir aplicações completas.",
  },
  experience: {
    label: "03. Trajetória",
    titleA: "Experiência e ",
    titleB: "Formação",
    work: "Experiência profissional",
    education: "Formação acadêmica",
    jobs: [
      {
        role: "Assistente de TI",
        company: "AVT Incorporadora",
        period: "jul. 2025 — Atualmente",
        bullets: [
          "Desenvolvo e mantenho aplicações low-code na plataforma Zeev, automatizando processos internos da empresa.",
          "Mapeei e reestruturei processos internos, reduzindo tempo e etapas manuais.",
          "Presto suporte técnico e manutenção em sistemas diversos, atendendo usuários e departamentos.",
        ],
      },
      {
        role: "Jovem Aprendiz em Elétrica",
        company: "Goodyear Brasil",
        period: "jan. 2023 — dez. 2024",
        bullets: [
          "Colaborei em equipe multidisciplinar no desenvolvimento e execução de projetos elétricos prediais e industriais.",
          "Realizei instalações elétricas seguindo normas técnicas e de segurança.",
          "Desenvolvi sistemas embarcados com circuitos integrados e Arduino, aplicando lógica de programação.",
        ],
      },
    ],
    studies: [
      {
        title: "Bacharelado em Engenharia de Computação",
        place: "Unisal",
        period: "fev. 2025 — dez. 2028 (5º semestre)",
      },
      {
        title: "CAI Eletricista de Manutenção em Eletroeletrônica",
        place: "SENAI",
        period: "jan. 2023 — dez. 2024",
      },
      {
        title: "Ensino Médio + Técnico em Informática",
        place: "Colégio Politec",
        period: "jan. 2022 — dez. 2024",
      },
    ],
  },
  projects: {
    label: "04. Portfólio",
    titleA: "Trabalhos em ",
    titleB: "Destaque",
    featured: "Em destaque",
    fullstack: "Full-stack",
    viewCode: "Ver Código",
    codeOf: "Código de",
    screenshotOf: "Captura de tela de",
    onGithub: "no GitHub",
    demoOf: "Demo de",
    liveDemo: "Ver demo",
    more: "Ver mais no GitHub",
  },
  contact: {
    label: "05. Contatos",
    titleA: "Vamos construir algo ",
    titleB: "memorável juntos.",
    availability: "Disponível para estágio e contratos CLT e PJ",
  },
  footer: {
    role: "Full-Stack Developer",
    rights: "Todos os direitos reservados.",
    top: "Voltar ao topo",
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

export type Dict = Widen<typeof pt>;

const en: Dict = {
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    cv: "CV",
    downloadCv: "Download CV",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
    toggleTheme: "Toggle theme",
    toggleMenu: "Toggle menu",
    switchLang: "Switch language to Portuguese",
    langShort: "PT",
  },
  hero: {
    available: "Available for internships",
    hello: "Hi, I'm ",
    titles: [
      "Full-Stack Developer in training",
      "From back-end to front-end",
      "Web Experience Builder",
    ],
    seeProjects: "See my projects",
    contactMe: "Get in touch",
  },
  about: {
    label: "01. About me",
    titleA: "Turning code into ",
    titleB: "digital art.",
    p1a: "Hi! I'm Henrique, a full-stack developer focused on the ",
    p1b: "React & Next.js",
    p1c: " ecosystem, with back-end work in Node.js and PHP. I'm driven by curiosity about how things work under the hood and by the passion for building systems that don't just work, but delight.",
    p2: "I believe good software is the invisible bridge between complex logic and human experience. That's why I care about the whole journey: APIs, databases, process automation and interfaces, with a focus on performance, accessibility and, of course, flawless design.",
    arsenal: "My Tech Arsenal",
    photoAlt: "Photo of Henrique Feijó",
  },
  skills: {
    label: "02. Arsenal",
    titleA: "Technologies & ",
    titleB: "Tools",
    subtitle:
      "From the database to the interface: the tools I use to build complete applications.",
  },
  experience: {
    label: "03. Journey",
    titleA: "Experience & ",
    titleB: "Education",
    work: "Work experience",
    education: "Education",
    jobs: [
      {
        role: "IT Assistant",
        company: "AVT Incorporadora",
        period: "Jul 2025 — Present",
        bullets: [
          "I build and maintain low-code applications on the Zeev platform, automating the company's internal processes.",
          "Mapped and restructured internal processes, cutting time and manual steps.",
          "Provide technical support and maintenance for various systems, assisting users and departments.",
        ],
      },
      {
        role: "Electrical Apprentice",
        company: "Goodyear Brasil",
        period: "Jan 2023 — Dec 2024",
        bullets: [
          "Worked in a multidisciplinary team on the development and execution of building and industrial electrical projects.",
          "Carried out electrical installations following technical and safety standards.",
          "Built embedded systems with integrated circuits and Arduino, applying programming logic.",
        ],
      },
    ],
    studies: [
      {
        title: "B.Sc. in Computer Engineering",
        place: "Unisal",
        period: "Feb 2025 — Dec 2028 (5th semester)",
      },
      {
        title: "Industrial Electronics Maintenance Electrician (CAI)",
        place: "SENAI",
        period: "Jan 2023 — Dec 2024",
      },
      {
        title: "High School + Technical Degree in Computing",
        place: "Colégio Politec",
        period: "Jan 2022 — Dec 2024",
      },
    ],
  },
  projects: {
    label: "04. Portfolio",
    titleA: "Featured ",
    titleB: "Work",
    featured: "Featured",
    fullstack: "Full-stack",
    viewCode: "View Code",
    codeOf: "Source code of",
    screenshotOf: "Screenshot of",
    onGithub: "on GitHub",
    demoOf: "Demo of",
    liveDemo: "Live Demo",
    more: "See more on GitHub",
  },
  contact: {
    label: "05. Contact",
    titleA: "Let's build something ",
    titleB: "memorable together.",
    availability: "Available for internships, full-time and contract roles",
  },
  footer: {
    role: "Full-Stack Developer",
    rights: "All rights reserved.",
    top: "Back to top",
  },
};

const dictionaries: Record<Lang, Dict> = { pt, en };

type LanguageContextValue = {
  lang: Lang;
  t: Dict;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "pt" || stored === "en") {
      setLangState(stored);
    } else if (navigator.language?.toLowerCase().startsWith("en")) {
      setLangState("en");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "pt" ? "en" : "pt");
  }, [lang, setLang]);

  const value = useMemo(
    () => ({ lang, t: dictionaries[lang], setLang, toggleLang }),
    [lang, setLang, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
