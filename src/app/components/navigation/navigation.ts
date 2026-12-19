import { Component, HostListener, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';
import { ThemeService } from '../../services/theme.service';
import { ScrollService, SectionId } from '../../services/scroll.service';

@Component({
  selector: 'app-navigation',
  imports: [CommonModule],
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
})
export class Navigation {
  readonly i18n = inject(TranslationService);
  readonly theme = inject(ThemeService);
  readonly scroll = inject(ScrollService);

  isMenuOpen = false;
  isScrolled = false;

  readonly navItems = computed<{ id: SectionId; label: string; icon: string }[]>(() => {
    const n = this.i18n.t().nav;
    return [
      { id: 'home',      label: n.home,      icon: 'fas fa-home' },
      { id: 'about',     label: n.about,     icon: 'fas fa-user' },
      { id: 'skills',    label: n.skills,    icon: 'fas fa-code' },
      { id: 'projects',  label: n.projects,  icon: 'fas fa-briefcase' },
      { id: 'interests', label: n.interests, icon: 'fas fa-heart' },
      { id: 'contact',   label: n.contact,   icon: 'fas fa-envelope' }
    ];
  });

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 50;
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

  navigateTo(item: { id: SectionId }): void {
    this.scroll.scrollToSection(item.id);
    this.closeMenu();
  }

  isActive(section: SectionId): boolean {
    return this.scroll.activeSection() === section;
  }

  goToHome(): void {
    this.scroll.scrollToTop();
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
