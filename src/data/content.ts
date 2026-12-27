// Single source for the site's text, in English and Spanish.
// Facts come from the v1 site and the CV. Do not add metrics that are not real.

export type Lang = "en" | "es";
export type Category = "backend" | "fullstack";

export const site = {
  name: "Tiziana Amicarella",
  url: "https://tizianaamica.com",
  email: "tizianaamicarella.tag@gmail.com",
  linkedin: "https://linkedin.com/in/tizianaamica",
  github: "https://github.com/tizianaamica",
  photo: "/tiziana-amicarella.jpg",
  photoSmall: "/tiziana-amicarella-600.webp",
  cv: {
    en: "/cv/tizianaamicarella-cv-en.pdf",
    es: "/cv/tizianaamicarella-cv-es.pdf",
  },
};

export const paths = {
  home: { en: "/", es: "/es/" },
  privacy: { en: "/privacy/", es: "/es/privacidad/" },
  project: (lang: Lang, slug: string) =>
    lang === "en" ? `/projects/${slug}/` : `/es/proyectos/${slug}/`,
};

export const ui = {
  en: {
    metaTitle: "Tiziana Amicarella | Backend & Full-Stack Developer (Node.js)",
    metaDescription:
      "Backend and full-stack developer in A Coruña (Spain). Node.js, TypeScript, NestJS and React. I modernize legacy systems without breaking what already works.",
    skip: "Skip to content",
    nav: { experience: "Experience", projects: "Projects", skills: "Tech stack", education: "Education", contact: "Contact" },
    role: "Backend & Full-Stack Developer (Node.js)",
    location: "A Coruña, Spain · On-site, hybrid or remote",
    available: "Available now",
    cardHint: "Backend · Full-stack · Node.js",
    headline: "I modernize legacy systems without breaking what already works.",
    intro:
      "Since 2021 I have built and maintained production software: a sports-activity platform, a digital label generator and an airline HR platform with more than 50 microservices. I move business logic from old code to Node.js/NestJS and React, with tests and up-to-date dependencies.",
    ctaExperience: "See my experience",
    ctaContact: "Let's talk",
    migration: {
      title: "What I do, in one diagram",
      before: "Before",
      after: "After",
      legacy: ["PL/SQL procedures", "Logic hidden in the database", "Hard to test"],
      modern: ["NestJS microservices", "React interfaces", "Jest tests · Snyk · CI/CD"],
    },
    experienceTitle: "Experience",
    experienceIntro:
      "The code is private, so each case explains the problem, what I did and the stack.",
    readCase: "Read the case:",
    projectsTitle: "Projects",
    projectsIntro:
      "Work I have done outside my jobs.",
    categories: { backend: "Backend", fullstack: "Full-stack" },
    skillsTitle: "Tech stack",
    educationTitle: "Education & certificates",
    educationCount: "1 university degree and 3 certificates",
    universityDegree: "University degree",
    greeting: "Hi, I'm Tiziana!",
    contactTitle: "Contact",
    contactEyebrow: "Let's work together",
    channels: { connect: "Connect", code: "View code", write: "Write" },
    contactIntro:
      "I am looking for a backend or full-stack role with Node.js and TypeScript. Write to me and I will answer soon.",
    downloadCv: "Download CV",
    cvEn: "CV in English",
    cvEs: "CV in Spanish",
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      captcha: "Prove you are human",
      result: "Result",
      consent: "I have read and accept the",
      privacy: "Privacy Policy",
      send: "Send message",
      sending: "Sending...",
      sent: "Message sent!",
      error: "Could not send. Email me at tizianaamicarella.tag@gmail.com",
      empty: "Please fill in your name and message.",
      wrongCaptcha: "The math result is incorrect.",
    },
    backToExperience: "Back to experience",
    backToProjects: "Back to projects",
    readProject: "See the project",
    problem: "The problem",
    whatIDid: "What I did",
    stack: "Stack",
    role_: "Role",
    company: "Company",
    period: "Dates",
    type: "Type",
    nextCase: "Next case",
    languages: "Languages",
    website: "Website",
    visitWebsite: "Visit website",
    comingSoon: "Coming soon",
    footer: "Built with Astro and Tailwind CSS. No tracking cookies.",
    switchLangLabel: "Ver en español",
  },
  es: {
    metaTitle: "Tiziana Amicarella | Desarrolladora Backend y Full-Stack (Node.js)",
    metaDescription:
      "Desarrolladora backend y full-stack en A Coruña. Node.js, TypeScript, NestJS y React. Modernizo sistemas legacy sin romper lo que ya funciona.",
    skip: "Saltar al contenido",
    nav: { experience: "Experiencia", projects: "Proyectos", skills: "Tecnologías", education: "Formación", contact: "Contacto" },
    role: "Desarrolladora Backend y Full-Stack (Node.js)",
    location: "A Coruña · Presencial, híbrido o remoto",
    available: "Disponible ya",
    cardHint: "Backend · Full-stack · Node.js",
    headline: "Modernizo sistemas legacy sin romper lo que ya funciona.",
    intro:
      "Desde 2021 desarrollo y mantengo software en producción: una plataforma de actividades deportivas, un generador de etiquetas digitales y una plataforma de RR. HH. de una aerolínea con más de 50 microservicios. Llevo la lógica de negocio de código antiguo a Node.js/NestJS y React, con tests y dependencias al día.",
    ctaExperience: "Ver mi experiencia",
    ctaContact: "Hablemos",
    migration: {
      title: "Lo que hago, en un diagrama",
      before: "Antes",
      after: "Después",
      legacy: ["Procedimientos PL/SQL", "Lógica escondida en la base de datos", "Difícil de probar"],
      modern: ["Microservicios NestJS", "Interfaces en React", "Tests Jest · Snyk · CI/CD"],
    },
    experienceTitle: "Experiencia",
    experienceIntro:
      "El código es privado, así que cada caso explica el problema, lo que hice y el stack.",
    readCase: "Ver caso:",
    projectsTitle: "Proyectos",
    projectsIntro:
      "Trabajos que he hecho fuera de mis empleos.",
    categories: { backend: "Backend", fullstack: "Full-stack" },
    skillsTitle: "Tecnologías",
    educationTitle: "Formación y certificados",
    educationCount: "1 carrera universitaria y 3 certificados",
    universityDegree: "Carrera universitaria",
    greeting: "¡Hola, soy Tiziana!",
    contactTitle: "Contacto",
    contactEyebrow: "Trabajemos juntos",
    channels: { connect: "Conectar", code: "Ver código", write: "Escribir" },
    contactIntro:
      "Busco un puesto backend o full-stack con Node.js y TypeScript. Escríbeme y te respondo pronto.",
    downloadCv: "Descargar CV",
    cvEn: "CV en inglés",
    cvEs: "CV en español",
    form: {
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      captcha: "Demuestra que eres humano",
      result: "Resultado",
      consent: "He leído y acepto la",
      privacy: "Política de Privacidad",
      send: "Enviar mensaje",
      sending: "Enviando...",
      sent: "¡Mensaje enviado!",
      error: "No se pudo enviar. Escríbeme a tizianaamicarella.tag@gmail.com",
      empty: "Escribe tu nombre y un mensaje.",
      wrongCaptcha: "El resultado matemático es incorrecto.",
    },
    backToExperience: "Volver a la experiencia",
    backToProjects: "Volver a los proyectos",
    readProject: "Ver el proyecto",
    problem: "El problema",
    whatIDid: "Lo que hice",
    stack: "Stack",
    role_: "Rol",
    company: "Empresa",
    period: "Fechas",
    type: "Tipo",
    nextCase: "Siguiente caso",
    languages: "Idiomas",
    website: "Web",
    visitWebsite: "Visitar la web",
    comingSoon: "Próximamente",
    footer: "Hecho con Astro y Tailwind CSS. Sin cookies de rastreo.",
    switchLangLabel: "View in English",
  },
} as const;

