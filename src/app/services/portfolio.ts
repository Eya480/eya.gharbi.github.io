import { Injectable, computed, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Skill } from '../models/skill';
import { Project } from '../models/project';
import { TranslationService } from './translation.service';

@Injectable({
  providedIn: 'root'
})
export class Portfolio {
  private readonly i18n = inject(TranslationService);

  private readonly skills: Skill[] = [
    // Frontend
    { id: 1, name: 'Angular', level: 90, category: 'frontend', icon: 'fab fa-angular', yearsOfExperience: 2 },
    { id: 2, name: 'TypeScript', level: 85, category: 'frontend', icon: 'fab fa-js-square', yearsOfExperience: 2 },
    { id: 3, name: 'HTML/CSS', level: 95, category: 'frontend', icon: 'fab fa-html5', yearsOfExperience: 5 },
    { id: 4, name: 'JavaScript', level: 95, category: 'frontend', icon: 'fab fa-js', yearsOfExperience: 5 },
    { id: 5, name: 'Bootstrap', level: 90, category: 'frontend', icon: 'fab fa-bootstrap', yearsOfExperience: 2 },
    { id: 21, name: 'Next.js', level: 80, category: 'frontend', icon: 'fas fa-n', yearsOfExperience: 1 },
    { id: 22, name: 'Tailwind CSS', level: 80, category: 'frontend', icon: 'fas fa-palette', yearsOfExperience: 1 },
    { id: 23, name: 'shadcn/ui', level: 75, category: 'frontend', icon: 'fas fa-layer-group', yearsOfExperience: 1 },
    { id: 24, name: 'Chart.js', level: 70, category: 'frontend', icon: 'fas fa-chart-bar', yearsOfExperience: 1 },

    // Backend
    { id: 6, name: 'Spring Boot', level: 80, category: 'backend', icon: 'fas fa-leaf', yearsOfExperience: 2 },
    { id: 7, name: 'Java', level: 90, category: 'backend', icon: 'fab fa-java', yearsOfExperience: 2 },
    { id: 8, name: 'Node.js', level: 90, category: 'backend', icon: 'fab fa-node-js', yearsOfExperience: 2 },
    { id: 9, name: 'PHP', level: 95, category: 'backend', icon: 'fab fa-php', yearsOfExperience: 2 },
    { id: 10, name: 'Symfony', level: 95, category: 'backend', icon: 'fab fa-symfony', yearsOfExperience: 1 },
    { id: 11, name: 'Python', level: 80, category: 'backend', icon: 'fab fa-python', yearsOfExperience: 2 },
    { id: 25, name: 'NestJS', level: 80, category: 'backend', icon: 'fas fa-server', yearsOfExperience: 1 },
    { id: 26, name: 'Prisma', level: 75, category: 'backend', icon: 'fas fa-database', yearsOfExperience: 1 },
    { id: 27, name: 'REST API', level: 90, category: 'backend', icon: 'fas fa-plug', yearsOfExperience: 3 },
    { id: 28, name: 'WebSocket', level: 70, category: 'backend', icon: 'fas fa-bolt', yearsOfExperience: 1 },
    { id: 29, name: 'JWT', level: 85, category: 'backend', icon: 'fas fa-key', yearsOfExperience: 2 },

    // Database
    { id: 12, name: 'MySQL', level: 95, category: 'database', icon: 'fas fa-database', yearsOfExperience: 2 },
    { id: 13, name: 'MongoDB', level: 70, category: 'database', icon: 'fas fa-database', yearsOfExperience: 1 },
    { id: 14, name: 'Oracle', level: 95, category: 'database', icon: 'fas fa-database', yearsOfExperience: 4 },
    { id: 15, name: 'SQL Server', level: 80, category: 'database', icon: 'fas fa-database', yearsOfExperience: 2 },
    { id: 30, name: 'PostgreSQL', level: 80, category: 'database', icon: 'fas fa-database', yearsOfExperience: 1 },
    { id: 31, name: 'Redis', level: 70, category: 'database', icon: 'fas fa-memory', yearsOfExperience: 1 },

    // Mobile
    { id: 16, name: 'React Native', level: 50, category: 'mobile', icon: 'fab fa-react', yearsOfExperience: 1 },
    { id: 17, name: 'Kotlin', level: 60, category: 'mobile', icon: 'fas fa-mobile-alt', yearsOfExperience: 1 },
    { id: 32, name: 'Expo', level: 50, category: 'mobile', icon: 'fas fa-mobile-alt', yearsOfExperience: 1 },

    // Tools
    { id: 18, name: 'Git', level: 90, category: 'tools', icon: 'fab fa-git-alt', yearsOfExperience: 4 },
    { id: 20, name: 'Postman', level: 95, category: 'tools', icon: 'fas fa-paper-plane', yearsOfExperience: 2 },
    { id: 33, name: 'Docker', level: 75, category: 'tools', icon: 'fab fa-docker', yearsOfExperience: 1 },
    { id: 34, name: 'Swagger', level: 85, category: 'tools', icon: 'fas fa-file-code', yearsOfExperience: 2 },
    { id: 35, name: 'Vitest', level: 75, category: 'tools', icon: 'fas fa-vial', yearsOfExperience: 1 },
    { id: 36, name: 'Playwright', level: 70, category: 'tools', icon: 'fas fa-theater-masks', yearsOfExperience: 1 },
    { id: 37, name: 'Grafana k6', level: 65, category: 'tools', icon: 'fas fa-tachometer-alt', yearsOfExperience: 1 },
    { id: 38, name: 'OWASP ZAP', level: 65, category: 'tools', icon: 'fas fa-shield-alt', yearsOfExperience: 1 },
    { id: 39, name: 'Figma', level: 70, category: 'tools', icon: 'fab fa-figma', yearsOfExperience: 2 },
    { id: 40, name: 'Scrum / Agile', level: 85, category: 'tools', icon: 'fas fa-tasks', yearsOfExperience: 2 },

    // AI
    { id: 41, name: 'LLaMA 3.3 70B', level: 70, category: 'ai', icon: 'fas fa-brain', yearsOfExperience: 1 },
    { id: 42, name: 'Groq Cloud', level: 70, category: 'ai', icon: 'fas fa-microchip', yearsOfExperience: 1 },
    { id: 43, name: 'Prompt Engineering', level: 75, category: 'ai', icon: 'fas fa-comment-dots', yearsOfExperience: 1 },

    // Game Dev & AR
    { id: 44, name: 'Unity', level: 75, category: 'gamedev', icon: 'fab fa-unity', yearsOfExperience: 1 },
    { id: 45, name: 'C#', level: 75, category: 'gamedev', icon: 'fas fa-code', yearsOfExperience: 1 },
    { id: 46, name: 'ZXing / AR', level: 70, category: 'gamedev', icon: 'fas fa-qrcode', yearsOfExperience: 1 },
  ];

