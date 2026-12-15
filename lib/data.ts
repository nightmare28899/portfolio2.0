import { assetUrl } from "@/lib/utils";
import { ProjectItem, SkillItem } from "@/lib/types";

export const COMPANIES = [
  { name: "La Voz", logo: assetUrl("images/carousel-logos/logo-lavoz.jpg") },
  { name: "Scio", logo: assetUrl("images/carousel-logos/logo-scio.png") },
  { name: "Anmex", logo: assetUrl("images/carousel-logos/logo-anmex.png") },
  { name: "Newww", logo: assetUrl("images/carousel-logos/logo-newww.png") },
  { name: "Gobierno Digital", logo: assetUrl("images/carousel-logos/logo-gobierno-digital.png") },
];

export const PERSONAL_INFO = {
  name: "Kevin López",
  role: "Product Owner · Full-Stack Engineer · Technical Lead",
  bio: "Product Owner and Full-Stack Engineer leading digital products, development teams, and production software delivery across web and mobile platforms.",
  experience: "4+ years of professional experience",
  freelance: "Freelance",
  available: "Available",
  location: "Morelia, Michoacán",
  email: "kevin.lopez@kevinlg.dev",
  github: "https://github.com/nightmare28899",
  linkedin: "https://linkedin.com/in/kevinlg-dev",
  profileImage: assetUrl("images/profile/profile.png"),
  resumeEn: assetUrl("cv/CV_KLG_AI_Developer.pdf"),
  resumeEs: assetUrl("cv/CV_KLG_AI_Developer.pdf"),
};

