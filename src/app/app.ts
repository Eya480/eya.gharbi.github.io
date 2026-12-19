import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnDestroy, OnInit, effect, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Navigation } from './components/navigation/navigation';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { Interests } from './components/interests/interests';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { ThemeService } from './services/theme.service';
import { TranslationService } from './services/translation.service';
import { PORTFOLIO_SECTIONS, ScrollService, SectionId } from './services/scroll.service';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    Navigation,
    Hero,
    About,
    Skills,
    Projects,
    Interests,
    Contact,
    Footer
  ],
  template: `
    <app-navigation></app-navigation>
    <main role="main">
      <app-hero></app-hero>
      <app-about></app-about>
      <app-skills></app-skills>
      <app-projects></app-projects>
      <app-interests></app-interests>
      <app-contact></app-contact>
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styleUrl: './app.scss'
})
export class App implements OnInit, AfterViewInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly themeService = inject(ThemeService);
  private readonly i18n = inject(TranslationService);
  private readonly scrollService = inject(ScrollService);

  constructor() {
    void this.themeService.theme();

    effect(() => {
      const t = this.i18n.t();
      const active = this.scrollService.activeSection();
      const routeMeta = t.meta.routes[active];

      if (typeof document !== 'undefined') {
        document.title = routeMeta
          ? `${routeMeta.title} | ${t.meta.siteName}`
          : t.meta.siteName;

        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
          metaDescription = document.createElement('meta');
          metaDescription.setAttribute('name', 'description');
          document.head.appendChild(metaDescription);
        }
        metaDescription.setAttribute(
          'content',
          routeMeta?.description || t.meta.defaultDescription
        );
      }
    });
  }

  ngOnInit(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.scrollToRouteOrHash();
      });
  }

  ngAfterViewInit(): void {
    this.scrollService.startSpy();
    setTimeout(() => this.scrollToRouteOrHash(), 120);
  }

  ngOnDestroy(): void {
    this.scrollService.stopSpy();
  }

  private scrollToRouteOrHash(): void {
    if (typeof window === 'undefined') return;

    const hash = window.location.hash.replace('#', '') as SectionId;
    if (hash && PORTFOLIO_SECTIONS.includes(hash)) {
      this.scrollService.scrollToSection(hash, false);
      return;
    }

    let child = this.router.routerState.snapshot.root.firstChild;
    let target: SectionId | null = null;
    while (child) {
      const key = child.data?.['routeKey'] as SectionId | undefined;
      if (key && PORTFOLIO_SECTIONS.includes(key)) {
        target = key;
      }
      child = child.firstChild;
    }

    if (target && target !== 'home') {
      this.scrollService.scrollToSection(target, true);
    }
  }
}
