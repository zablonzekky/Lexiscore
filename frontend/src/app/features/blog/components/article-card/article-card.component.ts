import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleSummary } from '../../../../core/models/article.model';

@Component({
  selector: 'app-article-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <a class="card" [routerLink]="['/insights', article.slug]">
      <p class="card__category">{{ article.category }}</p>
      <h3 class="card__title">{{ article.title }}</h3>
      <p class="card__excerpt">{{ article.excerpt }}</p>
      <p class="card__date">{{ article.publishedAt | date: 'longDate' }}</p>
    </a>
  `,
  styles: [`
    .card {
      display: block;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: var(--space-3);
      background: var(--color-white);
      transition: border-color var(--duration-fast) var(--ease-standard);
    }
    .card:hover {
      border-color: var(--color-gold-600);
    }
    .card__category {
      font-size: var(--fs-caption);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--color-gold-600);
      font-weight: 600;
      margin: 0 0 var(--space-1) 0;
    }
    .card__title {
      font-size: var(--fs-h3);
      margin: 0 0 var(--space-1) 0;
    }
    .card__excerpt {
      color: var(--color-slate-600);
      margin: 0 0 var(--space-2) 0;
    }
    .card__date {
      font-size: var(--fs-caption);
      color: var(--color-slate-400);
      margin: 0;
    }
  `],
})
export class ArticleCardComponent {
  @Input({ required: true }) article!: ArticleSummary;
}
