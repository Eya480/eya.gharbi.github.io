import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';
import { ScrollService } from '../../services/scroll.service';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-about',
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly i18n = inject(TranslationService);
  private readonly scroll = inject(ScrollService);

  activeSection: 'bio' | 'work' | 'education' = 'bio';

  readonly workExperiences = computed(() =>
    this.i18n.t().about.experiences.filter(e => e.type === 'work')
  );

  readonly educationExperiences = computed(() =>
    this.i18n.t().about.experiences.filter(e => e.type === 'education')
  );

  setSection(section: 'bio' | 'work' | 'education'): void {
    this.activeSection = section;
  }

  getExperienceIcon(type: string): string {
    return type === 'work' ? 'fas fa-briefcase' : 'fas fa-graduation-cap';
  }

  scrollToContact(): void {
    this.scroll.scrollToSection('contact');
  }
}
