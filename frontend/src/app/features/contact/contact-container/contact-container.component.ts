import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { catchError, of } from 'rxjs';
import { ContactService } from '../../../core/services/contact.service';
import { ContactAcknowledgement, ContactRequest } from '../../../core/models/contact.model';
import { ApiError } from '../../../core/interceptors/error.interceptor';
import { ContactFormComponent } from '../components/contact-form/contact-form.component';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-contact-container',
  standalone: true,
  imports: [CommonModule, ContactFormComponent, SectionHeadingComponent],
  template: `
    <section class="contact">
      <div class="contact__inner">
        <app-section-heading
          eyebrow="Consultation Intake"
          title="Request a Consultation"
        ></app-section-heading>

        <div class="contact__confirmation" *ngIf="acknowledgement; else formTemplate" role="status">
          <p>{{ acknowledgement.message }}</p>
          <p class="contact__reference">Reference: #{{ acknowledgement.referenceId }}</p>
        </div>

        <ng-template #formTemplate>
          <app-contact-form
            [submitting]="submitting"
            [serverApiError]="apiError"
            (submitted)="handleSubmit($event)"
          ></app-contact-form>
        </ng-template>
      </div>
    </section>
  `,
  styles: [`
    .contact__inner {
      max-width: var(--content-max-width);
      margin: 0 auto;
      padding: var(--space-6) var(--space-3);
    }
    .contact__confirmation {
      border: 1px solid var(--color-success);
      background: rgba(46, 90, 62, 0.08);
      border-radius: var(--radius-sm);
      padding: var(--space-3);
      max-width: 640px;
    }
    .contact__reference {
      color: var(--color-slate-600);
      font-size: var(--fs-caption);
      margin: var(--space-1) 0 0 0;
    }
  `],
})
export class ContactContainerComponent {
  submitting = false;
  apiError: ApiError | null = null;
  acknowledgement: ContactAcknowledgement | null = null;

  constructor(private readonly contactService: ContactService) {}

  handleSubmit(request: ContactRequest): void {
    this.submitting = true;
    this.apiError = null;

    this.contactService
      .submitInquiry(request)
      .pipe(
        catchError((error: ApiError) => {
          this.apiError = error;
          this.submitting = false;
          return of(null);
        })
      )
      .subscribe((result) => {
        this.submitting = false;
        if (result) {
          this.acknowledgement = result;
        }
      });
  }
}