  private readonly baseProjects: Project[] = [
    {
      id: 1,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/GestionC.jpg',
      technologies: ['Angular', 'Spring Boot', 'MySQL', 'JWT', 'JPA/Hibernate', 'Bootstrap', 'REST API'],
      githubUrl: 'https://github.com/Eya480/Application-de-Gestion-de-Projets-Scolaires-SpringBoot-Angular-MongoDB-',
      demoUrl: null,
      category: 'web',
      featured: true,
      startDate: new Date('2025-01-06'),
      endDate: new Date('2025-02-02'),
      status: 'completed'
    },
    {
      id: 2,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/gestionPMobile.png',
      technologies: ['Android', 'Angular', 'TypeScript', 'Kotlin', 'MongoDB'],
      githubUrl: '',
      demoUrl: null,
      category: 'mobile',
      featured: true,
      startDate: new Date('2025-10-20'),
      endDate: null,
      status: 'in-progress'
    },
    {
      id: 3,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/gestionPWeb.png',
      technologies: ['Spring Boot', 'Angular', 'MongoDB', 'TypeScript', 'Bootstrap', 'Chart.js'],
      githubUrl: '',
      demoUrl: null,
      category: 'web',
      featured: true,
      startDate: new Date('2025-10-20'),
      endDate: null,
      status: 'in-progress'
    },
    {
      id: 4,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/ecommerceP.png',
      technologies: ['Symfony', 'PHP', 'Oracle', 'Stripe', 'OAuth2', 'Bootstrap'],
      githubUrl: 'https://github.com/Eya480/symbook',
      demoUrl: null,
      category: 'web',
      featured: false,
      startDate: new Date('2025-02-10'),
      endDate: new Date('2025-05-01'),
      status: 'completed'
    },
    {
      id: 5,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/ecommerceP.png',
      technologies: ['Spring Boot', 'Angular', 'MySQL', 'Stripe', 'OAuth2', 'Bootstrap'],
      githubUrl: 'https://github.com/Eya480/HelloCommerce',
      demoUrl: null,
      category: 'web',
      featured: false,
      startDate: new Date('2025-10-01'),
      endDate: new Date('2025-12-01'),
      status: 'completed'
    },
    {
      id: 6,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/gestionF.png',
      technologies: ['Angular', 'Node.js', 'Bootstrap'],
      githubUrl: 'https://github.com/Eya480/Gestion-Formation-IsetR',
      demoUrl: null,
      category: 'web',
      featured: true,
      startDate: new Date('2024-12-01'),
      endDate: new Date('2024-12-15'),
      status: 'completed'
    },
    {
      id: 7,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/iconP.jpg',
      technologies: ['Java', 'JavaFX', 'SceneBuilder', 'MySQL', 'JDBC', 'BCrypt'],
      githubUrl: 'https://github.com/Eya480/JavaDesktopApp-GestionVols',
      demoUrl: null,
      category: 'desktop',
      featured: false,
      startDate: new Date('2025-02-10'),
      endDate: new Date('2025-05-14'),
      status: 'completed'
    },
    {
      id: 8,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/iconP.jpg',
      technologies: ['Python', 'Pygame', 'Algorithms', 'UI/UX'],
      githubUrl: 'https://github.com/Eya480/math-game-python',
      demoUrl: null,
      category: 'game',
      featured: false,
      startDate: new Date('2024-11-01'),
      endDate: new Date('2024-12-15'),
      status: 'completed'
    },
    {
      id: 9,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/iconP.jpg',
      technologies: ['Spring Boot', 'Angular', 'MySQL', 'TypeScript'],
      githubUrl: 'https://github.com/Eya480/GestionClubsIsetRades',
      demoUrl: null,
      category: 'web',
      featured: false,
      startDate: new Date('2024-03-07'),
      endDate: new Date('2024-05-10'),
      status: 'completed'
    },
    {
      id: 10,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/mobileGestionO.png',
      technologies: [
        'React Native 0.81',
        'Expo SDK 54',
        'React Navigation v7',
        'Zustand v5',
        'AsyncStorage',
        'React Native Maps',
        'expo-location',
        'expo-image-picker'
      ],
      githubUrl: '',
      demoUrl: null,
      category: 'mobile',
      featured: true,
      startDate: new Date('2026-01-01'),
      endDate: null,
      status: 'in-progress'
    },
    {
      id: 12,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/solidmaint.png',
      technologies: [
        'Next.js',
        'NestJS',
        'TypeScript',
        'PostgreSQL',
        'Redis',
        'Docker',
        'Prisma',
        'LLaMA 3.3 70B',
        'Groq Cloud',
        'WebSocket',
        'Tailwind CSS',
        'shadcn/ui',
        'Vitest',
        'Playwright',
        'Grafana k6',
        'OWASP ZAP'
      ],
      githubUrl: '',
      demoUrl: null,
      category: 'web',
      featured: true,
      startDate: new Date('2026-02-01'),
      endDate: new Date('2026-05-31'),
      status: 'completed'
    },
    {
      id: 13,
      title: '',
      description: '',
      detailedDescription: '',
      imageUrl: 'assets/escapelab.jpg',
      technologies: [
        'Unity',
        'C#',
        'ZXing',
        'Augmented Reality (AR)',
        'ScriptableObject',
        'UnityEvent',
        'Android',
        'UI/UX'
      ],
      githubUrl: '',
      demoUrl: 'https://khalfaouiferiel.github.io/escape-lab-web/',
      linkedinUrl: 'https://lnkd.in/p/dYWzd_rJ',
      category: 'game',
      featured: true,
      startDate: new Date('2026-10-01'),
      endDate: new Date('2026-12-01'),
      status: 'completed'
    }
  ];