type L<T> = { en: T; es: T };

/** Same text in both languages, or one per language. */
export type Label = string | L<string>;
export const label = (x: Label, lang: Lang) => (typeof x === "string" ? x : x[lang]);

export interface Job {
  period: string;
  role: L<string>;
  company: string;
  summary: L<string>;
  stack: string[];
  caseSlug?: string;
}

export const experience: Job[] = [
  {
    period: "2024 – 2026",
    role: { en: "Full Stack Developer", es: "Desarrolladora Full Stack" },
    company: "Plexus Tech",
    summary: {
      en: "Airline HR platform with 50+ microservices. Migrated PL/SQL logic to Node.js/NestJS with React UIs, automated tests, Snyk fixes and CI/CD with Jenkins.",
      es: "Plataforma de RR. HH. de una aerolínea con más de 50 microservicios. Migración de lógica PL/SQL a Node.js/NestJS con interfaces en React, tests automatizados, correcciones de Snyk y CI/CD con Jenkins.",
    },
    stack: ["Node.js", "NestJS", "TypeScript", "React", "Oracle", "PL/SQL", "Jenkins", "Nomad", "Consul"],
    caseSlug: "legacy-to-nestjs",
  },
  {
    period: "2022 – 2024",
    role: { en: "Backend Developer", es: "Desarrolladora Backend" },
    company: "Hamal Solutions",
    summary: {
      en: "Platform to manage and generate customizable digital product labels. Node/Express server and React + Tailwind interface.",
      es: "Plataforma para gestionar y generar etiquetas digitales personalizables. Servidor Node/Express e interfaz React + Tailwind.",
    },
    stack: ["Node.js", "Express", "React", "Remix", "Tailwind CSS", "MySQL"],
    caseSlug: "label-generator",
  },
  {
    period: "2023",
    role: { en: "Backend Developer (in parallel)", es: "Desarrolladora Backend (en paralelo)" },
    company: "Nelumbo Consultores",
    summary: {
      en: "REST APIs with Node.js, TypeScript and Express on top of Oracle, with custom PL/SQL functions and packages.",
      es: "APIs REST con Node.js, TypeScript y Express sobre Oracle, con funciones y paquetes PL/SQL propios.",
    },
    stack: ["Node.js", "TypeScript", "Express", "Oracle", "PL/SQL", "Azure DevOps"],
    caseSlug: "oracle-rest-apis",
  },
  {
    period: "2021 – 2022",
    role: { en: "Backend Developer", es: "Desarrolladora Backend" },
    company: "iBookWePlay · Retos.io",
    summary: {
      en: "Backend of a social platform to organize sports activities in 20+ disciplines. REST APIs and email notifications with dynamic templates.",
      es: "Backend de una red social para organizar actividades deportivas en más de 20 disciplinas. APIs REST y notificaciones por email con plantillas dinámicas.",
    },
    stack: ["Java", "Spring", "PostgreSQL", "Hibernate", "JUnit", "Mockito"],
    caseSlug: "sports-platform",
  },
];

