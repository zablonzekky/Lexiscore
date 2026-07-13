import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="nav">
      <div class="nav__inner">
        <a routerLink="/" class="nav__brand">
          <span class="nav__brand-name">{{ brand.advocateName }}</span>
          <span class="nav__brand-tag">{{ brand.shortTitle }}</span>
        </a>
        <nav class="nav__links" aria-label="Primary">
          <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
          <a routerLink="/insights" routerLinkActive="is-active">Insights</a>
          <a routerLink="/contact" routerLinkActive="is-active" class="nav__cta">Request Consultation</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .nav {
      background: var(--color-navy-900);
      border-bottom: 1px solid var(--color-navy-800);
      position: sticky;
      top: 0;
      z-index: 40;
    }
    .nav__inner {
      max-width: var(--content-max-width);
      margin: 0 auto;
      padding: var(--space-2) var(--space-3);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
    }
    .nav__brand {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }
    .nav__brand-name {
      font-family: var(--font-display);
      color: var(--color-off-white);
      font-size: 1.15rem;
      font-weight: 600;
      letter-spacing: 0.01em;
    }
    .nav__brand-tag {
      font-family: var(--font-body);
      color: var(--color-gold-500);
      font-size: var(--fs-caption);
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .nav__links {
      display: flex;
      align-items: center;
      gap: var(--space-4);
    }
    .nav__links a {
      color: var(--color-off-white);
      font-size: 0.9375rem;
      font-weight: 500;
      padding-bottom: 2px;
      border-bottom: 1px solid transparent;
      transition: border-color var(--duration-fast) var(--ease-standard);
    }
    .nav__links a.is-active,
    .nav__links a:hover {
      border-bottom-color: var(--color-gold-500);
    }
    .nav__cta {
      border: 1px solid var(--color-gold-500);
      padding: var(--space-1) var(--space-2);
      border-radius: var(--radius-sm);
    }
    @media (max-width: 720px) {
      .nav__inner { flex-direction: column; align-items: flex-start; gap: var(--space-2); }
      .nav__links { flex-wrap: wrap; gap: var(--space-2); }
    }
  `],
})
export class NavbarComponent {
  readonly brand = environment.brand;
}
