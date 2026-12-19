import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { TranslationService } from '../../services/translation.service';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

interface ContactInfo {
  icon: string;
  title: string;
  value: string;
  link?: string;
  description: string;
}

@Component({
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule, ScrollRevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly fb = inject(FormBuilder);
  readonly i18n = inject(TranslationService);

  contactForm: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  readonly contactInfo = computed<ContactInfo[]>(() => {
    const info = this.i18n.t().contact.info;
    return [
      {
        icon: 'fas fa-envelope',
        title: info.emailTitle,
        value: 'eya.elgharbi.pro@gmail.com',
        link: 'mailto:eya.elgharbi.pro@gmail.com',
        description: info.emailDesc
      },
      {
        icon: 'fas fa-phone',
        title: info.phoneTitle,
        value: '+216 26 087 318',
        link: 'tel:+21626087318',
        description: info.phoneDesc
      },
      {
        icon: 'fas fa-map-marker-alt',
        title: info.locationTitle,
        value: info.locationValue,
        description: info.locationDesc
      },
      {
        icon: 'fas fa-clock',
        title: info.availabilityTitle,
        value: info.availabilityValue,
        description: info.availabilityDesc
      }
    ];
  });

  socialLinks = [
    { icon: 'fab fa-github',   url: 'https://github.com/Eya480',                    label: 'GitHub',   color: '#333' },
    { icon: 'fab fa-linkedin', url: 'https://www.linkedin.com/in/eyaelgharbi/',     label: 'LinkedIn', color: '#0077b5' },
    { icon: 'fab fa-facebook', url: 'https://www.facebook.com/eya.gharbi.237458/',  label: 'Facebook', color: '#1da1f2' },
    { icon: 'fab fa-discord',  url: 'https://discord.com/users/fiery_puppy_42062',  label: 'Discord',  color: '#5865f2' }
  ];

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(1000)]]
    });
  }

  onSubmit(): void {
    if (this.contactForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      this.submitError = false;

      console.log('Form submitted:', this.contactForm.value);

      setTimeout(() => {
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.contactForm.reset();

        setTimeout(() => {
          this.submitSuccess = false;
        }, 5000);
      }, 2000);
    } else {
      this.markFormGroupTouched();
      this.submitError = true;
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.contactForm.controls).forEach(key => {
      this.contactForm.get(key)?.markAsTouched();
    });
  }

  getFieldError(field: string): string {
    const control = this.contactForm.get(field);
    const errors = this.i18n.t().contact.errors;
    if (control?.errors && control.touched) {
      if (control.errors['required']) return errors.required;
      if (control.errors['email']) return errors.email;
      if (control.errors['minlength']) {
        return errors.minLength.replace('{n}', String(control.errors['minlength'].requiredLength));
      }
      if (control.errors['maxlength']) {
        return errors.maxLength.replace('{n}', String(control.errors['maxlength'].requiredLength));
      }
    }
    return '';
  }

  isFieldInvalid(field: string): boolean {
    const control = this.contactForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  downloadCV(): void {
    const link = document.createElement('a');
    link.href = 'assets/cv_EyaGHARBI.pdf';
    link.download = 'CV_EyaGHARBI.pdf';
    link.click();
  }
}
