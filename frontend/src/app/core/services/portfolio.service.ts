import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Portfolio } from '../models/portfolio.model';

/**
 * Thin HTTP boundary for the portfolio-service. Container components depend
 * on this, never on HttpClient directly — keeps API shape changes isolated
 * to one place.
 */
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly baseUrl = `${environment.apiBaseUrl}/portfolio`;

  constructor(private readonly http: HttpClient) {}

  getProfile(): Observable<Portfolio> {
    return this.http.get<Portfolio>(`${this.baseUrl}/profile`);
  }
}
