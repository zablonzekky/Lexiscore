import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { PracticeArea } from '../../../../core/models/portfolio.model';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-practice-areas',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent],
  template: `
    <section class="practice">
      <div class="practice__inner">
        <app-section-heading eyebrow="Core Practice Areas" title="Where I Advise"></app-section-heading>
        <div class="practice__grid">
          <article class="practice__card" *ngFor="let area of practiceAreas">
            <h3 class="practice__card-title">{{ area.title }}</h3>
            <p class="practice__card-summary">{{ area.summary }}</p>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .practice {
      background: var(--color-white);
      border-top: 1px solid var(--color-border);
      border-bottom: 1px solid var(--color-border);
    }
    .practice__inner {
      max-width: var(--content-max-width);
      margin: 0 auto;
      padding: var(--space-6) var(--space-3);
    }
    .practice__grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: var(--space-3);
    }
    .practice__card {
      border: 1px solid var(--color-border);
      padding: var(--space-3);
      border-radius: var(--radius-md);
      background: var(--color-off-white);
    }
    .practice__card-title {
      font-size: var(--fs-h3);
      margin: 0 0 var(--space-1) 0;
      color: var(--color-navy-900);
    }
    .practice__card-summary {
      margin: 0;
      color: var(--color-slate-600);
    }
  `],
})
export class PracticeAreasComponent {
  @Input({ required: true }) practiceAreas: PracticeArea[] = [];
}
