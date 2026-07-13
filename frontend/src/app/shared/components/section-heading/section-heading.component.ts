import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="section-heading">
      <p class="section-heading__eyebrow" *ngIf="eyebrow">{{ eyebrow }}</p>
      <h2 class="section-heading__title">{{ title }}</h2>
    </div>
  `,
  styles: [`
    .section-heading {
      margin-bottom: var(--space-4);
      max-width: 640px;
    }
    .section-heading__eyebrow {
      font-size: var(--fs-caption);
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--color-gold-600);
      font-weight: 600;
      margin: 0 0 var(--space-1) 0;
    }
    .section-heading__title {
      font-size: var(--fs-h2);
      margin: 0;
    }
  `],
})
export class SectionHeadingComponent {
  @Input() eyebrow?: string;
  @Input({ required: true }) title!: string;
}
