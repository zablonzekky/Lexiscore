import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { environment } from '../../../environments/environment';

/**
 * Route `title` values are short page labels ("Home", "Insights"). This
 * strategy prefixes/suffixes them with the deployment's advocate name from
 * environment.brand, so rebranding the site to a different advocate never
 * requires touching a route definition.
 */
@Injectable({ providedIn: 'root' })
export class BrandTitleStrategy extends TitleStrategy {
  constructor(
    private readonly title: Title,
    private readonly meta: Meta
  ) {
    super();
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageLabel = this.buildTitle(snapshot);
    const brand = environment.brand;

    const fullTitle =
      pageLabel && pageLabel !== 'Home'
        ? `${pageLabel} — ${brand.advocateName}`
        : brand.siteTitle;

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: brand.metaDescription });
  }
}