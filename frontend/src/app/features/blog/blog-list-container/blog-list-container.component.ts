import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { catchError, of } from 'rxjs';
import { BlogService } from '../../../core/services/blog.service';
import { ArticleSummary, Page } from '../../../core/models/article.model';
import { ArticleCardComponent } from '../components/article-card/article-card.component';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { UiButtonComponent } from '../../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-blog-list-container',
  standalone: true,
  imports: [CommonModule, ArticleCardComponent, SectionHeadingComponent, UiButtonComponent],
  template: `
    <section class="insights">
      <div class="insights__inner">
        <app-section-heading eyebrow="Legal Insights" title="Articles &amp; Case Analyses"></app-section-heading>

        <p *ngIf="loading" role="status">Loading articles…</p>
        <p *ngIf="error" role="status">
          We could not load insights right now. Please refresh the page.
        </p>

        <div class="insights__grid" *ngIf="page as p">
          <app-article-card *ngFor="let article of p.content" [article]="article"></app-article-card>
        </div>

        <div class="insights__pagination" *ngIf="page && page.totalPages > 1">
          <app-ui-button variant="secondary" [disabled]="pageIndex === 0" (click)="goToPage(pageIndex - 1)">
            Previous
          </app-ui-button>
          <span class="insights__page-status">Page {{ pageIndex + 1 }} of {{ page.totalPages }}</span>
          <app-ui-button variant="secondary" [disabled]="page.last" (click)="goToPage(pageIndex + 1)">
            Next
          </app-ui-button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .insights__inner {
      max-width: var(--content-max-width);
      margin: 0 auto;
      padding: var(--space-6) var(--space-3);
    }
    .insights__grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: var(--space-3);
      margin-bottom: var(--space-4);
    }
    .insights__pagination {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }
    .insights__page-status {
      color: var(--color-slate-600);
      font-size: var(--fs-caption);
    }
  `],
})
export class BlogListContainerComponent implements OnInit {
  page: Page<ArticleSummary> | null = null;
  pageIndex = 0;
  loading = true;
  error = false;

  constructor(private readonly blogService: BlogService) {}

  ngOnInit(): void {
    this.fetchPage(0);
  }

  goToPage(index: number): void {
    if (index < 0) return;
    this.fetchPage(index);
  }

  private fetchPage(index: number): void {
    this.loading = true;
    this.error = false;
    this.blogService
      .getArticles(index)
      .pipe(
        catchError(() => {
          this.error = true;
          this.loading = false;
          return of(null);
        })
      )
      .subscribe((result) => {
        this.loading = false;
        if (result) {
          this.page = result;
          this.pageIndex = index;
        }
      });
  }
}
