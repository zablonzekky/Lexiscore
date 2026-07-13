import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { BlogService } from '../../../core/services/blog.service';
import { ArticleDetail } from '../../../core/models/article.model';
import { ArticleBodyComponent } from '../components/article-body/article-body.component';

@Component({
  selector: 'app-blog-detail-container',
  standalone: true,
  imports: [CommonModule, RouterLink, ArticleBodyComponent],
  template: `
    <app-article-body *ngIf="article" [article]="article"></app-article-body>

    <div class="state-panel" *ngIf="!article">
      <p *ngIf="loading" role="status">Loading article…</p>
      <p *ngIf="notFound" role="status">
        We couldn't find that article. <a routerLink="/insights">Back to Insights</a>
      </p>
    </div>
  `,
  styles: [`
    .state-panel {
      max-width: var(--content-max-width);
      margin: 0 auto;
      padding: var(--space-6) var(--space-3);
      color: var(--color-slate-600);
    }
  `],
})
export class BlogDetailContainerComponent implements OnInit {
  article: ArticleDetail | null = null;
  loading = true;
  notFound = false;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly blogService: BlogService
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const slug = params.get('slug')!;
          this.loading = true;
          this.notFound = false;
          return this.blogService.getArticleBySlug(slug).pipe(
            catchError(() => {
              this.notFound = true;
              this.loading = false;
              return of(null);
            })
          );
        })
      )
      .subscribe((article) => {
        this.loading = false;
        this.article = article;
      });
  }
}
