import { Component, HostListener, OnInit, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { TranslationService } from '../../services/translation.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navigation',
  imports: [CommonModule],
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
})
export class Navigation implements OnInit {
  private readonly router = inject(Router);
  readonly i18n = inject(TranslationService);
  readonly theme = inject(ThemeService);

  isMenuOpen = false;
  isScrolled = false;
  currentSection = 'home';

  readonly navItems = computed(() => {
    const n = this.i18n.t().nav;
    return [
      { id: 'home',      label: n.home,      icon: 'fas fa-home',      path: '/home' },
      { id: 'about',     label: n.about,     icon: 'fas fa-user',      path: '/about' },
      { id: 'skills',    label: n.skills,    icon: 'fas fa-code',      path: '/skills' },
      { id: 'projects',  label: n.projects,  icon: 'fas fa-briefcase', path: '/projects' },
      { id: 'interests', label: n.interests, icon: 'fas fa-heart',     path: '/interests' },
      { id: 'contact',   label: n.contact,   icon: 'fas fa-envelope',  path: '/contact' }
    ];
  });

  ngOnInit(): void {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.updateActiveSectionFromUrl();
        this.closeMenu();
      }
    });

    this.updateActiveSectionFromUrl();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 50;

    if (this.router.url === '/' || this.router.url === '/home') {
      this.updateActiveSection();
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  toggleLanguage(): void {
    this.i18n.toggleLang();
  }

  toggleTheme(): void {
    this.theme.toggleTheme();
  }

  navigateTo(item: { id: string; path: string }): void {
    if (item.path === '/home') {
      this.router.navigate(['/home']).then(() => {
        setTimeout(() => {
          this.scrollToSection(item.id);
        }, 100);
      });
    } else {
      this.router.navigate([item.path]);
    }
    this.closeMenu();
  }

  private scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  private updateActiveSection(): void {
    const sections = ['home', 'about', 'skills', 'projects', 'contact'];
    const scrollPosition = window.scrollY + 100;

    for (const section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop;
        const offsetBottom = offsetTop + element.offsetHeight;

        if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
          this.currentSection = section;
          break;
        }
      }
    }
  }

  private updateActiveSectionFromUrl(): void {
    const url = this.router.url;
    if (url === '/' || url.includes('home'))        this.currentSection = 'home';
    else if (url.includes('about'))                 this.currentSection = 'about';
    else if (url.includes('skills'))                this.currentSection = 'skills';
    else if (url.includes('projects'))              this.currentSection = 'projects';
    else if (url.includes('interests'))             this.currentSection = 'interests';
    else if (url.includes('testimonials'))          this.currentSection = 'testimonials';
    else if (url.includes('contact'))               this.currentSection = 'contact';
  }

  isActive(section: string): boolean {
    return this.currentSection === section;
  }

  goToHome(): void {
    this.router.navigate(['/home']).then(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    this.closeMenu();
  }

  getScrollProgress(): number {
    if (typeof window === 'undefined') return 0;

    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (height <= 0) return 0;
    return (winScroll / height) * 100;
  }
}
