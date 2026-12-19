import { CommonModule } from '@angular/common';
import { Component, OnInit, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Navigation } from './components/navigation/navigation';
import { Footer } from './components/footer/footer';
import { ThemeService } from './services/theme.service';
import { TranslationService } from './services/translation.service';
import { Translations } from './i18n/types';
import { filter } from 'rxjs';

type RouteKey = keyof Translations['meta']['routes'];

//ng build --base-href "https://eya480.github.io/eya.gharbi.github.io/" && npx gh-pages -d dist/mon-portfolio
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, Navigation, Footer],
  template: `
    <app-navigation></app-navigation>
    <main role="main">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private readonly router = inject(Router);
  private readonly themeService = inject(ThemeService);
  private readonly i18n = inject(TranslationService);

  private readonly activeRouteKey = signal<RouteKey>('home');

  constructor() {
    // Keep ThemeService initialized eagerly and update meta tags on lang/route changes
    void this.themeService.theme();

    effect(() => {
      const t = this.i18n.t();
      const key = this.activeRouteKey();
      const routeMeta = t.meta.routes[key];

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
    this.syncRouteKey();
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.syncRouteKey();
        window.scrollTo(0, 0);
      });
  }

  private syncRouteKey(): void {
    let child = this.router.routerState.snapshot.root.firstChild;
    let routeKey: RouteKey = 'home';
    while (child) {
      if (child.data?.['routeKey']) {
        routeKey = child.data['routeKey'] as RouteKey;
      }
      child = child.firstChild;
    }
    this.activeRouteKey.set(routeKey);
  }
}
