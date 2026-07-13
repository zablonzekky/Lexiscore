import { Routes } from '@angular/router';

// `title` here is a short, page-specific label. The actual browser tab title
// (which includes the advocate's name) is assembled at runtime by
// BrandTitleStrategy from environment.brand, so no route hardcodes an
// advocate's name.
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home-container/home-container.component').then(
        (m) => m.HomeContainerComponent
      ),
    title: 'Home',
  },
  {
    path: 'insights',
    loadComponent: () =>
      import('./features/blog/blog-list-container/blog-list-container.component').then(
        (m) => m.BlogListContainerComponent
      ),
    title: 'Insights',
  },
  {
    path: 'insights/:slug',
    loadComponent: () =>
      import('./features/blog/blog-detail-container/blog-detail-container.component').then(
        (m) => m.BlogDetailContainerComponent
      ),
    title: 'Insights',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/contact-container/contact-container.component').then(
        (m) => m.ContactContainerComponent
      ),
    title: 'Contact',
  },
  { path: '**', redirectTo: '' },
];