  readonly projects = computed<Project[]>(() => {
    const localized = this.i18n.t().projects.items;
    return this.baseProjects.map(project => {
      const tr = localized[project.id];
      if (!tr) return project;
      return {
        ...project,
        title: tr.title,
        description: tr.description,
        detailedDescription: tr.detailedDescription,
        technologies: tr.technologies ?? project.technologies
      };
    });
  });

  getSkills(): Observable<Skill[]> {
    return of(this.skills);
  }

  getSkillsByCategory(category: string): Observable<Skill[]> {
    return of(this.skills.filter(skill => skill.category === category));
  }

  getProjects(): Observable<Project[]> {
    return of(this.projects());
  }

  getProjectsByCategory(category: string): Observable<Project[]> {
    const list = this.projects();
    if (category === 'all') return of(list);
    return of(list.filter(project => project.category === category));
  }

  getProjectCategories(): Observable<string[]> {
    return of(['all', 'web', 'mobile', 'desktop', 'game']);
  }

  getFeaturedProjects(): Observable<Project[]> {
    return of(this.projects().filter(project => project.featured));
  }

  getProjectCountByCategory(category: string): number {
    const list = this.projects();
    if (category === 'all') return list.length;
    return list.filter(project => project.category === category).length;
  }

  getProjectById(id: number): Observable<Project | undefined> {
    return of(this.projects().find(project => project.id === id));
  }
}
