import { Translations } from './types';

export const FR: Translations = {
  meta: {
    siteName: 'Eya Gharbi',
    defaultDescription: 'Eya GHARBI — Développeuse Full Stack · Angular · Spring Boot · NestJS · Next.js',
    routes: {
      home: {
        title: 'Accueil — Développeuse Full Stack',
        description: 'Portfolio professionnel d\'Eya GHARBI, développeuse full stack et étudiante ingénieur à l\'ISAMM.'
      },
      about: {
        title: 'À propos — Mon Parcours',
        description: 'Découvrez mon parcours, mes expériences et ma passion pour le développement.'
      },
      skills: {
        title: 'Compétences Techniques',
        description: 'Mes compétences en développement full stack, bases de données, IA, mobile et jeux vidéo.'
      },
      projects: {
        title: 'Projets Réalisés',
        description: 'Découvrez mes projets de développement full stack, mobile, IA et jeux Unity.'
      },
      interests: {
        title: 'Centres d\'Intérêt',
        description: 'Ce qui me passionne au-delà du code.'
      },
      contact: {
        title: 'Contact — Travaillons Ensemble',
        description: 'Contactez-moi pour discuter de vos projets de développement.'
      }
    }
  },
  nav: {
    home: 'Accueil',
    about: 'À propos',
    skills: 'Compétences',
    projects: 'Projets',
    interests: 'Intérêts',
    contact: 'Contact',
    toggleMenu: 'Ouvrir ou fermer le menu',
    switchLangLabel: 'Passer la langue en anglais',
    switchThemeToDark: 'Activer le mode sombre',
    switchThemeToLight: 'Activer le mode clair'
  },
  hero: {
    availability: 'Disponible pour de nouvelles opportunités',
    phrases: [
      'Angular · NestJS · Next.js',
      'Ingénieure @ ISAMM · Diplômée ISET Radès',
      'IA appliquée · Architecture logicielle',
      'Ouverte aux opportunités full-time'
    ],
    downloadCv: 'Télécharger CV',
    contactMe: 'Me contacter',
    profilesLabel: 'Profils :',
    imageAlt: 'Eya GHARBI — Développeuse Full Stack',
    scroll: 'Scroll'
  },
  about: {
    title: 'À Propos de Moi',
    tabsAria: 'Sections à propos',
    tabBio: 'Bio',
    tabWork: 'Expériences',
    tabEducation: 'Formation',
    bioHtml:
      'Diplômée d\'une <strong>Licence en Technologies de l\'Informatique</strong> à l\'<strong>ISET de Radès</strong> ' +
      'et actuellement en <strong>1ère année cycle ingénieur à l\'ISAMM</strong>. ' +
      'Lors de mon PFE chez <strong>SolidWall Consulting</strong>, j\'ai conçu <strong>SolidMaint</strong> — ' +
      'une plateforme B2B de gestion de maintenance avec un module IA basé sur <strong>LLaMA 3.3 70B</strong>. ' +
      'Je cherche à rejoindre une équipe ambitieuse pour contribuer à des projets à fort impact.',
    highlights: [
      'Développement d\'applications web full-stack modernes',
      'Conception d\'API REST sécurisées et architectures évolutives',
      'Intégration de solutions basées sur l\'intelligence artificielle',
      'Tests, optimisation des performances et bonnes pratiques DevOps'
    ],
    contactMe: 'Me Contacter',
    downloadCv: 'Télécharger CV',
    badgeWork: 'Expérience',
    badgeEdu: 'Formation',
    experiences: [
      {
        id: 1,
        title: 'Stagiaire Développeur Full Stack — PFE',
        company: 'SolidWall Consulting, Ben Arous',
        period: 'Fév 2026 - Mai 2026',
        description:
          'Conception et réalisation en binôme de SolidMaint, une plateforme B2B intelligente de gestion des contrats de maintenance. Module IA basé sur LLaMA 3.3 70B via Groq Cloud, authentification RBAC, messagerie WebSocket, génération de rapports PDF.',
        technologies: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'Prisma', 'LLaMA 3.3 70B', 'Groq Cloud', 'WebSocket', 'Tailwind CSS', 'Vitest', 'Playwright'],
        type: 'work'
      },
      {
        id: 2,
        title: 'Stagiaire Développeur Full Stack',
        company: 'Centre National de l\'Informatique (CNI)',
        period: 'Jan 2025 - Fév 2025',
        description:
          'Développement d\'une application de gestion des congés avec Angular et Spring Boot, API RESTful et sécurisation JWT.',
        technologies: ['Angular', 'Spring Boot', 'MySQL', 'JPA/Hibernate', 'JWT'],
        type: 'work'
      },
      {
        id: 3,
        title: 'Formatrice en Gestion de Projet',
        company: 'USAID, Ma3an — Programme YLN',
        period: 'Juil 2024 - Nov 2024',
        description:
          'Animation de formations en gestion de projet et encadrement de participants pour l\'élaboration de plans concrets.',
        technologies: ['Gestion de Projet', 'Formation', 'Animation'],
        type: 'work'
      },
      {
        id: 4,
        title: 'Stagiaire en Informatique',
        company: 'Société Tunisienne d\'Électricité et de Gaz (STEG)',
        period: 'Jan 2024 - Fév 2024',
        description:
          'Support technique : formatage, réinstallation de systèmes d\'exploitation et assistance aux utilisateurs.',
        technologies: ['Support Technique', 'Windows', 'Systèmes d\'Exploitation'],
        type: 'work'
      },
      {
        id: 7,
        title: 'Cycle Ingénieur — Génie Logiciel & Intelligence Artificielle',
        company: 'ISAMM — Institut Supérieur des Arts Multimédias de la Manouba',
        period: 'Sept 2026 - En cours',
        description:
          'Première année du cycle ingénieur, approfondissement en ingénierie logicielle, intelligence artificielle et systèmes distribués.',
        technologies: ['Intelligence Artificielle', 'Génie Logiciel', 'Architecture Logicielle', 'Systèmes Distribués', 'Machine Learning'],
        type: 'education'
      },
      {
        id: 5,
        title: 'Licence Nationale en Technologies de l\'Informatique',
        company: 'ISET Radès — Spécialité : Développement des Systèmes d\'Information',
        period: '2023 - 2026',
        description:
          'Formation en développement des systèmes d\'information, web et mobile. PFE : SolidMaint — plateforme B2B avec IA intégrée chez SolidWall Consulting. Diplômée avec mention.',
        technologies: ['Java', 'Angular', 'Spring Boot', 'NestJS', 'Next.js', 'Python', 'Bases de données', 'UML', 'Agile Scrum'],
        type: 'education'
      },
      {
        id: 6,
        title: 'Baccalauréat en Sciences Informatiques — Mention Bien',
        company: 'Lycée Secondaire Zaahrouni',
        period: '2019 - 2023',
        description:
          'Formation fondamentale en informatique, algorithmique et sciences exactes. Obtenu avec mention Bien.',
        technologies: ['Algorithmique', 'Programmation', 'Mathématiques'],
        type: 'education'
      }
    ]
  },
  skills: {
    title: 'Mes Compétences',
    subtitle: 'Un aperçu de mes compétences techniques et professionnelles',
    categories: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Bases de données',
      mobile: 'Mobile',
      tools: 'Outils & Méthodologies',
      ai: 'Intelligence Artificielle',
      gamedev: 'Game Dev & AR'
    },
    softSkillsTitle: 'Compétences Professionnelles',
    softSkills: [
      { name: 'Gestion de Projet', icon: 'fas fa-tasks', description: 'Planification et suivi de projets' },
      { name: 'Formation', icon: 'fas fa-chalkboard-teacher', description: 'Animation et encadrement' },
      { name: 'Communication', icon: 'fas fa-comments', description: 'Échange efficace en équipe' },
      { name: 'Résolution de problèmes', icon: 'fas fa-puzzle-piece', description: 'Analyse et solutions innovantes' }
    ]
  },
  projects: {
    title: 'Mes Projets',
    subtitle: 'Découvrez mes réalisations et projets de développement',
    searchPlaceholder: 'Rechercher un projet...',
    featuredTitle: 'Projets en Vedette',
    featuredBadge: 'Vedette',
    viewDetails: 'Voir les détails',
    code: 'Code',
    viewCode: 'Voir le code',
    demo: 'Démo',
    viewDemo: 'Voir la démo',
    post: 'Post',
    viewPost: 'Voir le post',
    details: 'Détails',
    close: 'Fermer',
    techUsedTitle: 'Technologies utilisées',
    infoTitle: 'Informations du projet',
    startDate: 'Début :',
    endDate: 'Fin :',
    statusLabel: 'Statut :',
    categoryLabel: 'Catégorie :',
    noResultsTitle: 'Aucun projet trouvé',
    noResultsSubtitle: 'Essayez de modifier vos critères de recherche ou de filtre',
    prevPage: 'Page précédente',
    nextPage: 'Page suivante',
    pageWord: 'Page',
    projectsCountWord: 'projets',
    categories: {
      all: 'Tous les projets',
      web: 'Web',
      mobile: 'Mobile',
      desktop: 'Desktop',
      game: 'Jeux'
    },
    statuses: {
      completed: 'Terminé',
      'in-progress': 'En cours',
      planned: 'Planifié'
    },
    ariaCode: 'Code source de',
    ariaDemo: 'Démo de',
    ariaPost: 'Publication LinkedIn de',
    ariaDetails: 'Détails de',
    items: {
      1: {
        title: 'Application de Gestion des Congés',
        description: 'Application web de gestion des congés développée avec Angular et Spring Boot',
        detailedDescription:
          'Application complète de gestion des congés développée durant mon stage au Centre National de l\'Informatique. Features incluant système d\'authentification JWT, interface responsive Angular, API RESTful Spring Boot, modélisation BDD MySQL avec JPA/Hibernate, et workflow d\'approbation des congés.'
      },
      2: {
        title: 'Gestion de Projets Académiques - Mobile',
        description: 'Application mobile de gestion des projets pédagogiques',
        detailedDescription:
          'Application mobile dédiée à la gestion des projets pédagogiques. Fonctionnalités mobiles : notifications push, consultation hors ligne, dépôt de photos, géolocalisation pour les projets terrain.',
        technologies: ['Android', 'Angular', 'TypeScript', 'Kotlin', 'MongoDB']
      },
      3: {
        title: 'Gestion de Projets Académiques - Web',
        description: 'Plateforme web de gestion des projets pédagogiques',
        detailedDescription:
          'Application web complète pour la gestion administrative des projets. Interface d\'administration avancée, génération de rapports PDF, gestion des utilisateurs, tableau de bord analytique.'
      },
      4: {
        title: 'Plateforme E-Commerce SymBook',
        description: 'Site e-commerce de vente de livres avec Symfony',
        detailedDescription:
          'Plateforme e-commerce complète de vente de livres développée avec Symfony. Features incluant authentification avec confirmation email, paiement Stripe, OAuth2 Google, gestion de panier, espace admin avec tableau de bord dynamique et recherche avancée.'
      },
      5: {
        title: 'Plateforme E-Commerce HelloCommerce',
        description: 'Application e-commerce full stack pour la vente de produits avec gestion avancée des catégories et sous-catégories.',
        detailedDescription:
          'Développement d\'une plateforme e-commerce complète avec Spring Boot (backend) et Angular (frontend). Fonctionnalités : gestion des produits, catégories et sous-catégories, recherche filtrée, panier, commandes, espace administrateur, statistiques, authentification (email, Google OAuth2), paiement Stripe, gestion des stocks, et tableau de bord dynamique. Architecture RESTful, base de données relationnelle (MySQL), interface responsive et sécurisée.',
        technologies: ['Spring Boot', 'Angular', 'MySQL', 'Stripe', 'OAuth2', 'Bootstrap', 'Gestion catégories', 'Gestion sous-catégories', 'Gestion produits']
      },
      6: {
        title: 'Gestion des Sessions de Formation ISET Radès',
        description: 'Système de gestion des sessions de formation pour l\'ISET Radès',
        detailedDescription:
          'Application web développée pour la gestion complète des sessions de formation à l\'ISET Radès. Permet l\'organisation, le planning, le suivi des participants et la gestion des ressources pédagogiques.'
      },
      7: {
        title: 'Gestion des Vols Tunisair',
        description: 'Application desktop de gestion des vols aériens avec sécurité renforcée',
        detailedDescription:
          'Application desktop développée en Java avec JavaFX et SceneBuilder pour la gestion complète des vols de Tunisair. Interface intuitive pour la gestion des vols, passagers, réservations et statistiques. Sécurité avancée avec hashage des mots de passe via BCrypt, gestion des rôles utilisateurs.',
        technologies: ['Java', 'JavaFX', 'SceneBuilder', 'MySQL', 'JDBC', 'BCrypt', 'Gestion rôles']
      },
      8: {
        title: 'Jeu Mathématique Python',
        description: 'Jeu éducatif de mathématiques développé en Python',
        detailedDescription:
          'Application ludique pour pratiquer les mathématiques avec différents niveaux de difficulté. Génération aléatoire d\'opérations mathématiques, système de score et progression du joueur.',
        technologies: ['Python', 'Pygame', 'Algorithmique', 'UI/UX']
      },
      9: {
        title: 'Gestion de Clubs ISET Radès',
        description: 'Application de gestion des clubs étudiants',
        detailedDescription:
          'Application Full Stack pour la gestion des clubs étudiants de l\'ISET Radès. Développée avec Spring Boot, Angular 19 et MySQL. Gestion des membres, activités et événements.'
      },
      10: {
        title: 'Ordonna : Connecter Patients & Pharmacies',
        description: 'Application mobile React Native pour la gestion des ordonnances et commandes en pharmacie.',
        detailedDescription:
          'Ordonna est une application mobile React Native qui simplifie la gestion des ordonnances et des commandes en pharmacie.\n\nPour les patients : visualisation des ordonnances, suivi des commandes, localisation des pharmacies à proximité.\nPour les pharmaciens : gestion des commandes, suivi du stock, statistiques journalières.\n\nTech Stack : React Native 0.81 & Expo SDK 54, React Navigation v7 (stack & bottom tabs), Zustand v5 (state management), AsyncStorage (offline persistence), React Native Maps, expo-location, expo-image-picker.'
      },
      12: {
        title: 'SolidMaint — Gestion de Maintenance B2B',
        description: 'Application web B2B de gestion des contrats de maintenance avec assistance IA intégrée, développée en stage PFE chez SolidWall Consulting.',
        detailedDescription:
          'Plateforme B2B complète développée en binôme lors du projet de fin d\'études chez SolidWall Consulting.\nFonctionnalités : gestion contractuelle, suivi des tickets en Kanban, messagerie temps réel via WebSocket, module d\'assistance IA basé sur LLaMA 3.3 70B (Groq Cloud) pour la classification automatique des demandes avec score de confiance, analyse des blocages et génération d\'articles de base de connaissances.\nPipeline IA robuste : anonymisation PII, cache MD5, retry avec backoff exponentiel, rate limiting et traçabilité complète.\nAuthentification RBAC, OAuth Google/GitHub, journal d\'activités, tableaux de bord analytiques et génération de rapports PDF.\nTests : unitaires Vitest, E2E Playwright, performance Grafana k6, sécurité OWASP ZAP.'
      },
      13: {
        title: 'Escape Lab — Jeu d\'Escape Game Éducatif (Unity)',
        description: 'Jeu d\'escape game 2D narratif en 2 niveaux (Astronomie & Biologie) développé avec Unity et C#, intégrant des énigmes drag-and-drop, scan QR asynchrone et superposition en Réalité Augmentée.',
        detailedDescription:
          'Escape Lab est un jeu d\'escape game éducatif 2D développé avec Unity et C# (jouable sur PC & Android).\nScénario en 2 niveaux :\n• Niveau 1 — Observatoire astronomique : progression linéaire en 5 minutes avec puzzle planétaire drag-and-drop (mélange Fisher-Yates), questions progressives, scan QR en Réalité Augmentée et déblocage de la carte d\'accès.\n• Niveau 2 — Laboratoire de biologie : structure hybride en 7 minutes (verrou central organes/fonctions puis 3 témoins en ordre libre avec pénalités de -20 s), parcours du sang interactif, testament d\'ARIA avec choix moral (double fin) et score de 1 à 3 étoiles.\nArchitecture & technique : découplage par événements UnityEvent + liaisons dynamiques, verrou global d\'interactions (Interactable.bloque), inventaire persistant inter-scènes, données QR externalisées via ScriptableObject.\nScan QR & AR : décodage asynchrone ZXing via Task.Run (sans figer l\'UI), overlay AR suivi dynamiquement sur les coins du QR (correction rotation/miroir), mode secours normalisé avec protection anti-bruteforce et système d\'indices progressifs (Bolt).',
        technologies: ['Unity', 'C#', 'ZXing', 'Réalité Augmentée (AR)', 'ScriptableObject', 'UnityEvent', 'Android', 'UI/UX']
      }
    }
  },
  interests: {
    eyebrow: 'Ce qui me passionne',
    title: 'Centres d\'Intérêt',
    subtitle: 'Au-delà du code — ce qui guide mes choix technologiques',
    items: [
      {
        icon: 'fas fa-brain',
        title: 'Intelligence Artificielle',
        description: 'Passionnée par les LLMs, le prompt engineering et l\'IA appliquée au développement logiciel.',
        anecdote: 'Module IA intégré dans SolidMaint avec LLaMA 3.3 70B — classification automatique des demandes avec score de confiance via Groq Cloud.',
        color: '#8b5cf6'
      },
      {
        icon: 'fas fa-code',
        title: 'Développement Logiciel',
        description: 'J\'aime concevoir des architectures propres, explorer de nouveaux frameworks et relever des défis techniques.',
        anecdote: '12+ projets livrés en 3 ans, du desktop Java au B2B cloud-native avec NestJS et Next.js.',
        color: '#3b82f6'
      },
      {
        icon: 'fas fa-mobile-alt',
        title: 'Développement Mobile',
        description: 'Création d\'expériences mobiles fluides et intuitives avec React Native et Expo.',
        anecdote: 'Ordonna — application de gestion d\'ordonnances connectant patients et pharmacies, avec géolocalisation et suivi en temps réel.',
        color: '#14b8a6'
      },
      {
        icon: 'fas fa-shield-alt',
        title: 'Sécurité Applicative',
        description: 'Intérêt pour les bonnes pratiques OWASP et la conception d\'API robustes et sécurisées.',
        anecdote: 'Tests de sécurité OWASP ZAP intégrés dans le pipeline CI de SolidMaint aux côtés de Playwright et Grafana k6.',
        color: '#f59e0b'
      },
      {
        icon: 'fas fa-graduation-cap',
        title: 'Apprentissage Continu',
        description: 'Toujours en train d\'apprendre — documentation officielle, projets personnels, nouvelles technologies.',
        anecdote: 'NestJS, Next.js, Docker et Prisma appris en autonomie lors du stage PFE chez SolidWall Consulting en quelques semaines.',
        color: '#10b981'
      },
      {
        icon: 'fas fa-users',
        title: 'Travail en Équipe',
        description: 'Expérience en méthodologie Agile Scrum, travail en binôme et encadrement de formations.',
        anecdote: 'Formatrice en gestion de projet pour le programme USAID/Ma3an YLN — encadrement de participants sur 4 mois.',
        color: '#ec4899'
      }
    ]
  },
  contact: {
    title: 'Travaillons Ensemble',
    subtitle: 'Discutons de votre prochain projet ou opportunité',
    sidebarTitle: 'Prenons Contact',
    sidebarText: 'N\'hésitez pas à me contacter pour discuter de vos projets ou pour toute question.',
    followMe: 'Suivez-moi',
    downloadCv: 'Télécharger mon CV',
    formTitle: 'Envoyez un Message',
    formSubtitle: 'Remplissez le formulaire ci-dessous et je vous répondrai dans les plus brefs délais.',
    successTitle: 'Message envoyé !',
    successText: 'Je vous répondrai dans les plus brefs délais.',
    errorTitle: 'Erreur !',
    errorText: 'Veuillez corriger les erreurs dans le formulaire.',
    nameLabel: 'Nom complet',
    namePlaceholder: 'Votre nom complet',
    emailLabel: 'Email',
    emailPlaceholder: 'votre@email.com',
    subjectLabel: 'Sujet',
    subjectPlaceholder: 'Objet de votre message',
    messageLabel: 'Message',
    messagePlaceholder: 'Décrivez votre projet ou votre demande...',
    charactersUnit: 'caractères',
    submit: 'Envoyer le message',
    submitting: 'Envoi en cours...',
    responseGuarantee: 'Réponse garantie sous 24 heures',
    info: {
      emailTitle: 'Email',
      emailDesc: 'Envoyez-moi un email à tout moment',
      phoneTitle: 'Téléphone',
      phoneDesc: 'Appelez-moi du lundi au vendredi',
      locationTitle: 'Localisation',
      locationValue: 'Tunis, Tunisie',
      locationDesc: '',
      availabilityTitle: 'Disponibilité',
      availabilityValue: 'Temps plein',
      availabilityDesc: 'Ouvert à de nouvelles opportunités'
    },
    errors: {
      required: 'Ce champ est requis',
      email: 'Format d\'email invalide',
      minLength: 'Minimum {n} caractères',
      maxLength: 'Maximum {n} caractères'
    }
  },
  footer: {
    description:
      'Développeuse Full Stack · Étudiante ingénieur à l\'ISAMM. Passionnée par le développement logiciel et l\'intelligence artificielle.',
    navigationTitle: 'Navigation',
    contactTitle: 'Contact',
    location: 'Tunis, Tunisie',
    availability: 'Disponible — temps plein',
    rights: 'Tous droits réservés.',
    scrollToTop: 'Retour en haut'
  }
};