export interface CaseStudy {
  slug: string;
  category: Category;
  company: string;
  period: string;
  title: L<string>;
  tagline: L<string>;
  role: L<string>;
  problem: L<string>;
  did: L<string[]>;
  stack: string[];
  /** Public site. "soon" shows a "Coming soon" text instead of a link; use the URL once it is live. */
  website?: "soon" | `https://${string}`;
}

export const cases: CaseStudy[] = [
  {
    slug: "legacy-to-nestjs",
    category: "fullstack",
    company: "Plexus Tech",
    period: "2024 – 2026",
    title: { en: "From PL/SQL to NestJS microservices", es: "De PL/SQL a microservicios NestJS" },
    tagline: {
      en: "Modernizing an airline HR platform without stopping it.",
      es: "Modernizar la plataforma de RR. HH. de una aerolínea sin pararla.",
    },
    role: { en: "Full Stack Developer", es: "Desarrolladora Full Stack" },
    problem: {
      en: "The Human Resources platform of an airline had important business logic inside legacy PL/SQL procedures. The platform has more than 50 microservices and is used every day, so the change had to happen step by step.",
      es: "La plataforma de Recursos Humanos de una aerolínea tenía lógica de negocio importante dentro de procedimientos PL/SQL heredados. La plataforma tiene más de 50 microservicios y se usa a diario, así que el cambio tenía que hacerse por partes.",
    },
    did: {
      en: [
        "Created new Node.js/NestJS services that replace PL/SQL procedures, and built their user interfaces in React.",
        "Maintained and evolved the microservices: new features, bug fixes and production incidents.",
        "Wrote automated tests with Jest and Cypress.",
        "Kept dependencies up to date and fixed vulnerabilities reported by Snyk.",
        "Deployed services with Jenkins, Nomad and Consul.",
      ],
      es: [
        "Creé nuevos servicios Node.js/NestJS que sustituyen procedimientos PL/SQL y desarrollé sus interfaces en React.",
        "Mantuve y evolucioné los microservicios: nuevas funcionalidades, corrección de bugs e incidencias en producción.",
        "Escribí tests automatizados con Jest y Cypress.",
        "Mantuve las dependencias al día y corregí las vulnerabilidades detectadas por Snyk.",
        "Desplegué servicios con Jenkins, Nomad y Consul.",
      ],
    },
    stack: ["Node.js", "NestJS", "TypeScript", "React", "Oracle", "PL/SQL", "Jest", "Cypress", "Snyk", "Jenkins", "Nomad", "Consul"],
  },
  {
    slug: "erika-spa-nails",
    category: "fullstack",
    company: "Erika Spa Nails",
    period: "2026",
    title: { en: "Online booking for a nail salon", es: "Reservas online para un salón de uñas" },
    tagline: {
      en: "Choose a service, pick a time and manage your appointments without a password.",
      es: "Elegir servicio, reservar hora y gestionar las citas sin contraseña.",
    },
    role: { en: "Web Developer", es: "Desarrolladora web" },
    problem: {
      en: "Erika Spa Nails is a nail salon in Palmira, Venezuela. It needed a website where clients can see each service with its price and duration, and book an appointment on their own in a couple of minutes.",
      es: "Erika Spa Nails es un salón de uñas en Palmira, Venezuela. Necesitaba una web en la que las clientas pudieran ver cada servicio con su precio y duración, y reservar cita por su cuenta en un par de minutos.",
    },
    did: {
      en: [
        "Built the website with Next.js and React.",
        "Created a four-step booking flow with a service catalog filtered by type, showing prices and approximate durations.",
        "Connected bookings to the salon's Google Calendar, with a confirmation email and a reminder the day before.",
        "Added a \"My appointments\" area that clients open with a link sent to their email, with no password.",
      ],
      es: [
        "Desarrollé la web con Next.js y React.",
        "Creé una reserva en cuatro pasos, con un catálogo de servicios filtrable por tipo que muestra precios y duraciones aproximadas.",
        "Conecté las reservas con el Google Calendar del salón, con un email de confirmación y un recordatorio el día antes.",
        "Añadí una zona «Mis citas» a la que se entra con un enlace enviado por email, sin contraseña.",
      ],
    },
    stack: ["Next.js", "React", "Google Calendar", "Gmail"],
    website: "soon",
  },
  {
    slug: "label-generator",
    category: "fullstack",
    company: "Hamal Solutions",
    period: "2022 – 2024",
    title: { en: "Digital label generator", es: "Generador de etiquetas digitales" },
    tagline: {
      en: "Custom product labels, from configuration to batch generation.",
      es: "Etiquetas de producto a medida, de la configuración a la generación por lotes.",
    },
    role: { en: "Backend Developer", es: "Desarrolladora Backend" },
    problem: {
      en: "Clients needed to design and generate product labels with their own sizes, formats, layout and QR codes, sometimes in large batches.",
      es: "Los clientes necesitaban diseñar y generar etiquetas de producto con sus propios tamaños, formatos, estructura y códigos QR, a veces en lotes grandes.",
    },
    did: {
      en: [
        "Built new features and improved the label generation process.",
        "Worked on label settings: dimensions, formats, layout, generation volume and QR codes.",
        "Developed the server with Node.js and Express and the interface with React and Remix, styled with Tailwind CSS.",
        "Stored and queried data in MySQL.",
      ],
      es: [
        "Desarrollé nuevas funcionalidades y mejoré el proceso de generación de etiquetas.",
        "Trabajé en la configuración de las etiquetas: dimensiones, formatos, estructura, volumen de generación y códigos QR.",
        "Desarrollé el servidor con Node.js y Express y la interfaz con React y Remix, con estilos en Tailwind CSS.",
        "Almacené y consulté datos en MySQL.",
      ],
    },
    stack: ["Node.js", "Express", "React", "Remix", "Tailwind CSS", "MySQL", "Git"],
  },
  {
    slug: "oracle-rest-apis",
    category: "backend",
    company: "Nelumbo Consultores",
    period: "2023",
    title: { en: "REST APIs on top of Oracle", es: "APIs REST sobre Oracle" },
    tagline: {
      en: "A modern TypeScript API layer over an Oracle database.",
      es: "Una capa de API moderna en TypeScript sobre una base de datos Oracle.",
    },
    role: { en: "Backend Developer", es: "Desarrolladora Backend" },
    problem: {
      en: "The data and much of the logic lived in Oracle. The team needed clean REST APIs so other applications could use it.",
      es: "Los datos y gran parte de la lógica vivían en Oracle. El equipo necesitaba APIs REST limpias para que otras aplicaciones pudieran usarlos.",
    },
    did: {
      en: [
        "Built REST APIs with Node.js, TypeScript and Express.",
        "Wrote advanced Oracle queries and custom PL/SQL functions and packages.",
        "Managed the code with Azure DevOps Server.",
      ],
      es: [
        "Desarrollé APIs REST con Node.js, TypeScript y Express.",
        "Escribí consultas avanzadas en Oracle y funciones y paquetes PL/SQL propios.",
        "Gestioné el código con Azure DevOps Server.",
      ],
    },
    stack: ["Node.js", "TypeScript", "Express", "Oracle", "PL/SQL", "Azure DevOps"],
  },
  {
    slug: "sports-platform",
    category: "backend",
    company: "iBookWePlay · Retos.io",
    period: "2021 – 2022",
    title: { en: "Sports activities platform", es: "Plataforma de actividades deportivas" },
    tagline: {
      en: "The backend of a social network for 20+ sports.",
      es: "El backend de una red social para más de 20 deportes.",
    },
    role: { en: "Backend Developer", es: "Desarrolladora Backend" },
    problem: {
      en: "People wanted to organize sports activities and find others with the same interests. The product needed APIs for users, events and registrations, plus email notifications.",
      es: "La gente quería organizar actividades deportivas y encontrar a otras personas con sus mismos intereses. El producto necesitaba APIs de usuarios, eventos e inscripciones, y notificaciones por email.",
    },
    did: {
      en: [
        "Designed and built REST APIs for users, events, registrations and activities in more than 20 disciplines.",
        "Implemented email notifications with dynamic templates.",
        "Organized the code with Clean Architecture and built it with TDD (JUnit, Mockito).",
        "Helped with scalability, maintenance and incidents.",
      ],
      es: [
        "Diseñé e implementé APIs REST de usuarios, eventos, inscripciones y actividades en más de 20 disciplinas.",
        "Implementé las notificaciones por email con plantillas dinámicas.",
        "Organicé el código con Clean Architecture y lo desarrollé con TDD (JUnit, Mockito).",
        "Colaboré en la escalabilidad, el mantenimiento y las incidencias.",
      ],
    },
    stack: ["Java", "Spring MVC", "Spring Data", "Spring Security", "PostgreSQL", "Hibernate", "JUnit", "Mockito"],
  },
];

