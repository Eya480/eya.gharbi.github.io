export type Lang = 'en' | 'fr';

export interface TranslatedExperience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  type: 'work' | 'education';
}

export interface TranslatedInterest {
  icon: string;
  title: string;
  description: string;
  anecdote: string;
  color: string;
}

export interface TranslatedProjectContent {
  title: string;
  description: string;
  detailedDescription: string;
  technologies?: string[];
}

export interface Translations {
  meta: {
    siteName: string;
    defaultDescription: string;
    routes: Record<'home' | 'about' | 'skills' | 'projects' | 'interests' | 'contact', {
      title: string;
      description: string;
    }>;
  };
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    interests: string;
    contact: string;
    toggleMenu: string;
    switchLangLabel: string;
    switchThemeToDark: string;
    switchThemeToLight: string;
  };
  hero: {
    availability: string;
    phrases: string[];
    downloadCv: string;
    contactMe: string;
    profilesLabel: string;
    imageAlt: string;
    scroll: string;
  };
  about: {
    title: string;
    tabsAria: string;
    tabBio: string;
    tabWork: string;
    tabEducation: string;
    bioHtml: string;
    highlights: string[];
    contactMe: string;
    downloadCv: string;
    badgeWork: string;
    badgeEdu: string;
    experiences: TranslatedExperience[];
  };
  skills: {
    title: string;
    subtitle: string;
    categories: Record<string, string>;
    softSkillsTitle: string;
    softSkills: { name: string; icon: string; description: string }[];
  };
  projects: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    featuredTitle: string;
    featuredBadge: string;
    viewDetails: string;
    code: string;
    viewCode: string;
    demo: string;
    viewDemo: string;
    post: string;
    viewPost: string;
    details: string;
    close: string;
    techUsedTitle: string;
    infoTitle: string;
    startDate: string;
    endDate: string;
    statusLabel: string;
    categoryLabel: string;
    noResultsTitle: string;
    noResultsSubtitle: string;
    prevPage: string;
    nextPage: string;
    pageWord: string;
    projectsCountWord: string;
    categories: Record<string, string>;
    statuses: Record<string, string>;
    ariaCode: string;
    ariaDemo: string;
    ariaPost: string;
    ariaDetails: string;
    items: Record<number, TranslatedProjectContent>;
  };
  interests: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: TranslatedInterest[];
  };
  contact: {
    title: string;
    subtitle: string;
    sidebarTitle: string;
    sidebarText: string;
    followMe: string;
    downloadCv: string;
    formTitle: string;
    formSubtitle: string;
    successTitle: string;
    successText: string;
    errorTitle: string;
    errorText: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    charactersUnit: string;
    submit: string;
    submitting: string;
    responseGuarantee: string;
    info: {
      emailTitle: string;
      emailDesc: string;
      phoneTitle: string;
      phoneDesc: string;
      locationTitle: string;
      locationValue: string;
      locationDesc: string;
      availabilityTitle: string;
      availabilityValue: string;
      availabilityDesc: string;
    };
    errors: {
      required: string;
      email: string;
      minLength: string;
      maxLength: string;
    };
  };
  footer: {
    description: string;
    navigationTitle: string;
    contactTitle: string;
    location: string;
    availability: string;
    rights: string;
    scrollToTop: string;
  };
}
