import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  imports: [CommonModule],
  styleUrls: ['./hero.scss'],
})
export class Hero implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  readonly i18n = inject(TranslationService);

  typedText = '';
  private phrases: string[] = [];
  private currentPhraseIndex = 0;
  private currentCharIndex = 0;
  private isDeleting = false;
  private readonly typingSpeed = 100;
  private readonly deletingSpeed = 50;
  private readonly pauseTime = 2000;
  private typingTimeout: ReturnType<typeof setTimeout> | null = null;
  private contentTimeout: ReturnType<typeof setTimeout> | null = null;

  imageLoaded = false;
  showContent = false;

  constructor() {
    effect(() => {
      this.phrases = this.i18n.t().hero.phrases;
      this.restartTypingAnimation();
    });
  }

  ngOnInit(): void {
    this.contentTimeout = setTimeout(() => {
      this.showContent = true;
    }, 500);
  }

  ngOnDestroy(): void {
    if (this.typingTimeout) clearTimeout(this.typingTimeout);
    if (this.contentTimeout) clearTimeout(this.contentTimeout);
  }

  private restartTypingAnimation(): void {
    if (this.typingTimeout) {
      clearTimeout(this.typingTimeout);
      this.typingTimeout = null;
    }
    this.currentPhraseIndex = 0;
    this.currentCharIndex = 0;
    this.isDeleting = false;
    this.typedText = '';

    if (this.phrases.length > 0) {
      this.typingTimeout = setTimeout(() => this.tickTyping(), 400);
    }
  }

  private tickTyping(): void {
    if (!this.phrases.length) return;
    const currentPhrase = this.phrases[this.currentPhraseIndex];

    if (this.isDeleting) {
      this.typedText = currentPhrase.substring(0, this.currentCharIndex - 1);
      this.currentCharIndex--;
    } else {
      this.typedText = currentPhrase.substring(0, this.currentCharIndex + 1);
      this.currentCharIndex++;
    }

    let delay = this.isDeleting ? this.deletingSpeed : this.typingSpeed;

    if (!this.isDeleting && this.currentCharIndex === currentPhrase.length) {
      delay = this.pauseTime;
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentCharIndex === 0) {
      this.isDeleting = false;
      this.currentPhraseIndex = (this.currentPhraseIndex + 1) % this.phrases.length;
      delay = 500;
    }

    this.typingTimeout = setTimeout(() => this.tickTyping(), delay);
  }

  onImageLoad(): void {
    this.imageLoaded = true;
  }

  scrollTo(section: string): void {
    this.router.navigate(['/' + section]).then(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
