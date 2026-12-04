import previewPortfolio from '../images/projects/previewPortifolio.webp';
import previewNarutoCard from '../images/projects/previewNarutoCard.webp';
import previewEneasOS from '../images/projects/previewEneasOS.webp';
import soonImage from '../images/soon.webp';

import degreeADS from '../images/certificados/DiplomaADS.webp';
import degreeESSD from '../images/certificados/DiplomaESSD.webp';
import degreeEC from '../images/certificados/DiplomaEC.webp';
import certificationAZ900 from '../images/certificados/certificationAZ900.webp';
import certificadoLaureaQuarto from '../images/certificados/certificadoLaureaQuarto.webp';
import certificadoLaureaQuinto from '../images/certificados/certificadoLaureaQuinto.webp';
import certificadoMedalhaMMDC from '../images/certificados/certificadoMedalhaMMDC.webp';

import iconEC from '../images/iconEC.webp';
import iconAZ900 from '../images/iconAZ900.webp';
import degreeIcon from '../images/DegreeIcon.webp';

import logoPalmLabs from '../images/logoPalmLabs.webp';
import tresAsesLogo from '../images/TresAsesLogo.webp';
import pmespLogo from '../images/pmespLogo.webp';
import decLogo from '../images/decLogo.webp';

import laureaQuintoGrau from '../images/laureaQuintoGrau.webp';
import laureaQuartoGrau from '../images/laureaQuartoGrau.webp';
import medalhaMMDC from '../images/medalhaMMDC.webp';

