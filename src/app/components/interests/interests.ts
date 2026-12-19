import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-interests',
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './interests.html',
  styleUrl: './interests.scss',
})
export class Interests {
  readonly i18n = inject(TranslationService);
}
