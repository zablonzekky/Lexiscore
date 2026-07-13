import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ArticleDetail, ArticleSummary, Page } from '../models/article.model';

@Injectable({ providedIn: 'root' })
export class BlogService {
  private readonly baseUrl = `${environment.apiBaseUrl}/blog`;

  constructor(private readonly http: HttpClient) {}

  getArticles(page = 0, size = 9): Observable<Page<ArticleSummary>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<Page<ArticleSummary>>(`${this.baseUrl}/articles`, { params });
  }

  getArticleBySlug(slug: string): Observable<ArticleDetail> {
    return this.http.get<ArticleDetail>(`${this.baseUrl}/articles/${slug}`);
  }
}
