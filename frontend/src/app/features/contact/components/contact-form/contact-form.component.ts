import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactRequest, InquiryArea } from '../../../../core/models/contact.model';
import { ApiError } from '../../../../core/interceptors/error.interceptor';
import { UiButtonComponent } from '../../../../shared/components/ui-button/ui-button.component';

interface InquiryAreaOption {
  value: InquiryArea;
  label: string;
}

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UiButtonComponent],
  template: `
    <form class="form" [formGroup]="form" (ngSubmit)="handleSubmit()" novalidate>
      <div class="form__row">
        <label class="form__label" for="fullName">Full name</label>
        <input class="form__input" id="fullName" type="text" formControlName="fullName" />
        <p class="form__error" *ngIf="fieldError('fullName')">{{ fieldError('fullName') }}</p>
      </div>

      <div class="form__row">
        <label class="form__label" for="organization">Organization</label>
        <input class="form__input" id="organization" type="text" formControlName="organization" />
        <p class="form__error" *ngIf="fieldError('organization')">{{ fieldError('organization') }}</p>
      </div>

      <div class="form__row form__row--split">
        <div>
          <label class="form__label" for="email">Email</label>
          <input class="form__input" id="email" type="email" formControlName="email" />
          <p class="form__error" *ngIf="fieldError('email')">{{ fieldError('email') }}</p>
        </div>
        <div>
          <label class="form__label" for="phoneNumber">Phone (optional)</label>
          <input class="form__input" id="phoneNumber" type="tel" formControlName="phoneNumber" />
          <p class="form__error" *ngIf="fieldError('phoneNumber')">{{ fieldError('phoneNumber') }}</p>
        </div>
      </div>

      <div class="form__row">
        <label class="form__label" for="inquiryArea">Inquiry area</label>
        <select class="form__input" id="inquiryArea" formControlName="inquiryArea">
          <option [ngValue]="null" disabled>Select an inquiry area</option>
          <option *ngFor="let option of inquiryAreaOptions" [ngValue]="option.value">
            {{ option.label }}
          </option>
        </select>
        <p class="form__error" *ngIf="fieldError('inquiryArea')">{{ fieldError('inquiryArea') }}</p>
      </div>

      <div class="form__row">
        <label class="form__label" for="message">Message</label>
        <textarea class="form__input form__textarea" id="message" rows="6" formControlName="message"></textarea>
        <p class="form__error" *ngIf="fieldError('message')">{{ fieldError('message') }}</p>
      </div>

      <p class="form__server-error" *ngIf="serverError" role="alert">{{ serverError }}</p>

      <app-ui-button type="submit" variant="primary" [disabled]="submitting">
        {{ submitting ? 'Sending…' : 'Submit Consultation Request' }}
      </app-ui-button>
    </form>
  `,
  styles: [`
    .form { display: flex; flex-direction: column; gap: var(--space-3); max-width: 640px; }
    .form__row--split {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-3);
    }
    .form__label {
      display: block;
      font-size: var(--fs-caption);
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--color-slate-600);
      margin-bottom: var(--space-1);
    }
    .form__input {
      width: 100%;
      font-family: var(--font-body);
      font-size: var(--fs-body);
      padding: 0.7rem 0.85rem;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      background: var(--color-white);
      color: var(--color-charcoal-800);
    }
    .form__textarea { resize: vertical; }
    .form__error {
      color: var(--color-danger);
      font-size: var(--fs-caption);
      margin: 0.35rem 0 0 0;
    }
    .form__server-error {
      color: var(--color-danger);
      background: rgba(138, 46, 46, 0.08);
      border: 1px solid var(--color-danger);
      border-radius: var(--radius-sm);
      padding: var(--space-2);
      font-size: 0.9rem;
    }
    @media (max-width: 560px) {
      .form__row--split { grid-template-columns: 1fr; }
    }
  `],
})
export class ContactFormComponent implements OnInit {
  @Input() submitting = false;
  @Input() serverApiError: ApiError | null = null;
  @Output() submitted = new EventEmitter<ContactRequest>();

  readonly inquiryAreaOptions: InquiryAreaOption[] = [
    { value: 'COMMERCIAL_LAW', label: 'Commercial Law' },
    { value: 'DISPUTE_RESOLUTION', label: 'Dispute Resolution' },
    { value: 'ARBITRATION', label: 'Arbitration' },
    { value: 'GENERAL_CONSULTATION', label: 'General Consultation' },
  ];

  private readonly fb = inject(FormBuilder);

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    organization: ['', [Validators.required, Validators.maxLength(160)]],
    email: ['', [Validators.required, Validators.email]],
    phoneNumber: [''],
    inquiryArea: [null as InquiryArea | null, Validators.required],
    message: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(4000)]],
  });

  get serverError(): string | null {
    return this.serverApiError?.status !== 400 ? this.serverApiError?.message ?? null : null;
  }

  ngOnInit(): void {}

  fieldError(field: string): string | null {
    const control = this.form.get(field);
    const backendMessage = this.serverApiError?.fieldErrors?.[field];
    if (backendMessage) return backendMessage;
    if (control?.touched && control.invalid) {
      if (control.errors?.['required']) return 'This field is required.';
      if (control.errors?.['email']) return 'Enter a valid email address.';
      if (control.errors?.['minlength']) {
        return `Minimum length is ${control.errors['minlength'].requiredLength} characters.`;
      }
      if (control.errors?.['maxlength']) {
        return `Maximum length is ${control.errors['maxlength'].requiredLength} characters.`;
      }
    }
    return null;
  }

  handleSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submitted.emit(this.form.getRawValue() as ContactRequest);
  }
}