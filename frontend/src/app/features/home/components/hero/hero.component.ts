import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiButtonComponent } from '../../../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, UiButtonComponent],
  template: `
    <section class="hero">
      <div class="hero__inner">
        <p class="hero__eyebrow">{{ yearsOfExperience }}+ Years of Professional Legal Practice</p>
        <h1 class="hero__title">{{ fullName }}</h1>
        <p class="hero__role">{{ title }}</p>
        <p class="hero__summary">{{ summary }}</p>
        <div class="hero__actions">
          <a routerLink="/contact">
            <app-ui-button variant="primary">Request a Consultation</app-ui-button>
          </a>
          <a routerLink="/insights">
            <app-ui-button variant="secondary">Read Legal Insights</app-ui-button>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      background: var(--color-navy-900);
      color: var(--color-off-white);
    }
    .hero__inner {
      max-width: var(--content-max-width);
      margin: 0 auto;
      padding: var(--space-7) var(--space-3) var(--space-6);
    }
    .hero__eyebrow {
      color: var(--color-gold-500);
      font-size: var(--fs-caption);
      letter-spacing: 0.14em;
      text-transform: uppercase;
      font-weight: 600;
      margin: 0 0 var(--space-2) 0;
    }
    .hero__title {
      font-size: var(--fs-hero);
      line-height: var(--lh-tight);
      color: var(--color-off-white);
      margin: 0 0 var(--space-1) 0;
      max-width: 16ch;
    }
    .hero__role {
      font-family: var(--font-body);
      font-size: var(--fs-body-lg);
      color: var(--color-slate-400);
      margin: 0 0 var(--space-3) 0;
    }
    .hero__summary {
      max-width: 60ch;
      font-size: var(--fs-body-lg);
      color: var(--color-off-white);
      opacity: 0.92;
      margin: 0 0 var(--space-4) 0;
    }
    .hero__actions {
      display: flex;
      gap: var(--space-2);
      flex-wrap: wrap;
    }
  `],
})
export class HeroComponent {
  @Input({ required: true }) fullName!: string;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) yearsOfExperience!: number;
  @Input({ required: true }) summary!: string;
}
