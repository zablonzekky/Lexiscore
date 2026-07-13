import { BrandConfig } from '../app/core/models/brand.model';

// To stand up LexisCore for a different advocate, copy this file (and
// environment.prod.ts) and change only the `brand` object below — every
// component reads the advocate's name/title/copy from here, never hardcoded.
const brand: BrandConfig = {
  advocateName: 'Cornelias Kipkirui',
  shortTitle: 'Advocate & Arbitrator',
  siteTitle: 'Cornelias Kipkirui — Advocate of the High Court of Kenya & Arbitrator',
  metaDescription:
    'Cornelias Kipkirui: High Court Advocate and Arbitrator in Kenya. Commercial law, dispute resolution and arbitration counsel for corporate and institutional clients.',
  firmName: 'Cornelias Kipkirui Advocates',
};

export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api',
  brand,
};
