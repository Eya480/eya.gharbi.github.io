import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-interests',
  imports: [CommonModule],
  templateUrl: './interests.html',
  styleUrl: './interests.scss',
})
export class Interests {
  readonly i18n = inject(TranslationService);
}