const TECH_ICONS = {
  python: {
    name: 'Python',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  html: {
    name: 'HTML5',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  css: {
    name: 'CSS3',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
  react: {
    name: 'React.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  angular: {
    name: 'Angular',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
  },
  java: {
    name: 'Java',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  },
  javascript: {
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  spring: {
    name: 'Spring Boot',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
  },
  github: {
    name: 'GitHub',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    needsLightBg: true,
  },
  bitbucket: {
    name: 'Bitbucket',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bitbucket/bitbucket-original.svg',
  },
  jenkins: {
    name: 'Jenkins',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg',
  },
  mysql: {
    name: 'MySQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg',
  },
  oracledb: {
    name: 'OracleDB',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg',
  },
  hibernate: {
    name: 'Hibernate',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hibernate/hibernate-original.svg',
  },
  maven: {
    name: 'Maven',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/maven/maven-original.svg',
  },
  junit: {
    name: 'JUnit 5',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/junit/junit-original.svg',
  },
  tailwind: {
    name: 'Tailwind CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  },
  nextjs: {
    name: 'Next.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
    needsLightBg: true,
  },
  docker: {
    name: 'Docker',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
  },
  typescript: {
    name: 'TypeScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  },
  azure: {
    name: 'Azure',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg',
  },
};

export const technologiesList = [
  TECH_ICONS.java,
  TECH_ICONS.spring,
  TECH_ICONS.react,
  TECH_ICONS.angular,
  TECH_ICONS.nextjs,
  TECH_ICONS.typescript,
  TECH_ICONS.javascript,
  TECH_ICONS.tailwind,
  TECH_ICONS.html,
  TECH_ICONS.css,
  TECH_ICONS.python,
  TECH_ICONS.hibernate,
  TECH_ICONS.maven,
  TECH_ICONS.junit,
  TECH_ICONS.oracledb,
  TECH_ICONS.mysql,
  TECH_ICONS.docker,
  TECH_ICONS.jenkins,
  TECH_ICONS.bitbucket,
  TECH_ICONS.github,
  TECH_ICONS.azure,
];

export const engineeringPractices = [
  'SOLID',
  'DDD',
  'Clean Architecture',
  'Hexagonal Architecture',
  'RESTful APIs',
  'JPA / JDBC',
  'Lombok',
  'Flyway',
  'Mockito',
  'XLR Release',
  'CI/CD',
];

export const contactLinks = {
  address: 'Vila Nova de Gaia, 4400-346 — Porto, Portugal',
  email: 'lucaseneasmarco@gmail.com',
  phone: '+351 961 775 710',
  whatsappUrl: 'https://wa.me/5511989068301',
  linkedinUrl: 'https://www.linkedin.com/in/lucas-eneas',
  cvUrl:
    'https://www.canva.com/design/DAF41yKOv7Q/Tuuvd_jZ0WZI8GZQkAWRQw/view?utm_content=DAF41yKOv7Q&utm_campaign=designshare&utm_medium=link&utm_source=editor',
  githubUrl: 'https://github.com/lucaseneas',
};

export const localizedContent = {
  pt: {
    skipLink: 'Pular para o conteúdo principal',
    ui: {
      mainNavLabel: 'Navegação principal',
      homeLogoLabel: 'Lucas Eneas - Voltar ao início',
      openMenuLabel: 'Abrir menu de navegação',
      closeMenuLabel: 'Fechar menu de navegação',
      switchToLight: 'Ativar tema claro',
      switchToDark: 'Ativar tema escuro',
      switchLanguageLabel: 'Mudar idioma para inglês',
      viewCertificate: 'Ver Certificado',
      viewProject: 'Ver Projeto',
      closeModalLabel: 'Fechar visualização do certificado',
      certificatePrefix: 'Certificado',
      techUsedLabel: 'Tecnologias utilizadas:',
      experienceTabsLabel: 'Empresas e instituições',
      backToTop: 'Voltar ao topo ↑',
      copyright: 'Todos os direitos reservados.',
    },
    navLinks: [
      { href: '#home', label: 'Home' },
      { href: '#about', label: 'Sobre' },
      { href: '#projects', label: 'Projetos' },
      { href: '#jobs', label: 'Experiências' },
      { href: '#awards', label: 'Premiações' },
      { href: '#degrees', label: 'Formação' },
      { href: '#courses', label: 'Cursos' },
      { href: '#contact', label: 'Contato' },
    ],
    hero: {
      greeting: 'Olá, eu sou o',
      firstName: 'LUCAS ENEAS',
      lastName: 'MARCOVECHIO',
      role: 'Full Stack Developer @ Natixis in Portugal',
      welcome: 'Seja bem-vindo ao meu Portfólio',
      primaryCta: 'Ver Projetos',
      secondaryCta: 'Entrar em Contato',
    },
    about: {
      heading: 'Sobre Mim',
      paragraphs: [
        'Desenvolvedor Full Stack com 4 anos de experiência projetando, construindo e implantando aplicações web robustas. Altamente qualificado no desenvolvimento de sistemas Back-End escaláveis com Java e o ecossistema Spring Boot, aliados a tecnologias Front-End modernas como React, Angular, Next.js e TypeScript para entregar interfaces fluidas e centradas no usuário.',
        'Experiência na otimização de performance, implementação de arquiteturas limpas (SOLID, DDD, Clean Architecture e Hexagonal Architecture) e automação de pipelines de CI/CD. Apaixonado por resolver problemas complexos e entregar soluções de ponta a ponta com alta qualidade.',
      ],
      skillsTitle: 'Conhecimentos',
      practicesTitle: 'Arquitetura, APIs & DevOps',
      languagesTitle: 'Idiomas',
      languages: [
        { name: 'Português', level: 'Nativo / Bilíngue' },
        { name: 'Inglês', level: 'Profissional' },
        { name: 'Espanhol', level: 'Intermediário' },
      ],
    },
    projects: {
      heading: 'Projetos',
      items: [
        {
          id: 'portfolio',
          image: previewPortfolio,
          title: 'Site Portfólio',
          description:
            'Site de portfólio pessoal para apresentação profissional, reunindo projetos, experiências, formação e certificações. Construído em React.js, HTML5, CSS3 e JavaScript.',
          technologies: [TECH_ICONS.html, TECH_ICONS.css, TECH_ICONS.react, TECH_ICONS.javascript],
          link: '#home',
          statusLabel: 'Você está aqui',
        },
        {
          id: 'naruto-card',
          image: previewNarutoCard,
          title: 'Naruto Card',
          description:
            'Projeto de um jogo de cartas baseado no anime Naruto, desenvolvido em React.js, disponível na versão web e totalmente responsivo para dispositivos móveis.',
          technologies: [TECH_ICONS.html, TECH_ICONS.css, TECH_ICONS.react, TECH_ICONS.javascript],
          link: '/naruto-card',
        },
        {
          id: 'eneas-os',
          image: previewEneasOS,
          title: 'Eneas-OS',
          description:
            'Simulação interativa de um sistema operacional inspirado no Windows, com ícones para currículos e projetos pessoais, construído em React.js (focado em Desktop).',
          technologies: [TECH_ICONS.html, TECH_ICONS.css, TECH_ICONS.react, TECH_ICONS.javascript],
          link: '/eneas-os',
        },
        {
          id: 'coming-soon',
          image: soonImage,
          title: 'Em Andamento',
          description:
            'Novo projeto em desenvolvimento focado em arquitetura full stack moderna, containerização e banco de dados relacional.',
          technologies: [TECH_ICONS.nextjs, TECH_ICONS.tailwind, TECH_ICONS.docker, TECH_ICONS.mysql],
          link: '',
          statusLabel: 'Em breve',
        },
      ],
    },
    experiences: {
      heading: 'Experiências Profissionais',
      items: [
        {
          id: 'Natixis',
          company: 'Natixis in Portugal',
          role: 'Full Stack Developer',
          period: 'Dez 2026 - Atual',
          location: 'Porto, Portugal',
          monogram: 'NX',
          highlights: [
            'Atuação como Full Stack Developer na Natixis in Portugal, contribuindo no desenvolvimento e evolução de aplicações corporativas de alta escala.',
          ],
        },
        {
          id: 'Quanteam',
          company: 'QUANTEAM - Portugal (RAINBOW PARTNERS Group)',
          role: 'Full Stack Developer',
          period: 'Dez 2025 - Dez 2026',
          location: 'Portugal',
          monogram: 'QT',
          highlights: [
            'Desenvolvimento e manutenção de aplicação web corporativa robusta projetada para gerenciar todo o ciclo de vida de aprovações de produtos financeiros.',
            'Projeto e implementação de serviços Back-End escaláveis com Java 17 e Spring Boot 3.5.5, aplicando SOLID, POO, DDD (Domain-Driven Design), Clean Architecture e Hexagonal Architecture.',
            'Construção e otimização de interfaces dinâmicas e responsivas com Angular 21 e TypeScript para operações financeiras de alta performance.',
            'Modelagem e soluções eficientes de banco de dados com OracleDB, JPA e Hibernate, utilizando Lombok e Maven.',
            'Implementação e manutenção de pipelines de CI/CD utilizando Jenkins e XLR Release para automatizar o processo de entrega de software.',
          ],
        },
        {
          id: 'DIGI',
          company: 'DIGI',
          role: 'Telecom Splicer',
          period: 'Dez 2024 - Nov 2025',
          location: 'Portugal',
          monogram: 'DG',
          highlights: ['Implantação e fusão de rede de fibra óptica FTTH.'],
        },
        {
          id: 'DEC',
          company: 'Diretoria de Ensino e Cultura PMESP',
          role: 'Full-Stack Developer',
          period: 'Jul 2022 - Ago 2024',
          location: 'São Paulo, Brasil',
          logo: decLogo,
          highlights: [
            'Projetei e implementei um sistema abrangente de gerenciamento de logística usando React e Java com Spring Boot, simplificando processos de inventário e melhorando a eficiência operacional.',
            'Desenvolvi e mantive o site do departamento utilizando WordPress, implementando recursos para publicação de eventos e regulamentos com gestão de conteúdo eficaz.',
            'Configurei e otimizei a infraestrutura de rede (TCP/IP), cabeamento e acesso à rede interna via Active Directory, garantindo a operação contínua dos serviços web e de TI.',
          ],
        },
        {
          id: 'PalmLabs',
          company: 'Palm Labs',
          role: 'Full-Stack Developer',
          period: 'Jun 2021 - Jun 2022',
          location: 'São Paulo, Brasil',
          logo: logoPalmLabs,
          highlights: [
            'Desenvolvimento de RESTful APIs escaláveis e seguras, com foco em boas práticas de arquitetura, versionamento, documentação e integração com bancos relacionais e não relacionais.',
            'Atuação em diversos projetos web com tarefas de Front-End e Back-End utilizando React, Angular, Java, Spring Boot e Python, com foco em performance e escalabilidade.',
            'Design e construção de páginas e aplicações sob medida para necessidades comerciais, entregando interfaces amigáveis e responsivas.',
          ],
        },
        {
          id: 'PMESP',
          company: 'Polícia Militar do Estado de São Paulo',
          role: 'Militar Estadual',
          period: 'Dez 2017 - Mai 2022',
          location: 'São Paulo, Brasil',
          logo: pmespLogo,
          highlights: [
            'Atuação no policiamento ostensivo e preservação da ordem pública.',
            'Suporte administrativo em controle de estoque, logística e assistência em telemática.',
          ],
        },
        {
          id: '3Ases',
          company: '3 Ases Comércio de Materiais de Higiene EPP',
          role: 'Auxiliar Administrativo',
          period: '2015 - 2017',
          location: 'São Paulo, Brasil',
          logo: tresAsesLogo,
          highlights: [
            'Vendas em licitações, controle de pagamentos, atendimento ao público, controle de caixa e gerenciamento de estoque.',
          ],
        },
      ],
    },
    awards: {
      heading: 'Premiações',
      items: [
        {
          id: 'laurea-5',
          title: 'Láurea de Mérito Pessoal de 5º Grau',
          badgeImage: laureaQuintoGrau,
          certificateImage: certificadoLaureaQuinto,
        },
        {
          id: 'laurea-4',
          title: 'Láurea de Mérito Pessoal de 4º Grau',
          badgeImage: laureaQuartoGrau,
          certificateImage: certificadoLaureaQuarto,
        },
        {
          id: 'mmdc',
          title: 'Medalha do Mérito Juventude Constitucionalista MMDC',
          badgeImage: medalhaMMDC,
          certificateImage: certificadoMedalhaMMDC,
        },
      ],
    },
    degrees: {
      heading: 'Formação & Certificações',
      ariaPrefix: 'Ver certificado de',
      items: [
        {
          id: 'ads',
          title: 'Análise e Desenvolvimento de Sistemas',
          institution: 'UNIP — Universidade Paulista',
          year: '2020 - 2022',
          certificateImage: degreeADS,
          icon: degreeIcon,
        },
        {
          id: 'pmesp',
          title: 'Técnico de Polícia Ostensiva e Preservação da Ordem Pública',
          institution: 'PMESP',
          year: '2017 - 2018',
          certificateImage: degreeESSD,
          icon: degreeIcon,
        },
        {
          id: 'az900',
          title: 'Azure Fundamentals AZ-900',
          institution: 'Microsoft',
          year: '2025',
          certificateImage: certificationAZ900,
          icon: iconAZ900,
        },
        {
          id: 'ec-malta',
          title: 'English Exchange',
          institution: 'EC - English School Malta',
          year: '2024',
          certificateImage: degreeEC,
          icon: iconEC,
        },
      ],
    },
    courses: {
      heading: 'Cursos',
      items: [
        {
          id: 'udemy-java-completo',
          href: 'https://www.udemy.com/certificate/UC-2e0e12dd-a187-46ff-8ea9-c1cde6aa671c/',
          title: 'Java Completo Programação Orientada a Objetos + Projetos (50h)',
          provider: 'Udemy',
        },
        {
          id: 'udemy-algoritmos',
          href: 'https://www.udemy.com/certificate/UC-a07dc80f-89a9-4e5b-a6a5-26ab2b7f520e/',
          title: 'Algoritmos e Lógica de Programação 2021',
          provider: 'Udemy',
        },
        {
          id: 'alura-git',
          href: 'https://cursos.alura.com.br/certificate/b4c33bbe-0f33-4cda-bdb7-3a10166fa12b',
          title: 'GIT: Controle e compartilhe seu Código',
          provider: 'Alura',
        },
        {
          id: 'alura-tdd',
          href: 'https://cursos.alura.com.br/certificate/3f6193e5-2e40-4fe2-94ac-b0ddd639da94',
          title: 'TDD e Java: Testes automatizados com JUnit',
          provider: 'Alura',
        },
        {
          id: 'coursera-usp-poo',
          href: 'https://www.coursera.org/account/accomplishments/verify/XTJGS3XC76H2?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course',
          title: 'USP – Laboratório de Programação Orientada a Objetos – Parte 1',
          provider: 'Coursera',
        },
        {
          id: 'alura-java-se7',
          href: 'https://cursos.alura.com.br/degree/certificate/9e22dfae-de1d-4345-be75-6e5a824d8117',
          title: 'USP – Formação para Certificação Java SE 7 Programmer (80h)',
          provider: 'Alura',
        },
        {
          id: 'alura-spring',
          href: 'https://cursos.alura.com.br/degree/certificate/f81b3877-8e2a-4c61-be8b-5bf7d67ba9fa',
          title: 'Formação Spring Framework (130h)',
          provider: 'Alura',
        },
        {
          id: 'usp-web',
          href: 'https://portalservicos.usp.br/iddigital/6P8N-9BSX-WCR7-LRZR',
          title: 'USP – Interfaces Web com HTML, CSS e JavaScript EAD (30h)',
          provider: 'USP',
        },
      ],
    },
    contact: {
      heading: 'Contato',
      addressLabel: 'Endereço',
      emailLabel: 'Email',
      phoneLabel: 'Celular',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
    },
  },
  en: {
    skipLink: 'Skip to main content',
    ui: {
      mainNavLabel: 'Main navigation',
      homeLogoLabel: 'Lucas Eneas - Back to top',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
      switchLanguageLabel: 'Switch language to Portuguese',
      viewCertificate: 'View Certificate',
      viewProject: 'View Project',
      closeModalLabel: 'Close certificate viewer',
      certificatePrefix: 'Certificate',
      techUsedLabel: 'Technologies used:',
      experienceTabsLabel: 'Companies and institutions',
      backToTop: 'Back to top ↑',
      copyright: 'All rights reserved.',
    },
    navLinks: [
      { href: '#home', label: 'Home' },
      { href: '#about', label: 'About' },
      { href: '#projects', label: 'Projects' },
      { href: '#jobs', label: 'Experience' },
      { href: '#awards', label: 'Awards' },
      { href: '#degrees', label: 'Education' },
      { href: '#courses', label: 'Courses' },
      { href: '#contact', label: 'Contact' },
    ],
    hero: {
      greeting: "Hi, I'm",
      firstName: 'LUCAS ENEAS',
      lastName: 'MARCOVECHIO',
      role: 'Full Stack Developer @ Natixis in Portugal',
      welcome: 'Welcome to my Portfolio',
      primaryCta: 'View Projects',
      secondaryCta: 'Get in Touch',
    },
    about: {
      heading: 'About Me',
      paragraphs: [
        'Full-Stack Developer with 4 years of experience designing, building, and deploying robust web applications. Highly skilled in developing scalable Back-End systems using Java and the Spring Boot ecosystem, paired with modern Front-End technologies such as React, Angular, Next.js, and TypeScript to deliver seamless, user-centric interfaces.',
        'Adept at optimizing application performance, implementing clean architectures (SOLID, DDD, Clean Architecture, and Hexagonal Architecture), and streamlining CI/CD pipelines. Passionate about solving complex problems and delivering high-quality, end-to-end software solutions.',
      ],
      skillsTitle: 'Technical Skills',
      practicesTitle: 'Architecture, APIs & DevOps',
      languagesTitle: 'Languages',
      languages: [
        { name: 'Portuguese', level: 'Native / Bilingual' },
        { name: 'English', level: 'Professional Working' },
        { name: 'Spanish', level: 'Limited Working' },
      ],
    },
    projects: {
      heading: 'Projects',
      items: [
        {
          id: 'portfolio',
          image: previewPortfolio,
          title: 'Portfolio Website',
          description:
            'Personal portfolio website built to showcase projects, work experience, education, and certifications using React.js, HTML5, CSS3, and JavaScript.',
          technologies: [TECH_ICONS.html, TECH_ICONS.css, TECH_ICONS.react, TECH_ICONS.javascript],
          link: '#home',
          statusLabel: 'You are here',
        },
        {
          id: 'naruto-card',
          image: previewNarutoCard,
          title: 'Naruto Card',
          description:
            'Card game project inspired by the Naruto anime, built with React.js, available on the web and fully responsive for mobile devices.',
          technologies: [TECH_ICONS.html, TECH_ICONS.css, TECH_ICONS.react, TECH_ICONS.javascript],
          link: '/naruto-card',
        },
        {
          id: 'eneas-os',
          image: previewEneasOS,
          title: 'Eneas-OS',
          description:
            'Interactive Windows-inspired operating system simulation featuring desktop icons for resumes and personal projects, built with React.js.',
          technologies: [TECH_ICONS.html, TECH_ICONS.css, TECH_ICONS.react, TECH_ICONS.javascript],
          link: '/eneas-os',
        },
        {
          id: 'coming-soon',
          image: soonImage,
          title: 'In Progress',
          description:
            'Upcoming project focused on modern full-stack architecture, containerization, and relational database modeling.',
          technologies: [TECH_ICONS.nextjs, TECH_ICONS.tailwind, TECH_ICONS.docker, TECH_ICONS.mysql],
          link: '',
          statusLabel: 'Coming soon',
        },
      ],
    },
    experiences: {
      heading: 'Work Experience',
      items: [
        {
          id: 'Natixis',
          company: 'Natixis in Portugal',
          role: 'Full Stack Developer',
          period: 'Dec 2026 - Present',
          location: 'Porto, Portugal',
          monogram: 'NX',
          highlights: [
            'Working as a Full Stack Developer at Natixis in Portugal, contributing to the development and evolution of enterprise-scale web applications.',
          ],
        },
        {
          id: 'Quanteam',
          company: 'QUANTEAM - Portugal (RAINBOW PARTNERS Group)',
          role: 'Full Stack Developer',
          period: 'Dec 2025 - Dec 2026',
          location: 'Portugal',
          monogram: 'QT',
          highlights: [
            'Developed and maintained a robust enterprise web application designed to manage the complete lifecycle of financial product approvals.',
            'Designed and implemented scalable Back-End services using Java 17 and Spring Boot 3.5.5, adhering to SOLID principles, OOP, DDD (Domain-Driven Design), Clean Architecture, and Hexagonal Architecture.',
            'Built and optimized dynamic, responsive user interfaces with Angular 21 and TypeScript for high-performance financial operations.',
            'Engineered efficient database solutions with OracleDB, JPA, and Hibernate, utilizing Lombok and Maven to streamline development.',
            'Implemented and maintained CI/CD pipelines using Jenkins and XLR Release to automate software delivery.',
          ],
        },
        {
          id: 'DIGI',
          company: 'DIGI',
          role: 'Telecom Splicer',
          period: 'Dec 2024 - Nov 2025',
          location: 'Portugal',
          monogram: 'DG',
          highlights: ['Deployment of FTTH fiber optic network.'],
        },
        {
          id: 'DEC',
          company: 'Diretoria de Ensino e Cultura PMESP',
          role: 'Full-Stack Developer',
          period: 'Jul 2022 - Aug 2024',
          location: 'São Paulo, Brazil',
          logo: decLogo,
          highlights: [
            'Designed and implemented a comprehensive logistics management system using React and Java with Spring Boot, streamlining inventory management and improving operational efficiency.',
            "Developed and maintained the department's website using WordPress, implementing features for event and regulation publishing with effective content management.",
            "Configured and optimized the department's network infrastructure, including TCP/IP networks, cabling, and internal access via Active Directory.",
          ],
        },
        {
          id: 'PalmLabs',
          company: 'Palm Labs',
          role: 'Full-Stack Developer',
          period: 'Jun 2021 - Jun 2022',
          location: 'São Paulo, Brazil',
          logo: logoPalmLabs,
          highlights: [
            'Developed scalable and secure RESTful APIs focusing on architecture best practices, versioning, documentation, and relational/non-relational database integration.',
            'Contributed across Front-End and Back-End web applications using React, Angular, Java, Spring Boot, and Python, ensuring high performance and scalability.',
            'Designed and built bespoke web pages and applications tailored to business needs with responsive, user-friendly interfaces.',
          ],
        },
        {
          id: 'PMESP',
          company: 'Polícia Militar do Estado de São Paulo',
          role: 'Military Police',
          period: 'Dec 2017 - May 2022',
          location: 'São Paulo, Brazil',
          logo: pmespLogo,
          highlights: [
            'Performed active duty for public order preservation.',
            'Handled administrative tasks, stock control, logistics support, and telematics assistance.',
          ],
        },
        {
          id: '3Ases',
          company: '3 Ases Comércio de Materiais de Higiene EPP',
          role: 'Administrative Assistant',
          period: '2015 - 2017',
          location: 'São Paulo, Brazil',
          logo: tresAsesLogo,
          highlights: [
            'Public tender sales, payment control, customer service, cash register management, and inventory control.',
          ],
        },
      ],
    },
    awards: {
      heading: 'Awards & Honors',
      items: [
        {
          id: 'laurea-5',
          title: '5th Degree Personal Merit Laureate',
          badgeImage: laureaQuintoGrau,
          certificateImage: certificadoLaureaQuinto,
        },
        {
          id: 'laurea-4',
          title: '4th Degree Personal Merit Laureate',
          badgeImage: laureaQuartoGrau,
          certificateImage: certificadoLaureaQuarto,
        },
        {
          id: 'mmdc',
          title: 'MMDC Constitutionalist Youth Merit Medal',
          badgeImage: medalhaMMDC,
          certificateImage: certificadoMedalhaMMDC,
        },
      ],
    },
    degrees: {
      heading: 'Education & Certifications',
      ariaPrefix: 'View certificate for',
      items: [
        {
          id: 'ads',
          title: 'Systems Analysis and Development',
          institution: 'UNIP — Paulista University',
          year: '2020 - 2022',
          certificateImage: degreeADS,
          icon: degreeIcon,
        },
        {
          id: 'pmesp',
          title: 'Technical Degree in Public Safety & Order Preservation',
          institution: 'PMESP',
          year: '2017 - 2018',
          certificateImage: degreeESSD,
          icon: degreeIcon,
        },
        {
          id: 'az900',
          title: 'Azure Fundamentals AZ-900',
          institution: 'Microsoft',
          year: '2025',
          certificateImage: certificationAZ900,
          icon: iconAZ900,
        },
        {
          id: 'ec-malta',
          title: 'English Exchange',
          institution: 'EC - English School Malta',
          year: '2024',
          certificateImage: degreeEC,
          icon: iconEC,
        },
      ],
    },
    courses: {
      heading: 'Courses',
      items: [
        {
          id: 'udemy-java-completo',
          href: 'https://www.udemy.com/certificate/UC-2e0e12dd-a187-46ff-8ea9-c1cde6aa671c/',
          title: 'Complete Java Object-Oriented Programming + Projects (50h)',
          provider: 'Udemy',
        },
        {
          id: 'udemy-algoritmos',
          href: 'https://www.udemy.com/certificate/UC-a07dc80f-89a9-4e5b-a6a5-26ab2b7f520e/',
          title: 'Algorithms and Programming Logic 2021',
          provider: 'Udemy',
        },
        {
          id: 'alura-git',
          href: 'https://cursos.alura.com.br/certificate/b4c33bbe-0f33-4cda-bdb7-3a10166fa12b',
          title: 'GIT: Version Control & Code Sharing',
          provider: 'Alura',
        },
        {
          id: 'alura-tdd',
          href: 'https://cursos.alura.com.br/certificate/3f6193e5-2e40-4fe2-94ac-b0ddd639da94',
          title: 'TDD and Java: Automated Testing with JUnit',
          provider: 'Alura',
        },
        {
          id: 'coursera-usp-poo',
          href: 'https://www.coursera.org/account/accomplishments/verify/XTJGS3XC76H2?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course',
          title: 'USP – Object-Oriented Programming Lab – Part 1',
          provider: 'Coursera',
        },
        {
          id: 'alura-java-se7',
          href: 'https://cursos.alura.com.br/degree/certificate/9e22dfae-de1d-4345-be75-6e5a824d8117',
          title: 'USP – Java SE 7 Programmer Certification Track (80h)',
          provider: 'Alura',
        },
        {
          id: 'alura-spring',
          href: 'https://cursos.alura.com.br/degree/certificate/f81b3877-8e2a-4c61-be8b-5bf7d67ba9fa',
          title: 'Spring Framework Track (130h)',
          provider: 'Alura',
        },
        {
          id: 'usp-web',
          href: 'https://portalservicos.usp.br/iddigital/6P8N-9BSX-WCR7-LRZR',
          title: 'USP – Web Interfaces with HTML, CSS & JavaScript (30h)',
          provider: 'USP',
        },
      ],
    },
    contact: {
      heading: 'Contact',
      addressLabel: 'Location',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
    },
  },
};
