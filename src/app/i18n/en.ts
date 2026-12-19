import { Translations } from './types';

export const EN: Translations = {
  meta: {
    siteName: 'Eya Gharbi',
    defaultDescription: 'Eya GHARBI — Full Stack Developer · Angular · Spring Boot · NestJS · Next.js',
    routes: {
      home: {
        title: 'Home — Full Stack Developer',
        description: 'Professional portfolio of Eya GHARBI, Full Stack Developer and Software Engineering student at ISAMM.'
      },
      about: {
        title: 'About — Background & Experience',
        description: 'Discover my academic background, work experiences, and passion for software engineering.'
      },
      skills: {
        title: 'Technical Skills',
        description: 'Overview of my full stack, database, mobile, AI, DevOps, and game development skills.'
      },
      projects: {
        title: 'Projects',
        description: 'Explore my full stack, mobile, desktop, AI, and Unity game development projects.'
      },
      interests: {
        title: 'Interests',
        description: 'What drives my engineering choices beyond code.'
      },
      contact: {
        title: 'Contact — Let\'s Work Together',
        description: 'Get in touch to discuss your development projects or opportunities.'
      }
    }
  },
  nav: {
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    interests: 'Interests',
    contact: 'Contact',
    toggleMenu: 'Toggle navigation',
    switchLangLabel: 'Switch language to French',
    switchThemeToDark: 'Switch to dark mode',
    switchThemeToLight: 'Switch to light mode'
  },
  hero: {
    availability: 'Available for new opportunities',
    phrases: [
      'Angular · NestJS · Next.js',
      'Engineering Student @ ISAMM · ISET Radès Alumna',
      'Applied AI · Software Architecture',
      'Open to full-time opportunities'
    ],
    downloadCv: 'Download CV',
    contactMe: 'Contact Me',
    profilesLabel: 'Profiles:',
    imageAlt: 'Eya GHARBI — Full Stack Developer',
    scroll: 'Scroll'
  },
  about: {
    title: 'About Me',
    tabsAria: 'About sections',
    tabBio: 'Bio',
    tabWork: 'Experience',
    tabEducation: 'Education',
    bioHtml:
      'Holder of a <strong>Bachelor\'s degree in Information Technology</strong> from <strong>ISET Radès</strong> ' +
      'and currently a <strong>1st-year Software Engineering student at ISAMM</strong>. ' +
      'During my graduation internship at <strong>SolidWall Consulting</strong>, I designed <strong>SolidMaint</strong> — ' +
      'a B2B maintenance management platform featuring an AI module powered by <strong>LLaMA 3.3 70B</strong>. ' +
      'I am looking to join an ambitious team to contribute to high-impact projects.',
    highlights: [
      'Modern full-stack web application development',
      'Secure REST API design and scalable software architecture',
      'Integration of practical artificial intelligence solutions',
      'Automated testing, performance tuning, and DevOps best practices'
    ],
    contactMe: 'Contact Me',
    downloadCv: 'Download CV',
    badgeWork: 'Experience',
    badgeEdu: 'Education',
    experiences: [
      {
        id: 1,
        title: 'Full Stack Developer Intern — Final Year Project',
        company: 'SolidWall Consulting, Ben Arous',
        period: 'Feb 2026 - May 2026',
        description:
          'Co-designed and built SolidMaint, an intelligent B2B maintenance contract management platform. Integrated an AI module powered by LLaMA 3.3 70B via Groq Cloud, RBAC authentication, WebSocket messaging, and PDF report generation.',
        technologies: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'Prisma', 'LLaMA 3.3 70B', 'Groq Cloud', 'WebSocket', 'Tailwind CSS', 'Vitest', 'Playwright'],
        type: 'work'
      },
      {
        id: 2,
        title: 'Full Stack Developer Intern',
        company: 'National Center of Informatics (CNI)',
        period: 'Jan 2025 - Feb 2025',
        description:
          'Developed a leave management web application with Angular and Spring Boot, featuring a RESTful API and JWT authentication.',
        technologies: ['Angular', 'Spring Boot', 'MySQL', 'JPA/Hibernate', 'JWT'],
        type: 'work'
      },
      {
        id: 3,
        title: 'Project Management Trainer',
        company: 'USAID, Ma3an — YLN Program',
        period: 'Jul 2024 - Nov 2024',
        description:
          'Led project management workshops and mentored participants to turn ideas into concrete action plans.',
        technologies: ['Project Management', 'Training', 'Facilitation'],
        type: 'work'
      },
      {
        id: 4,
        title: 'IT Support Intern',
        company: 'Tunisian Company of Electricity and Gas (STEG)',
        period: 'Jan 2024 - Feb 2024',
        description:
          'Provided technical support: workstation formatting, operating system installation, and end-user assistance.',
        technologies: ['Technical Support', 'Windows', 'Operating Systems'],
        type: 'work'
      },
      {
        id: 7,
        title: 'Engineering Cycle — Software Engineering & AI',
        company: 'ISAMM — Higher Institute of Multimedia Arts of Manouba',
        period: 'Sep 2026 - Present',
        description:
          'First year of the national engineering cycle, focusing on software engineering, artificial intelligence, and distributed systems.',
        technologies: ['Artificial Intelligence', 'Software Engineering', 'Software Architecture', 'Distributed Systems', 'Machine Learning'],
        type: 'education'
      },
      {
        id: 5,
        title: 'National Bachelor\'s in Information Technology',
        company: 'ISET Radès — Major: Information Systems Development',
        period: '2023 - 2026',
        description:
          'Training in information systems, web, and mobile development. Final-year project: SolidMaint — an AI-powered B2B platform at SolidWall Consulting. Graduated with honors.',
        technologies: ['Java', 'Angular', 'Spring Boot', 'NestJS', 'Next.js', 'Python', 'Databases', 'UML', 'Agile Scrum'],
        type: 'education'
      },
      {
        id: 6,
        title: 'Baccalaureate in Computer Science — Honors',
        company: 'Zaahrouni High School',
        period: '2019 - 2023',
        description:
          'Core foundations in computer science, algorithms, and mathematics. Graduated with honors.',
        technologies: ['Algorithms', 'Programming', 'Mathematics'],
        type: 'education'
      }
    ]
  },
  skills: {
    title: 'My Skills',
    subtitle: 'An overview of my technical and professional capabilities',
    categories: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Databases',
      mobile: 'Mobile',
      tools: 'Tools & Methodologies',
      ai: 'Artificial Intelligence',
      gamedev: 'Game Dev & AR'
    },
    softSkillsTitle: 'Professional Skills',
    softSkills: [
      { name: 'Project Management', icon: 'fas fa-tasks', description: 'Planning and project tracking' },
      { name: 'Training', icon: 'fas fa-chalkboard-teacher', description: 'Facilitation and mentoring' },
      { name: 'Communication', icon: 'fas fa-comments', description: 'Clear team collaboration' },
      { name: 'Problem Solving', icon: 'fas fa-puzzle-piece', description: 'Analysis and innovative solutions' }
    ]
  },
  projects: {
    title: 'My Projects',
    subtitle: 'Explore my software engineering builds and real-world applications',
    searchPlaceholder: 'Search a project...',
    featuredTitle: 'Featured Projects',
    featuredBadge: 'Featured',
    viewDetails: 'View details',
    code: 'Code',
    viewCode: 'View code',
    demo: 'Demo',
    viewDemo: 'View demo',
    post: 'Post',
    viewPost: 'View post',
    details: 'Details',
    close: 'Close',
    techUsedTitle: 'Technologies used',
    infoTitle: 'Project details',
    startDate: 'Start:',
    endDate: 'End:',
    statusLabel: 'Status:',
    categoryLabel: 'Category:',
    noResultsTitle: 'No projects found',
    noResultsSubtitle: 'Try adjusting your search or filter criteria',
    prevPage: 'Previous page',
    nextPage: 'Next page',
    pageWord: 'Page',
    projectsCountWord: 'projects',
    categories: {
      all: 'All projects',
      web: 'Web',
      mobile: 'Mobile',
      desktop: 'Desktop',
      game: 'Games'
    },
    statuses: {
      completed: 'Completed',
      'in-progress': 'In progress',
      planned: 'Planned'
    },
    ariaCode: 'Source code of',
    ariaDemo: 'Live demo of',
    ariaPost: 'LinkedIn post for',
    ariaDetails: 'Details of',
    items: {
      1: {
        title: 'Leave Management Web Application',
        description: 'Web application for managing employee leave requests built with Angular and Spring Boot.',
        detailedDescription:
          'End-to-end leave management application built during my internship at the National Center of Informatics (CNI). Features JWT authentication, responsive Angular UI, Spring Boot RESTful API, MySQL database modeling with JPA/Hibernate, and a leave approval workflow.'
      },
      2: {
        title: 'Academic Project Management — Mobile',
        description: 'Mobile app for tracking and managing educational projects.',
        detailedDescription:
          'Mobile application dedicated to academic project management. Includes push notifications, offline consultation, photo uploads, and geolocation for field projects.',
        technologies: ['Android', 'Angular', 'TypeScript', 'Kotlin', 'MongoDB']
      },
      3: {
        title: 'Academic Project Management — Web',
        description: 'Web platform for administering and monitoring educational projects.',
        detailedDescription:
          'Comprehensive web platform for administrative project tracking. Includes an advanced admin interface, PDF report generation, user management, and an analytics dashboard.'
      },
      4: {
        title: 'SymBook E-Commerce Platform',
        description: 'Online bookstore built with Symfony.',
        detailedDescription:
          'Full-featured online bookstore developed with Symfony. Includes email-verified authentication, Stripe payments, Google OAuth2, shopping cart management, dynamic admin dashboard, and advanced search.'
      },
      5: {
        title: 'HelloCommerce E-Commerce Platform',
        description: 'Full-stack e-commerce platform with advanced category and subcategory management.',
        detailedDescription:
          'Full-stack e-commerce application built with Spring Boot (backend) and Angular (frontend). Features product, category, and subcategory management, filtered search, cart & orders, admin panel, analytics, email/Google OAuth2 authentication, Stripe payments, inventory management, and a RESTful MySQL architecture.',
        technologies: ['Spring Boot', 'Angular', 'MySQL', 'Stripe', 'OAuth2', 'Bootstrap', 'Categories', 'Subcategories', 'Products']
      },
      6: {
        title: 'ISET Radès Training Sessions Manager',
        description: 'Management system for organizing training sessions at ISET Radès.',
        detailedDescription:
          'Web application developed to manage training sessions at ISET Radès, handling scheduling, participant tracking, and educational resources.'
      },
      7: {
        title: 'Tunisair Flight Management',
        description: 'Desktop application for airline flight management with enhanced security.',
        detailedDescription:
          'Java desktop application built with JavaFX and SceneBuilder to manage Tunisair flights, passengers, bookings, and statistics. Features BCrypt password hashing and role-based access control.',
        technologies: ['Java', 'JavaFX', 'SceneBuilder', 'MySQL', 'JDBC', 'BCrypt', 'Role Management']
      },
      8: {
        title: 'Python Math Game',
        description: 'Educational math game developed with Python and Pygame.',
        detailedDescription:
          'Fun educational application to practice math across multiple difficulty levels, featuring random operation generation, scoring, and player progression.',
        technologies: ['Python', 'Pygame', 'Algorithms', 'UI/UX']
      },
      9: {
        title: 'ISET Radès Student Clubs Manager',
        description: 'Full-stack platform for managing university student clubs.',
        detailedDescription:
          'Full-stack application built with Spring Boot, Angular 19, and MySQL to manage student club members, activities, and events at ISET Radès.'
      },
      10: {
        title: 'Ordonna: Connecting Patients & Pharmacies',
        description: 'React Native mobile app for managing prescriptions and pharmacy orders.',
        detailedDescription:
          'Ordonna is a React Native mobile application that simplifies prescription and pharmacy order management.\n\nFor patients: view prescriptions, track orders, and locate nearby pharmacies.\nFor pharmacists: manage incoming orders, track inventory, and monitor daily statistics.\n\nTech stack: React Native 0.81 & Expo SDK 54, React Navigation v7 (stack & bottom tabs), Zustand v5, AsyncStorage (offline persistence), React Native Maps, expo-location, expo-image-picker.'
      },
      12: {
        title: 'SolidMaint — B2B Maintenance Management',
        description: 'B2B web platform for maintenance contract management with integrated AI assistance, built during my final-year internship at SolidWall Consulting.',
        detailedDescription:
          'Complete B2B platform developed in a pair during my graduation internship at SolidWall Consulting.\nFeatures: contract management, Kanban ticket tracking, real-time WebSocket messaging, and an AI assistant powered by LLaMA 3.3 70B (Groq Cloud) for automatic request classification with confidence scores, blocker analysis, and knowledge-base article generation.\nRobust AI pipeline: PII anonymization, MD5 caching, retry with exponential backoff, rate limiting, and full traceability.\nRBAC authentication, Google/GitHub OAuth, activity logs, analytics dashboards, and PDF reports.\nTesting: Vitest unit tests, Playwright E2E, Grafana k6 load testing, and OWASP ZAP security scans.'
      },
      13: {
        title: 'Escape Lab — Educational Escape Game (Unity)',
        description: 'Narrative 2D escape game with 2 levels (Astronomy & Biology) built with Unity and C#, featuring drag-and-drop puzzles, async QR scanning, and Augmented Reality overlays.',
        detailedDescription:
          'Escape Lab is an educational 2D escape game built with Unity and C# (playable on PC & Android).\nTwo-level scenario:\n• Level 1 — Astronomical Observatory: linear 5-minute progression with a drag-and-drop solar system puzzle (Fisher-Yates shuffle), progressive questions, AR QR scan, and access-card unlock.\n• Level 2 — Biology Laboratory: hybrid 7-minute structure (central organ/function lock followed by 3 clues in any order with -20 s penalties), interactive blood-flow challenge, ARIA\'s testament with a moral choice (dual ending), and a 1–3 star rating.\nArchitecture & engineering: event-driven decoupling via UnityEvent + dynamic listeners, global interaction lock (Interactable.bloque), persistent cross-scene inventory, and externalized QR data using ScriptableObject.\nQR scan & AR: asynchronous ZXing decoding via Task.Run (zero UI freeze), dynamic AR overlay tracking QR corners (rotation/mirror correction), normalized fallback mode with anti-bruteforce lockout, and a progressive hint system (Bolt).',
        technologies: ['Unity', 'C#', 'ZXing', 'Augmented Reality (AR)', 'ScriptableObject', 'UnityEvent', 'Android', 'UI/UX']
      }
    }
  },
  interests: {
    eyebrow: 'What drives me',
    title: 'Interests',
    subtitle: 'Beyond code — what shapes my engineering choices',
    items: [
      {
        icon: 'fas fa-brain',
        title: 'Artificial Intelligence',
        description: 'Passionate about LLMs, prompt engineering, and applied AI in real-world software.',
        anecdote: 'Integrated an AI module in SolidMaint using LLaMA 3.3 70B — automatic ticket classification with confidence scores via Groq Cloud.',
        color: '#8b5cf6'
      },
      {
        icon: 'fas fa-code',
        title: 'Software Engineering',
        description: 'I love designing clean architectures, exploring modern frameworks, and solving hard technical problems.',
        anecdote: '12+ projects delivered in 3 years, from Java desktop apps to cloud-native B2B platforms with NestJS and Next.js.',
        color: '#3b82f6'
      },
      {
        icon: 'fas fa-mobile-alt',
        title: 'Mobile Development',
        description: 'Building smooth and intuitive cross-platform mobile experiences with React Native and Expo.',
        anecdote: 'Ordonna — a prescription management app connecting patients and pharmacies with geolocation and live order tracking.',
        color: '#14b8a6'
      },
      {
        icon: 'fas fa-shield-alt',
        title: 'Application Security',
        description: 'Focused on OWASP best practices and designing resilient, secure APIs.',
        anecdote: 'Integrated OWASP ZAP security scans into SolidMaint\'s CI pipeline alongside Playwright and Grafana k6.',
        color: '#f59e0b'
      },
      {
        icon: 'fas fa-graduation-cap',
        title: 'Continuous Learning',
        description: 'Always learning — official docs, side projects, and emerging technologies.',
        anecdote: 'Picked up NestJS, Next.js, Docker, and Prisma independently within weeks during my internship at SolidWall Consulting.',
        color: '#10b981'
      },
      {
        icon: 'fas fa-users',
        title: 'Teamwork & Mentoring',
        description: 'Experienced in Agile Scrum, pair programming, and leading technical workshops.',
        anecdote: 'Project management trainer for the USAID/Ma3an YLN program — mentoring participants over 4 months.',
        color: '#ec4899'
      }
    ]
  },
  contact: {
    title: 'Let\'s Work Together',
    subtitle: 'Let\'s discuss your next project or opportunity',
    sidebarTitle: 'Get in Touch',
    sidebarText: 'Feel free to reach out to discuss your projects or ask any questions.',
    followMe: 'Follow me',
    downloadCv: 'Download my CV',
    formTitle: 'Send a Message',
    formSubtitle: 'Fill out the form below and I will get back to you as soon as possible.',
    successTitle: 'Message sent!',
    successText: 'I will get back to you shortly.',
    errorTitle: 'Error!',
    errorText: 'Please fix the errors in the form.',
    nameLabel: 'Full name',
    namePlaceholder: 'Your full name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@email.com',
    subjectLabel: 'Subject',
    subjectPlaceholder: 'What is this about?',
    messageLabel: 'Message',
    messagePlaceholder: 'Describe your project or inquiry...',
    charactersUnit: 'characters',
    submit: 'Send message',
    submitting: 'Sending...',
    responseGuarantee: 'Response guaranteed within 24 hours',
    info: {
      emailTitle: 'Email',
      emailDesc: 'Send me an email anytime',
      phoneTitle: 'Phone',
      phoneDesc: 'Call me Monday through Friday',
      locationTitle: 'Location',
      locationValue: 'Tunis, Tunisia',
      locationDesc: '',
      availabilityTitle: 'Availability',
      availabilityValue: 'Full-time',
      availabilityDesc: 'Open to new opportunities'
    },
    errors: {
      required: 'This field is required',
      email: 'Invalid email format',
      minLength: 'Minimum {n} characters',
      maxLength: 'Maximum {n} characters'
    }
  },
  footer: {
    description:
      'Full Stack Developer · Software Engineering student at ISAMM. Passionate about software architecture and artificial intelligence.',
    navigationTitle: 'Navigation',
    contactTitle: 'Contact',
    location: 'Tunis, Tunisia',
    availability: 'Available — full-time',
    rights: 'All rights reserved.',
    scrollToTop: 'Back to top'
  }
};
