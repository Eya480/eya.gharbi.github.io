import { Component, OnInit, inject } from '@angular/core';
import { Skill } from '../../models/skill';
import { Portfolio } from '../../services/portfolio';
import { TranslationService } from '../../services/translation.service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills implements OnInit {
  private readonly portfolioService = inject(Portfolio);
  readonly i18n = inject(TranslationService);

  skills$!: Observable<Skill[]>;
  categories = ['frontend', 'backend', 'database', 'mobile', 'tools', 'ai', 'gamedev'];

  ngOnInit(): void {
    this.skills$ = this.portfolioService.getSkills();
  }

  getSkillsByCategory(skills: Skill[] | null, category: string): Skill[] {
    if (!skills) return [];
    return skills.filter(skill => skill.category === category);
  }

  getCategoryTitle(category: string): string {
    return this.i18n.t().skills.categories[category] || category;
  }

  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      frontend: 'fas fa-code',
      backend: 'fas fa-server',
      database: 'fas fa-database',
      mobile: 'fas fa-mobile-alt',
      tools: 'fas fa-tools',
      ai: 'fas fa-brain',
      gamedev: 'fas fa-gamepad'
    };
    return icons[category] || 'fas fa-star';
  }

  getProgressBarClass(category: string): string {
    const classes: { [key: string]: string } = {
      frontend: 'progress-bar-frontend',
      backend: 'progress-bar-backend',
      database: 'progress-bar-database',
      mobile: 'progress-bar-mobile',
      tools: 'progress-bar-tools',
      ai: 'progress-bar-ai',
      gamedev: 'progress-bar-gamedev'
    };
    return classes[category] || 'progress-bar-primary';
  }
}