/** Case studies from past jobs, in the same order as `experience`. */
export const jobCases = experience.flatMap((j) => cases.filter((c) => c.slug === j.caseSlug));
/** Work done outside those jobs: shown in the Projects section. */
export const projects = cases.filter((c) => !jobCases.includes(c));

export const skills: { group: L<string>; items: Label[] }[] = [
  { group: { en: "Backend & APIs", es: "Backend y APIs" }, items: ["Node.js", "TypeScript", "NestJS", "Express", { en: "REST APIs", es: "APIs REST" }, { en: "Microservices", es: "Microservicios" }, "Java / Spring Boot"] },
  { group: { en: "Frontend", es: "Frontend" }, items: ["React", "Remix", "Tailwind CSS", "HTML5", "Sass"] },
  { group: { en: "Databases", es: "Bases de datos" }, items: ["PostgreSQL", "MySQL", "Oracle", "PL/SQL", "Hibernate"] },
  { group: { en: "Cloud & DevOps", es: "Cloud y DevOps" }, items: ["Docker", "AWS", "Azure", "Jenkins", "Nomad", "Consul", "Git / GitHub"] },
  { group: { en: "Testing & quality", es: "Testing y calidad" }, items: ["Jest", "Cypress", "JUnit", "Mockito", "Snyk", "TDD", "Clean Architecture"] },
];

