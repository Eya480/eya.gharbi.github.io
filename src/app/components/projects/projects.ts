import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Project } from '../../models/project';
import { Portfolio } from '../../services/portfolio';
import { TranslationService } from '../../services/translation.service';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, FormsModule, ScrollRevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private readonly portfolioService = inject(Portfolio);
  readonly i18n = inject(TranslationService);

  private readonly flagshipIds = [12, 13, 10]; // SolidMaint, Escape Lab, Ordonna

  readonly categories = ['all', 'web', 'mobile', 'desktop', 'game'];
  readonly selectedCategory = signal<string>('all');
  readonly searchTerm = signal<string>('');
  readonly selectedProjectId = signal<number | null>(null);

  readonly currentPage = signal<number>(1);
  readonly pageSize = 6;

  readonly allProjects = this.portfolioService.projects;

  readonly showFeatured = computed(() =>
    this.selectedCategory() === 'all' && !this.searchTerm().trim()
  );

  readonly featuredProjects = computed(() => {
    const map = new Map(this.allProjects().map(p => [p.id, p]));
    return this.flagshipIds
      .map(id => map.get(id))
      .filter((p): p is Project => !!p);
  });

  readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const term = this.searchTerm().trim().toLowerCase();
    let list = this.allProjects();

    if (this.showFeatured()) {
      list = list.filter(project => !this.flagshipIds.includes(project.id));
    } else if (category !== 'all') {
      list = list.filter(project => project.category === category);
    }

    if (term) {
      list = list.filter(project =>
        project.title.toLowerCase().includes(term) ||
        project.description.toLowerCase().includes(term) ||
        project.technologies.some(tech => tech.toLowerCase().includes(term))
      );
    }

    return list;
  });

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredProjects().length / this.pageSize))
  );

  readonly pagedProjects = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredProjects().slice(start, start + this.pageSize);
  });

  readonly selectedProject = computed<Project | null>(() => {
    const id = this.selectedProjectId();
    if (id === null) return null;
    return this.allProjects().find(p => p.id === id) ?? null;
  });

  filterProjects(category: string = this.selectedCategory()): void {
    this.selectedCategory.set(category);
    this.currentPage.set(1);
  }

  onSearchChange(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
    document.getElementById('projects-grid-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  getPages(): number[] {
    return Array.from({ length: this.totalPages() }, (_, i) => i + 1);
  }

  openProjectModal(project: Project): void {
    this.selectedProjectId.set(project.id);
  }

  closeProjectModal(): void {
    this.selectedProjectId.set(null);
  }

  getStatusBadgeClass(status: string): string {
    const classes: { [key: string]: string } = {
      'completed': 'status-completed',
      'in-progress': 'status-in-progress',
      'planned': 'status-planned'
    };
    return classes[status] || 'status-default';
  }

  getStatusText(status: string): string {
    return this.i18n.t().projects.statuses[status] || status;
  }

  getCategoryLabel(category: string): string {
    return this.i18n.t().projects.categories[category] || category;
  }

  getProjectCountByCategory(category: string): number {
    const list = this.allProjects();
    if (category === 'all') return list.length;
    return list.filter(project => project.category === category).length;
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'assets/iconP.jpg';
  }
}
