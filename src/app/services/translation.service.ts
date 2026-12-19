import { Injectable, computed, effect, signal } from '@angular/core';
import { EN } from '../i18n/en';
import { FR } from '../i18n/fr';
import { Lang, Translations } from '../i18n/types';

const STORAGE_KEY = 'lang';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private readonly dictionaries: Record<Lang, Translations> = {
    en: EN,
    fr: FR
  };

  readonly lang = signal<Lang>(this.readInitialLang());
  readonly t = computed<Translations>(() => this.dictionaries[this.lang()]);
  readonly dateLocale = computed<string>(() => (this.lang() === 'fr' ? 'fr-FR' : 'en-US'));

  constructor() {
    effect(() => {
      const current = this.lang();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = current;
      }
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, current);
      }
    });
  }

  toggleLang(): void {
    this.lang.update(current => (current === 'en' ? 'fr' : 'en'));
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
  }

  private readInitialLang(): Lang {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'fr') {
        return saved;
      }
    }
    return 'en';
  }
}