export interface Cert {
  issuer: string;
  date: L<string>;
  title: L<string>;
  description: L<string>;
  tags: Label[];
  tone: "brand" | "amber" | "violet" | "rose";
  /** University degree: shown first, in its own highlighted card. */
  degree?: true;
}

export const education: Cert[] = [
  {
    issuer: "UNET",
    date: { en: "2016 – 2023", es: "2016 – 2023" },
    title: { en: "Degree in Informatics Engineering", es: "Ingeniera en Informática" },
    description: {
      en: "Universidad Nacional Experimental del Táchira. Strong base in algorithms, databases and software design.",
      es: "Universidad Nacional Experimental del Táchira. Base sólida en algoritmos, bases de datos y diseño de software.",
    },
    tags: [{ en: "Software Engineering", es: "Ingeniería de software" }, { en: "Databases", es: "Bases de datos" }],
    tone: "brand",
    degree: true,
  },
  {
    issuer: "Platzi",
    date: { en: "2021 – 2023", es: "2021 – 2023" },
    title: { en: "Web Development Program", es: "Programa de Desarrollo Web" },
    description: {
      en: "Frontend and backend path: JavaScript, Node.js, APIs and modern tooling.",
      es: "Ruta de frontend y backend: JavaScript, Node.js, APIs y herramientas modernas.",
    },
    tags: ["JavaScript", "Node.js", "Web"],
    tone: "amber",
  },
  {
    issuer: "freeCodeCamp",
    date: { en: "Jun 2021", es: "Jun 2021" },
    title: { en: "Back End Development and APIs", es: "Back End Development and APIs" },
    description: {
      en: "Certification on Node.js, Express, data modeling and REST APIs.",
      es: "Certificación de Node.js, Express, modelado de datos y APIs REST.",
    },
    tags: ["Node.js", "Express", { en: "REST APIs", es: "APIs REST" }],
    tone: "violet",
  },
  {
    issuer: "Vitae Consultores",
    date: { en: "Feb 2025", es: "Feb 2025" },
    title: { en: "Communication Skills for Tech Teams", es: "Comunicación para equipos técnicos" },
    description: {
      en: "Clear communication, feedback and teamwork in software teams.",
      es: "Comunicación clara, feedback y trabajo en equipo en equipos de software.",
    },
    tags: ["Soft skills", { en: "Teamwork", es: "Trabajo en equipo" }],
    tone: "rose",
  },
];

export const languages: L<string>[] = [
  { en: "Spanish · Native", es: "Español · Nativo" },
  { en: "English · B1", es: "Inglés · B1" },
  { en: "Italian · A2", es: "Italiano · A2" },
];
