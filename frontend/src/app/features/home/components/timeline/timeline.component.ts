import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Credential } from '../../../../core/models/portfolio.model';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';

const TYPE_LABELS: Record<Credential['type'], string> = {
  ACADEMIC: 'Academic',
  PROFESSIONAL_CERTIFICATION: 'Certification',
  BAR_ADMISSION: 'Bar Admission',
};

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent],
  template: `
    <section class="timeline">
      <div class="timeline__inner">
        <app-section-heading eyebrow="Academic &amp; Professional Record" title="Credentials"></app-section-heading>
        <ol class="timeline__list">
          <li class="timeline__item" *ngFor="let credential of credentials">
            <span class="timeline__year">{{ credential.yearCompleted }}</span>
            <div class="timeline__content">
              <p class="timeline__type">{{ typeLabels[credential.type] }}</p>
              <p class="timeline__title">{{ credential.title }}</p>
              <p class="timeline__institution">{{ credential.institution }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  `,
  styles: [`
    .timeline__inner {
      max-width: var(--content-max-width);
      margin: 0 auto;
      padding: var(--space-6) var(--space-3);
    }
    .timeline__list {
      list-style: none;
      margin: 0;
      padding: 0;
      border-left: 1px solid var(--color-border);
    }
    .timeline__item {
      display: grid;
      grid-template-columns: 100px 1fr;
      gap: var(--space-3);
      padding: var(--space-2) 0 var(--space-2) var(--space-3);
      position: relative;
    }
    .timeline__item::before {
      content: '';
      position: absolute;
      left: -5px;
      top: 1.6rem;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--color-gold-600);
    }
    .timeline__year {
      font-family: var(--font-display);
      color: var(--color-navy-900);
      font-size: 1.15rem;
      font-weight: 600;
    }
    .timeline__type {
      font-size: var(--fs-caption);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--color-slate-600);
      margin: 0 0 0.25rem 0;
    }
    .timeline__title {
      font-weight: 600;
      margin: 0 0 0.15rem 0;
      color: var(--color-navy-900);
    }
    .timeline__institution {
      margin: 0;
      color: var(--color-slate-600);
    }
    @media (max-width: 560px) {
      .timeline__item { grid-template-columns: 1fr; gap: var(--space-1); }
    }
  `],
})
export class TimelineComponent {
  @Input({ required: true }) credentials: Credential[] = [];
  readonly typeLabels = TYPE_LABELS;
}
