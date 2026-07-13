import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer__inner">
        <div>
          <p class="footer__name">{{ brand.advocateName }}</p>
          <p class="footer__meta">{{ brand.shortTitle }}</p>
        </div>
        <p class="footer__copy">&copy; {{ year }} {{ brand.firmName }}. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--color-navy-950);
      color: var(--color-slate-400);
      margin-top: var(--space-7);
    }
    .footer__inner {
      max-width: var(--content-max-width);
      margin: 0 auto;
      padding: var(--space-4) var(--space-3);
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: var(--space-2);
    }
    .footer__name {
      font-family: var(--font-display);
      color: var(--color-off-white);
      margin: 0;
      font-size: 1.05rem;
    }
    .footer__meta {
      margin: 0;
      font-size: var(--fs-caption);
    }
    .footer__copy {
      font-size: var(--fs-caption);
      margin: 0;
    }
  `],
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  readonly brand = environment.brand;
}
