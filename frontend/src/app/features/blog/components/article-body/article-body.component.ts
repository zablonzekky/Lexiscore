import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ArticleDetail } from '../../../../core/models/article.model';

@Component({
  selector: 'app-article-body',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="article">
      <p class="article__category">{{ article.category }}</p>
      <h1 class="article__title">{{ article.title }}</h1>
      <p class="article__date">{{ article.publishedAt | date: 'longDate' }}</p>
      <div class="article__content">
        <p *ngFor="let paragraph of paragraphs">{{ paragraph }}</p>
      </div>
    </article>
  `,
  styles: [`
    .article {
      max-width: 720px;
      margin: 0 auto;
      padding: var(--space-6) var(--space-3);
    }
    .article__category {
      font-size: var(--fs-caption);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--color-gold-600);
      font-weight: 600;
      margin: 0 0 var(--space-1) 0;
    }
    .article__title {
      font-size: var(--fs-h1);
      margin: 0 0 var(--space-1) 0;
    }
    .article__date {
      color: var(--color-slate-400);
      font-size: var(--fs-caption);
      margin: 0 0 var(--space-4) 0;
    }
    .article__content p {
      margin: 0 0 var(--space-3) 0;
      font-size: var(--fs-body-lg);
      color: var(--color-charcoal-800);
    }
  `],
})
export class ArticleBodyComponent {
  @Input({ required: true }) article!: ArticleDetail;

  get paragraphs(): string[] {
    return this.article.content.split(/\n{2,}/).filter((p) => p.trim().length > 0);
  }
}
