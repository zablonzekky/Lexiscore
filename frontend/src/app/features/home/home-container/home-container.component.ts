import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { Portfolio } from '../../../core/models/portfolio.model';
import { HeroComponent } from '../components/hero/hero.component';
import { TimelineComponent } from '../components/timeline/timeline.component';
import { PracticeAreasComponent } from '../components/practice-areas/practice-areas.component';

@Component({
  selector: 'app-home-container',
  standalone: true,
  imports: [CommonModule, RouterLink, HeroComponent, TimelineComponent, PracticeAreasComponent],
  template: `
    <ng-container *ngIf="portfolio; else stateTemplate">
      <app-hero
        [fullName]="portfolio.fullName"
        [title]="portfolio.title"
        [yearsOfExperience]="portfolio.yearsOfExperience"
        [summary]="portfolio.professionalSummary"
      ></app-hero>
      <app-timeline [credentials]="portfolio.credentials"></app-timeline>
      <app-practice-areas [practiceAreas]="portfolio.practiceAreas"></app-practice-areas>
    </ng-container>

    <ng-template #stateTemplate>
      <div class="state-panel" role="status">
        <p *ngIf="loading">Loading profile…</p>
        <p *ngIf="error">
          We could not load the profile right now. Please refresh, or
          <a routerLink="/contact">contact chambers directly</a>.
        </p>
      </div>
    </ng-template>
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
export class HomeContainerComponent implements OnInit {
  portfolio: Portfolio | null = null;
  loading = true;
  error = false;

  constructor(private readonly portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.portfolioService
      .getProfile()
      .pipe(
        catchError(() => {
          this.error = true;
          this.loading = false;
          return of(null);
        })
      )
      .subscribe((profile) => {
        this.loading = false;
        if (profile) {
          this.portfolio = profile;
        }
      });
  }
}
