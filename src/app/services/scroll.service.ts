import { Injectable, signal } from '@angular/core';

export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'interests' | 'contact';

export const PORTFOLIO_SECTIONS: SectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'interests',
  'contact'
];

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  readonly activeSection = signal<SectionId>('home');
  private scrollListener: (() => void) | null = null;
  private rafId: number | null = null;
  private isProgrammaticScroll = false;
  private scrollLockTimeout: ReturnType<typeof setTimeout> | null = null;

  startSpy(): void {
    if (typeof window === 'undefined') return;
    this.stopSpy();

    // Reading-line spy: reliable across very tall (#projects) and very short sections on any viewport height
    this.scrollListener = () => {
      if (this.isProgrammaticScroll || this.rafId !== null) return;
      this.rafId = window.requestAnimationFrame(() => {
        this.rafId = null;
        this.updateActiveSectionFromScroll();
      });
    };

    window.addEventListener('scroll', this.scrollListener, { passive: true });
    window.addEventListener('resize', this.scrollListener, { passive: true });
    this.updateActiveSectionFromScroll();
  }

  stopSpy(): void {
    if (this.scrollListener && typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.scrollListener);
      window.removeEventListener('resize', this.scrollListener);
      this.scrollListener = null;
    }
    if (this.rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.scrollLockTimeout) {
      clearTimeout(this.scrollLockTimeout);
      this.scrollLockTimeout = null;
    }
  }

  private updateActiveSectionFromScroll(): void {
    if (typeof window === 'undefined') return;

    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    if (docHeight - scrollBottom < 60) {
      this.activeSection.set('contact');
      return;
    }

    const readingLine = window.scrollY + Math.max(96, window.innerHeight * 0.3);
    let current: SectionId = 'home';

    for (const id of PORTFOLIO_SECTIONS) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= readingLine) {
        current = id;
      }
    }

    if (this.activeSection() !== current) {
      this.activeSection.set(current);
    }
  }

  scrollToSection(sectionId: SectionId, updateHash = true): void {
    if (typeof window === 'undefined') return;

    const target = document.getElementById(sectionId);
    if (!target) return;

    this.activeSection.set(sectionId);
    this.isProgrammaticScroll = true;

    if (this.scrollLockTimeout) {
      clearTimeout(this.scrollLockTimeout);
    }
    this.scrollLockTimeout = setTimeout(() => {
      this.isProgrammaticScroll = false;
      this.updateActiveSectionFromScroll();
    }, 850);

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (updateHash && window.history?.replaceState) {
      const newHash = sectionId === 'home' ? '' : `#${sectionId}`;
      window.history.replaceState(null, '', window.location.pathname + window.location.search + newHash);
    }
  }

  scrollToTop(): void {
    this.scrollToSection('home');
  }
}