export const DATA = {
  en: {
    navbar: {
      home: "Home",
      about: "Experience",
      experience: "Leadership",
      projects: "Selected Work",
      skills: "Technical Strengths",
      tech: "Portfolio",
      contact: "Contact",
    },
    hero: {
      role: "Product Owner · Full-Stack Engineer · Technical Lead",
      greeting: "Hello, I'm",
      headline: "Product Owner & Full-Stack Engineer",
      description: "I lead digital products from discovery to delivery, aligning business goals, user needs, and technical execution. I coordinate development teams while staying hands-on with architecture, implementation, debugging, and code quality.\n\nMy engineering foundation includes React, Next.js, TypeScript, REST APIs, SQL, Laravel, Node.js, React Native, AWS, and AI-assisted development.",
      highlights: ["Product Ownership", "Technical Leadership", "ES/EN"],
      ctaHire: "Let's build together",
      ctaProject: "View Projects",
      ctaCV: "Download CV",
      techTitle: "Modern Tech",
      techSubtitle: "Next.js • React • Tailwind",
    },
    about: {
      title: "Experience Snapshot",
      role: "Product Owner | Full-Stack Engineer",
      description: "Product Owner and Full-Stack Engineer with experience leading multiple projects, coordinating development teams, translating business requirements into delivery plans, and contributing directly to architecture and implementation. I combine product thinking with hands-on engineering to ship reliable, maintainable software.",
      experience: "4+ years of professional experience",
      experienceLabel: "Experience",
      freelance: "Freelance",
      available: "Available",
      location: "Morelia, Michoacán",
      locationLabel: "Location",
      quote: "Building production-ready web applications with a focus on performance, accessibility, and long-term maintainability.",
      trusted: "Trusted by Innovative Teams"
    },
    skills: {
      title: "Technical & Product Strengths",
      items: [
        {
          name: "React",
          category: "Core Expertise",
          description: "Advanced component composition, custom hooks, and state management patterns for large-scale applications."
        },
        {
          name: "Next.js",
          category: "Core Expertise",
          description: "Building performance-critical web apps with SSR, ISR, and App Router architecture."
        },
        {
          name: "TypeScript",
          category: "Core Expertise",
          description: "Enforcing strict type safety to improve code reliability and developer experience in complex codebases."
        },
        {
          name: "JavaScript",
          category: "Core Expertise",
          description: "Deep understanding of the event loop, async programming, and modern ES6+ features."
        },
        {
          name: "Tailwind CSS",
          category: "Core Expertise",
          description: "Architecting responsive, scalable design systems with utility-first CSS."
        },
        {
          name: "CSS",
          category: "Core Expertise",
          description: "Advanced CSS techniques for customizing component styles and layout."
        },
        {
          name: "Clean Architecture",
          category: "Engineering & Architecture",
          description: "Designing modular, maintainable codebases using SOLID principles and layered architecture."
        },
        {
          name: "Performance",
          category: "Engineering & Architecture",
          description: "Optimizing Core Web Vitals, bundle size, and ensuring 60fps rendering performance."
        },
        {
          name: "REST & GraphQL",
          category: "Engineering & Architecture",
          description: "Designing and consuming efficient APIs for seamless data layering."
        },
        {
          name: "Mobile Dev",
          category: "Engineering & Architecture",
          description: "Cross-platform mobile development with React Native, Ionic, and Capacitor."
        },
        {
          name: "AWS",
          category: "Infrastructure & Tooling",
          description: "Cloud-native deployment using S3, CloudFront, Amplify, and Route53 for global scale."
        },
        {
          name: "Docker",
          category: "Infrastructure & Tooling",
          description: "Containerizing applications for consistent development, testing, and production environments."
        },
        {
          name: "CI/CD",
          category: "Infrastructure & Tooling",
          description: "Automating testing and deployment pipelines to ensure reliable delivery."
        },
        {
          name: "Jest",
          category: "Testing & Quality",
          description: "Writing focused unit and integration tests for business rules, utilities, hooks, and critical frontend behavior."
        },
        {
          name: "React Testing Library",
          category: "Testing & Quality",
          description: "Testing components through user-visible behavior instead of implementation details."
        },
        // {
        //   name: "Cypress",
        //   category: "Testing & Quality",
        //   description: "Covering high-risk user flows with end-to-end and regression checks."
        // },
        // {
        //   name: "CI Test Coverage",
        //   category: "Testing & Quality",
        //   description: "Running automated test checks in delivery pipelines before production releases."
        // },
        {
          name: "Tech Leadership",
          category: "Team & Leadership",
          description: "Leading frontend initiatives, architectural decision-making, and driving technical standards."
        },
        {
          name: "Code Review",
          category: "Team & Leadership",
          description: "Ensuring code quality, preventing regression, and mentoring team members through reviews."
        },
        {
          name: "Agile Process",
          category: "Team & Leadership",
          description: "Streamlining development workflows and collaborating in fast-paced Scrum environments."
        },
      ] as SkillItem[]
    },

    projects: {
      title: "Selected Work & Product Delivery",
      technologies: "Technologies",
      overview: "Problem",
      keyResponsibilities: "My Role & What I Built",
      viewSource: "View Source",
      back: "Back to Projects",
      items: [
        {
          id: 1,
          img: assetUrl("images/talentonet/redaguilapp/redaguila1.webp"),
          img2: assetUrl("images/talentonet/redaguilapp/redaguila2.webp"),
          img3: assetUrl("images/talentonet/redaguilapp/redaguila3.webp"),
          img4: assetUrl("images/talentonet/redaguilapp/redaguila4.webp"),
          title: "RedÁguila",
          description: "I contributed across both frontend and backend work for a production web application, developing and maintaining multiple modules, fixing bugs, and ensuring long-term stability. My responsibilities included feature development, bug fixing, code reviews, and collaboration with backend engineers to keep the system clean, maintainable, and scalable. Additionally, we held regular meetings with stakeholders and clients to present progress, gather feedback, and refine new requirements. The client’s ecosystem consists of three different applications; however, for confidentiality reasons, only the publicly available application can be showcased in this portfolio.",
          longDescription: "RedÁguila is the definitive mobile experience for Club América fans, designed to deepen the connection between the team and its supporters. Beyond standard news and updates, the app offers a gamified ecosystem where user engagement—watching videos, attending matches, and participating in trivia—translates into loyalty points. These points can be redeemed for exclusive rewards, creating a tangible value exchange. The app handles high traffic during match days and integrates real-time data updates, requiring a robust and optimized frontend architecture.",
          role: "Lead Front-End Engineer",
          responsibilities: [
            "Architected and implemented core mobile modules using React Native and TypeScript.",
            "Optimized application performance to handle concurrent user spikes during live matches.",
            "Integrated complex loyalty program logic and gamification features.",
            "Collaborated closely with backend teams to design efficient API data structures.",
            "Mentored junior developers and established code quality standards."
          ],
          techStack: ["React Native", "TypeScript", "Styled Components", "Redux Toolkit", "Axios", "AWS", "S3", "Modular Architecture"],
          demo: "https://play.google.com/store/apps/details?id=com.clubamerica.redaguila_app&hl=es_MX",
          tags: ["React Native", "TypeScript", "Styled Components", "Redux Toolkit", "Axios", "AWS", "S3", "Modular Architecture"],
          type: "mobile",
          titleLink: "https://play.google.com/store/apps/details?id=com.clubamerica.redaguila_app&hl=es_MX",
        },
        {
          id: 2,
          img: assetUrl("images/government/ingresos-propios-2.0/ingresos-propios-login.png"),
          img2: assetUrl("images/government/ingresos-propios-2.0/ingresos-propios-home.png"),
          title: "Ingresos Propios",
          description: "A government platform where I contributed across frontend and backend workflows to manage public institutions in the state of Michoacán, providing detailed reporting and statistical insights on operational costs and revenue generated through institutional registrations.",
          longDescription: "Ingresos Propios is a critical government platform that streamlines the financial management of public institutions in Michoacán. It replaces legacy manual processes with a centralized digital system for tracking revenue, expenses, and budget allocation. The dashboard provides real-time visualization of financial data, enabling decision-makers to audit and analyze institutional performance with valid, granular data. Security and data integrity were paramount in its design.",
          role: "Full-Stack Developer",
          responsibilities: [
            "Developed the entire frontend using React, focusing on accessibility and responsive design.",
            "Implemented complex data visualization dashboards using Chart libraries.",
            "Designed and integrated a secure authentication and role-based access control system.",
            "Created reusable UI components to ensure consistency across the government platform.",
            "Optimized data fetching strategies to handle large datasets efficiently."
          ],
          techStack: ["React", "Material UI", "Redux", "Chart.js", "Vite", "Axios", "Modular Architecture"],
          demo: "https://www.ingresospropios.michoacan.gob.mx/",
          tags: ["React", "Material UI", "Redux", "Chart.js", "Vite", "Axios", "Modular Architecture"],
          type: "web",
        },
        {
          id: 4,
          img: assetUrl("images/government/data-datos-gratis/public-access/01-student-login-form.png"),
          img2: assetUrl("images/government/data-datos-gratis/student-registration/02-registration-step-1-personal-data.png"),
          img3: assetUrl("images/government/data-datos-gratis/student-registration/04-registration-step-3-institution.png"),
          img4: assetUrl("images/government/data-datos-gratis/student-registration/05-registration-success-summary.png"),
          img5: assetUrl("images/government/data-datos-gratis/admin-dashboard/01-student-requests-table.png"),
          img6: assetUrl("images/government/data-datos-gratis/admin-dashboard/03-update-request-status-modal.png"),
          title: "D4TA - Datos Gratis",
          description: "Government web platform where I worked across frontend and backend workflows to manage student applications to a free 4 GB monthly data program, with identity validation and institution-level approval workflows.",
          longDescription: "D4TA - Datos Gratis is a government initiative created to support students with a free 4 GB monthly data package for personal use. Students apply using CURP and school enrollment ID (matrícula), and the system validates that information before creating an application. Each successful registration generates a unique key that the student shares with their institution director to continue the process. Directors can review requests, while final lifecycle updates (approved/rejected/status changes) are restricted to superuser roles to preserve governance, auditability, and data integrity.",
          role: "Front-End Architect & Lead Developer",
          responsibilities: [
            "Designed the full frontend architecture and module structure for a scalable, maintainable codebase.",
            "Defined shared component patterns and library standards for consistency across the platform.",
            "Implemented protected role-based flows for students, directors, and privileged administrative users.",
            "Built core modules with React.js, TypeScript, and Ant Design for an enterprise-grade experience.",
            "Integrated Zustand, Axios, and TanStack Query to manage state, API communication, and caching strategies.",
            "Applied modular architecture principles to support long-term growth and team collaboration."
          ],
          techStack: ["React.js", "TypeScript", "Ant Design", "Zustand", "Axios", "TanStack Query", "Vite", "Modular Architecture"],
          demo: "https://data.michoacan.gob.mx/",
          tags: ["React.js", "TypeScript", "Ant Design", "Zustand", "Axios", "TanStack Query", "Vite", "Modular Architecture"],
          type: "web",
          titleLink: "https://data.michoacan.gob.mx/"
        },
        {
          id: 5,
          img: assetUrl("images/government/padron-beneficiarios/01-padron-beneficiarios-home.png"),
          img2: assetUrl("images/government/padron-beneficiarios/02-padron-beneficiarios-login.png"),
          img3: assetUrl("images/government/padron-beneficiarios/03-dashboard-inicio.png"),
          img4: assetUrl("images/government/padron-beneficiarios/04-padron-programa-lista.png"),
          img5: assetUrl("images/government/padron-beneficiarios/05-reporte-graficas-aprobadas.png"),
          title: "Padrón de beneficiarios",
          description: "Government platform where I contributed across frontend and backend workflows to centralize and govern the full beneficiary lifecycle across all operational modules shown in the left sidebar, from intake to reporting and oversight.",
          longDescription: "Padrón de beneficiarios is a government operations platform that consolidates every critical process required to manage social-program beneficiaries with traceability and control. Through the modules exposed in the left sidebar, teams can handle beneficiary onboarding, personal and documentary validation, program catalog and assignment, eligibility review, status transitions, disbursement monitoring, and analytical reporting in one governed workflow. The platform is built to reduce duplicate records, standardize inter-department coordination, and provide decision-makers with an auditable, real-time operational view of program execution.",
          role: "Front-End Architect & Full-Stack Contributor",
          responsibilities: [
            "Designed a modular frontend architecture aligned with each sidebar module for long-term scalability.",
            "Implemented end-to-end beneficiary flows: registration, validation, assignment, and status governance.",
            "Built role-aware interfaces and protected actions for operators, reviewers, and administrative stakeholders.",
            "Integrated reporting and KPI visualization to support audits, supervision, and operational decision-making.",
            "Standardized reusable components and data-table patterns across modules to keep consistency and speed delivery."
          ],
          techStack: ["React.js", "TypeScript", "Ant Design", "Zustand", "TanStack Query", "Axios", "Vite", "Modular Architecture"],
          tags: ["React.js", "TypeScript", "Ant Design", "Zustand", "TanStack Query", "Axios", "Vite", "Modular Architecture"],
          type: "web",
        },
        {
          id: 3,
          img: assetUrl("images/talentonet/simonapp/simon1.webp"),
          img2: assetUrl("images/talentonet/simonapp/simon2.webp"),
          img3: assetUrl("images/talentonet/simonapp/simon3.webp"),
          img4: assetUrl("images/talentonet/simonapp/simon4.webp"),
          img5: assetUrl("images/talentonet/simonapp/simon5.webp"),
          img6: assetUrl("images/talentonet/simonapp/simon6.webp"),
          title: "SIMON",
          description: "SIMON is an application where I contributed across frontend and backend integrations so customers can review their usage and make payments.",
          longDescription: "SIMON is a comprehensive utility management app designed for ease of use and reliability. It allows customers to manage their accounts, view consumption history, and securely pay bills. The app focuses on cross-platform compatibility, delivering a native-like experience on both iOS and Android from a single codebase. Key features include push notifications for bill alerts, offline mode for viewing past data, and secure payment gateway integration.",
          role: "Frontend Developer",
          responsibilities: [
            "Migrated legacy codebase to modern Angular and Ionic versions.",
            "Implemented secure payment processing flows and receipt generation.",
            "Added offline capabilities and data synchronization using local storage.",
            "Wrote unit and integration tests to ensure app stability across updates."
          ],
          techStack: ["Angular", "Ionic", "Capacitor", "TypeScript", "RxJS", "SASS"],
          demo: "https://play.google.com/store/apps/details?id=mx.com.divox.simonapp&hl=es_MX",
          tags: ["Angular", "Ionic", "Capacitor", "TypeScript", "RxJS", "SASS"],
          type: "mobile",
          titleLink: "https://play.google.com/store/apps/details?id=mx.com.divox.simonapp&hl=es_MX",
        },
      ] as ProjectItem[]
    },

    contact: {
      title: "Contact",
      subtitle: "Open to remote opportunities in Product Ownership, Technical Leadership, and Full-Stack Engineering.",
      availability: "Available to lead products, coordinate engineering teams, and build production-ready software.",
      contactMe: "Contact Me",
      downloadResume: "Download Resume",
      linkedin: "LinkedIn",
      github: "GitHub",
      name: "Name",
      namePlaceholder: "John Doe",
      email: "Email",
      emailPlaceholder: "john@example.com",
      message: "Message",
      messagePlaceholder: "Recruiter or hiring message...",
      send: "Send",
      sending: "Sending...",
      success: "Sent Successfully",
      error: "Failed to Send"
    },
    techInfrastructure: {
      title: "Portfolio Technologies & Infrastructure",
      subtitle: "This portfolio is built on a production-ready architecture, prioritizing performance, scalability, and long-term maintainability. Every technology choice reflects a deliberate engineering decision to ensure reliability and global availability.",
      frontend: {
        title: "Modern Frontend",
        description: "Built for speed and user experience"
      },
      infrastructure: {
        title: "Cloud Infrastructure",
        description: "Scalable, secure, and globally distributed"
      },
      domainManagement: {
        title: "Domain & DNS Management",
        description: "Ensuring high availability and secure routing for global access"
      },
      items: {
        nextjs: "Hybrid rendering strategy (SSR/SSG) for optimal performance and SEO.",
        tailwindcss: "Utility-first architecture for consistent, scalable design systems.",
        typescript: "Strict type safety ensuring robust, maintainable codebases.",
        s3: "Durable object storage for high-availability asset delivery.",
        cloudfront: "Global content delivery network ensuring low-latency access.",
        amplify: "Automated CI/CD pipelines for reliable, continuous deployment.",
        route53: "Scalable DNS management for high-availability routing.",
        ionos: "Domain management integration for seamless service configuration."
      }
    },
    footer: {
      rights: "All rights reserved.",
      role: "Product Owner · Full-Stack Engineer · Technical Lead"
    }
  },
  es: {
    navbar: {
      home: "Inicio",
      about: "Experiencia",
      experience: "Liderazgo",
      projects: "Trabajo Seleccionado",
      skills: "Fortalezas Técnicas",
      tech: "Portafolio",
      contact: "Contacto",
    },
    hero: {
      role: "Product Owner · Ingeniero Full-Stack · Líder Técnico",
      greeting: "Hola, soy",
      headline: "Product Owner e Ingeniero Full-Stack",
      description: "Lidero productos digitales desde el descubrimiento hasta la entrega, conectando objetivos de negocio, necesidades de usuario y ejecución técnica. Coordino equipos de desarrollo y sigo involucrado en arquitectura, implementación, debugging y calidad de código.\n\nMi base técnica incluye React, Next.js, TypeScript, APIs REST, SQL, Laravel, Node.js, React Native, AWS y desarrollo asistido por IA.",
      highlights: ["Product Ownership", "Liderazgo Técnico", "ES/EN"],
      ctaHire: "Construyamos juntos",
      ctaProject: "Ver Proyectos",
      ctaCV: "Descargar CV",
      techTitle: "Tecnología Moderna",
      techSubtitle: "Next.js • React • Tailwind",
    },
    about: {
      title: "Resumen de Experiencia",
      role: "Product Owner | Ingeniero Full-Stack",
      description: "Product Owner e Ingeniero Full-Stack con experiencia liderando múltiples proyectos, coordinando equipos de desarrollo, convirtiendo necesidades de negocio en planes de entrega y participando directamente en arquitectura e implementación. Combino visión de producto con ingeniería práctica para entregar software confiable y mantenible.",
      experience: "4 años trabajando",
      experienceLabel: "Experiencia",
      freelance: "Freelance",
      available: "Disponible",
      location: "Morelia, Michoacán",
      locationLabel: "Ubicación",
      quote: "Construyendo aplicaciones web listas para producción con un enfoque en rendimiento, accesibilidad y mantenibilidad a largo plazo.",
      trusted: "Con la confianza de equipos innovadores"
    },
    skills: {
      title: "Fortalezas Técnicas y de Producto",
      items: [
        {
          name: "React",
          category: "Experiencia Principal",
          description: "Composición avanzada de componentes, hooks personalizados y patrones de gestión de estado para aplicaciones a gran escala."
        },
        {
          name: "Next.js",
          category: "Experiencia Principal",
          description: "Construcción de aplicaciones web de rendimiento crítico con SSR, ISR y arquitectura App Router."
        },
        {
          name: "TypeScript",
          category: "Experiencia Principal",
          description: "Aplicación de seguridad de tipos estricta para mejorar la fiabilidad del código y la experiencia del desarrollador en bases de código complejas."
        },
        {
          name: "JavaScript",
          category: "Experiencia Principal",
          description: "Profundo entendimiento del event loop, programación asíncrona y características modernas de ES6+."
        },
        {
          name: "Tailwind CSS",
          category: "Experiencia Principal",
          description: "Arquitectura de sistemas de diseño responsivos y escalables con CSS de utilidad primero."
        },
        {
          name: "CSS",
          category: "Experiencia Principal",
          description: "Técnicas avanzadas de CSS para personalizar estilos y maquetación de componentes."
        },
        {
          name: "Clean Architecture",
          category: "Ingeniería y Arquitectura",
          description: "Diseño de bases de código modulares y mantenibles utilizando principios SOLID y arquitectura por capas."
        },
        {
          name: "Performance",
          category: "Ingeniería y Arquitectura",
          description: "Optimización de Core Web Vitals, tamaño del bundle y aseguramiento de rendimiento de renderizado a 60fps."
        },
        {
          name: "REST & GraphQL",
          category: "Ingeniería y Arquitectura",
          description: "Diseño y consumo de APIs eficientes para una capa de datos fluida."
        },
        {
          name: "Mobile Dev",
          category: "Ingeniería y Arquitectura",
          description: "Desarrollo móvil multiplataforma con React Native, Ionic y Capacitor."
        },
        {
          name: "AWS",
          category: "Infraestructura y Herramientas",
          description: "Despliegue nativo en la nube usando S3, CloudFront, Amplify y Route53 para escala global."
        },
        {
          name: "Docker",
          category: "Infraestructura y Herramientas",
          description: "Contenerización de aplicaciones para entornos consistentes de desarrollo, pruebas y producción."
        },
        {
          name: "CI/CD",
          category: "Infraestructura y Herramientas",
          description: "Automatización de pipelines de pruebas y despliegue para asegurar entregas fiables."
        },
        {
          name: "Jest",
          category: "Testing y Calidad",
          description: "Creación de pruebas unitarias e integración enfocadas en reglas de negocio, utilidades, hooks y comportamiento frontend crítico."
        },
        {
          name: "React Testing Library",
          category: "Testing y Calidad",
          description: "Pruebas de componentes basadas en comportamiento visible para el usuario, no en detalles de implementación."
        },
        // {
        //   name: "Cypress",
        //   category: "Testing y Calidad",
        //   description: "Cobertura de flujos de usuario críticos con pruebas end-to-end y checks de regresión."
        // },
        // {
        //   name: "Cobertura en CI",
        //   category: "Testing y Calidad",
        //   description: "Ejecución automatizada de pruebas en pipelines antes de liberar a producción."
        // },
        {
          name: "Technical Leadership",
          category: "Equipo y Liderazgo",
          description: "Liderazgo de iniciativas frontend, toma de decisiones arquitectónicas e impulso de estándares técnicos."
        },
        {
          name: "Code Review",
          category: "Equipo y Liderazgo",
          description: "Aseguramiento de calidad de código, prevención de regresiones y mentoría a miembros del equipo mediante revisiones."
        },
        {
          name: "Agile Process",
          category: "Equipo y Liderazgo",
          description: "Optimización de flujos de desarrollo y colaboración en entornos Scrum de ritmo rápido."
        },
      ] as SkillItem[]
    },

    projects: {
      title: "Trabajo Seleccionado y Entrega de Producto",
      technologies: "Tecnologías",
      overview: "Descripción General",
      keyResponsibilities: "Responsabilidades Clave",
      viewSource: "Ver Código",
      back: "Volver a Proyectos",
      items: [
        {
          id: 1,
          img: assetUrl("images/talentonet/redaguilapp/redaguila1.webp"),
          img2: assetUrl("images/talentonet/redaguilapp/redaguila2.webp"),
          img3: assetUrl("images/talentonet/redaguilapp/redaguila3.webp"),
          img4: assetUrl("images/talentonet/redaguilapp/redaguila4.webp"),
          title: "RedÁguila",
          description: "Contribuí tanto en frontend como en backend al desarrollo y mantenimiento de una aplicación web en producción, trabajando en múltiples módulos, corrigiendo errores y asegurando la estabilidad a largo plazo. Mis responsabilidades incluyeron desarrollo de funcionalidades, corrección de errores, revisiones de código y colaboración con ingeniería backend para mantener soluciones limpias, mantenibles y escalables. Además, mantuvimos reuniones regulares con las partes interesadas y clientes para presentar avances, recopilar comentarios y refinar nuevos requisitos. El ecosistema del cliente consta de tres aplicaciones diferentes; sin embargo, por razones de confidencialidad, solo la aplicación disponible públicamente puede mostrarse en este portafolio.",
          longDescription: "RedÁguila es la experiencia móvil definitiva para los fanáticos del Club América, diseñada para profundizar la conexión entre el equipo y sus seguidores. Más allá de noticias y actualizaciones estándar, la aplicación ofrece un ecosistema gamificado donde la participación del usuario—ver videos, asistir a partidos y participar en trivias—se traduce en puntos de lealtad. Estos puntos pueden canjearse por recompensas exclusivas, creando un intercambio de valor tangible. La aplicación maneja alto tráfico durante los días de partido e integra actualizaciones de datos en tiempo real, requiriendo una arquitectura frontend robusta y optimizada.",
          role: "Ingeniero Front-End Líder",
          responsibilities: [
            "Arquitecté e implementé módulos móviles centrales utilizando React Native y TypeScript.",
            "Optimicé el rendimiento de la aplicación para manejar picos de usuarios concurrentes durante los partidos en vivo.",
            "Integré lógica compleja del programa de lealtad y características de gamificación.",
            "Colaboré estrechamente con los equipos de backend para diseñar estructuras de datos de API eficientes.",
            "Mentoricé a desarrolladores junior y establecí estándares de calidad de código."
          ],
          techStack: ["React Native", "TypeScript", "Styled Components", "Redux", "Axios", "AWS", "S3", "Modular Architecture"],
          tags: ["React Native", "TypeScript", "Styled Components", "Redux", "Axios", "AWS", "S3", "Modular Architecture"],
          type: "mobile",
          titleLink: "https://play.google.com/store/apps/details?id=com.clubamerica.redaguila_app&hl=es_MX",
        },
        {
          id: 2,
          img: assetUrl("images/government/ingresos-propios-login.png"),
          img2: assetUrl("images/government/ingresos-propios-home.png"),
          title: "Ingresos Propios",
          description: "Una plataforma gubernamental en la que contribuí en frontend y backend para administrar las instituciones públicas del estado de Michoacán, proporcionando reportes detallados y análisis estadísticos sobre los costos operativos y los ingresos generados a través de los procesos de inscripción institucional.",
          longDescription: "Ingresos Propios es una plataforma gubernamental crítica que agiliza la gestión financiera de las instituciones públicas en Michoacán. Reemplaza los procesos manuales heredados por un sistema digital centralizado para el seguimiento de ingresos, gastos y asignación presupuestaria. El panel proporciona visualización en tiempo real de datos financieros, permitiendo a los tomadores de decisiones auditar y analizar el desempeño institucional con datos válidos y granulares. La seguridad y la integridad de los datos fueron primordiales en su diseño.",
          role: "Desarrollador Full-Stack",
          responsibilities: [
            "Desarrollé todo el frontend utilizando React, con un enfoque en accesibilidad y diseño responsivo.",
            "Implementé paneles complejos de visualización de datos utilizando bibliotecas de gráficos.",
            "Diseñé e integré un sistema de autenticación seguro y control de acceso basado en roles.",
            "Creé componentes de UI reutilizables para garantizar la consistencia en toda la plataforma gubernamental.",
            "Optimicé las estrategias de obtención de datos para manejar grandes conjuntos de datos de manera eficiente."
          ],
          techStack: ["React", "Material UI", "Redux Toolkit", "Chart.js", "Vite", "Axios"],
          demo: "https://www.ingresospropios.michoacan.gob.mx/",
          tags: ["React", "Material UI", "Redux Toolkit", "Chart.js", "Vite", "Axios"],
          type: "web",
        },
        {
          id: 4,
          img: assetUrl("images/government/data-datos-gratis/public-access/01-student-login-form.png"),
          img2: assetUrl("images/government/data-datos-gratis/student-registration/02-registration-step-1-personal-data.png"),
          img3: assetUrl("images/government/data-datos-gratis/student-registration/04-registration-step-3-institution.png"),
          img4: assetUrl("images/government/data-datos-gratis/student-registration/05-registration-success-summary.png"),
          img5: assetUrl("images/government/data-datos-gratis/admin-dashboard/01-student-requests-table.png"),
          img6: assetUrl("images/government/data-datos-gratis/admin-dashboard/03-update-request-status-modal.png"),
          title: "D4TA - Datos Gratis",
          description: "Plataforma web gubernamental en la que trabajé en frontend y backend para gestionar solicitudes estudiantiles de un programa gratuito de 4 GB mensuales, con validación de identidad y flujos de aprobación institucional.",
          longDescription: "D4TA - Datos Gratis es una iniciativa del gobierno para apoyar a estudiantes con un paquete mensual gratuito de 4 GB para uso personal. El estudiante se registra con CURP y matrícula escolar, y el sistema valida la información antes de generar la solicitud. Al completar el proceso, se entrega una clave única que el estudiante comparte con el director de su institución para continuar el trámite. Los directores pueden revisar las solicitudes, y los cambios finales de estatus (aprobado/rechazado/actualizaciones) quedan restringidos a roles superusuario para asegurar gobernanza, trazabilidad e integridad de los datos.",
          role: "Arquitecto Front-End y Desarrollador Líder",
          responsibilities: [
            "Diseñé la arquitectura frontend completa y la estructura modular del proyecto para escalar con solidez.",
            "Definí estándares de componentes y lineamientos de librerías UI para mantener consistencia del producto.",
            "Implementé flujos protegidos por roles para estudiantes, directores y usuarios administrativos privilegiados.",
            "Construí módulos clave con React.js, TypeScript y Ant Design para una experiencia robusta y mantenible.",
            "Integré Zustand, Axios y TanStack Query para gestionar estado, peticiones y caché de forma confiable.",
            "Apliqué arquitectura modular para facilitar crecimiento a largo plazo y colaboración entre equipos."
          ],
          techStack: ["React.js", "TypeScript", "Ant Design", "Zustand", "Axios", "TanStack Query", "Vite", "Arquitectura Modular"],
          demo: "https://data.michoacan.gob.mx/",
          tags: ["React.js", "TypeScript", "Ant Design", "Zustand", "Axios", "TanStack Query", "Vite", "Arquitectura Modular"],
          type: "web",
          titleLink: "https://data.michoacan.gob.mx/",
        },
        {
          id: 5,
          img: assetUrl("images/government/padron-beneficiarios/01-padron-beneficiarios-home.png"),
          img2: assetUrl("images/government/padron-beneficiarios/02-padron-beneficiarios-login.png"),
          img3: assetUrl("images/government/padron-beneficiarios/03-dashboard-inicio.png"),
          img4: assetUrl("images/government/padron-beneficiarios/04-padron-programa-lista.png"),
          img5: assetUrl("images/government/padron-beneficiarios/05-reporte-graficas-aprobadas.png"),
          title: "Padrón de beneficiarios",
          description: "Plataforma gubernamental en la que contribuí en frontend y backend para centralizar y gobernar el ciclo completo del beneficiario en todos los módulos operativos del sidebar izquierdo, desde el alta hasta la supervisión y reporteo.",
          longDescription: "Padrón de beneficiarios es una plataforma operativa de gobierno que consolida en un solo sistema todos los procesos críticos para administrar beneficiarios de programas sociales con trazabilidad y control. A través de los módulos visibles en el sidebar izquierdo, los equipos pueden gestionar alta de beneficiarios, validación personal y documental, catálogo y asignación a programas, revisión de elegibilidad, cambios de estatus, monitoreo de dispersiones y reportes analíticos bajo un flujo gobernado. La plataforma está orientada a reducir duplicidades, estandarizar la coordinación entre áreas y ofrecer a los tomadores de decisión una vista operativa auditable y en tiempo real sobre la ejecución de los programas.",
          role: "Arquitecto Front-End y Colaborador Full-Stack",
          responsibilities: [
            "Diseñé una arquitectura frontend modular alineada a cada módulo funcional del sidebar para escalar de forma sostenible.",
            "Implementé flujos de punta a punta para registro, validación, asignación y gobernanza de estatus de beneficiarios.",
            "Construí interfaces por rol y acciones protegidas para operadores, revisores y perfiles administrativos.",
            "Integré tableros de métricas y visualización de KPIs para auditoría, supervisión y toma de decisiones.",
            "Estandaricé componentes reutilizables y patrones de tablas para mantener consistencia y acelerar entregas."
          ],
          techStack: ["React.js", "TypeScript", "Ant Design", "Zustand", "TanStack Query", "Axios", "Vite", "Arquitectura Modular"],
          tags: ["React.js", "TypeScript", "Ant Design", "Zustand", "TanStack Query", "Axios", "Vite", "Arquitectura Modular"],
          type: "web",
        },
        {
          id: 3,
          img: assetUrl("images/talentonet/simonapp/simon1.webp"),
          img2: assetUrl("images/talentonet/simonapp/simon2.webp"),
          img3: assetUrl("images/talentonet/simonapp/simon3.webp"),
          img4: assetUrl("images/talentonet/simonapp/simon4.webp"),
          img5: assetUrl("images/talentonet/simonapp/simon5.webp"),
          img6: assetUrl("images/talentonet/simonapp/simon6.webp"),
          title: "SIMON",
          description: "SIMON es una aplicación en la que contribuí en frontend y backend para que nuestros clientes revisen sus consumos y realicen pagos.",
          longDescription: "SIMON es una aplicación integral de gestión de servicios públicos diseñada para facilitar su uso y fiabilidad. Permite a los clientes administrar sus cuentas, ver el historial de consumo y pagar facturas de forma segura. La aplicación se centra en la compatibilidad multiplataforma, ofreciendo una experiencia nativa tanto en iOS como en Android desde una única base de código. Las características clave incluyen notificaciones push para alertas de facturas, modo fuera de línea para ver datos pasados e integración segura de pasarela de pagos.",
          role: "Desarrollador Frontend",
          responsibilities: [
            "Migré la base de código heredada a versiones modernas de Angular e Ionic.",
            "Implementé flujos seguros de procesamiento de pagos y generación de recibos.",
            "Agregué capacidades fuera de línea y sincronización de datos utilizando almacenamiento local.",
            "Escribí pruebas unitarias y de integración para asegurar la estabilidad de la aplicación a través de las actualizaciones."
          ],
          techStack: ["Angular", "Ionic", "Capacitor", "TypeScript", "RxJS", "SASS"],
          demo: "https://play.google.com/store/apps/details?id=mx.com.divox.simonapp&hl=es_MX",
          tags: ["Angular", "Ionic", "Capacitor", "TypeScript", "RxJS", "SASS"],
          type: "mobile",
          titleLink: "https://play.google.com/store/apps/details?id=mx.com.divox.simonapp&hl=es_MX",
        },
      ] as ProjectItem[]
    },

    contact: {
      title: "Contacto",
      subtitle: "Abierto a oportunidades remotas de Product Ownership, liderazgo técnico e ingeniería Full-Stack.",
      availability: "Disponible para liderar productos, coordinar equipos de ingeniería y construir software listo para producción.",
      contactMe: "Contáctame",
      downloadResume: "Descargar CV",
      linkedin: "LinkedIn",
      github: "GitHub",
      name: "Nombre",
      namePlaceholder: "Juan Pérez",
      email: "Correo",
      emailPlaceholder: "juan@ejemplo.com",
      message: "Mensaje",
      messagePlaceholder: "Mensaje de reclutador o vacante...",
      send: "Enviar",
      sending: "Enviando...",
      success: "Enviado con Éxito",
      error: "Error al Enviar"
    },
    techInfrastructure: {
      title: "Portafolio Tecnológia e Infraestructura",
      subtitle: "Este portafolio está construido sobre una arquitectura lista para producción, priorizando el rendimiento, la escalabilidad y la mantenibilidad a largo plazo. Cada elección tecnológica refleja una decisión de ingeniería deliberada para garantizar la fiabilidad y la disponibilidad global.",
      frontend: {
        title: "Frontend Moderno",
        description: "Construido para velocidad y experiencia de usuario"
      },
      infrastructure: {
        title: "Infraestructura Cloud",
        description: "Escalable, segura y distribuida globalmente"
      },
      domainManagement: {
        title: "Gestión de Dominios y DNS",
        description: "Asegurando alta disponibilidad y enrutamiento seguro para acceso global"
      },
      items: {
        nextjs: "Estrategia de renderizado híbrido (SSR/SSG) para un rendimiento y SEO óptimos.",
        tailwindcss: "Arquitectura 'utility-first' para sistemas de diseño consistentes y escalables.",
        typescript: "Seguridad de tipos estricta que garantiza bases de código robustas y mantenibles.",
        s3: "Almacenamiento de objetos duradero para entrega de activos de alta disponibilidad.",
        cloudfront: "Red de entrega de contenido global que asegura acceso de baja latencia.",
        amplify: "Pipelines de CI/CD automatizados para despliegues continuos y fiables.",
        route53: "Gestión de DNS escalable para enrutamiento de alta disponibilidad.",
        ionos: "Integración de gestión de dominios para configuración de servicios fluida."
      }
    },
    footer: {
      rights: "Todos los derechos reservados.",
      role: "Product Owner · Ingeniero Full-Stack · Líder Técnico"
    }
  }
};
