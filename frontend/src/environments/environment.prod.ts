import { BrandConfig } from '../app/core/models/brand.model';

const brand: BrandConfig = {
  advocateName: 'Cornelias Kipkirui',
  shortTitle: 'Advocate & Arbitrator',
  siteTitle: 'Cornelias Kipkirui — Advocate of the High Court of Kenya & Arbitrator',
  metaDescription:
    'Cornelias Kipkirui: High Court Advocate and Arbitrator in Kenya. Commercial law, dispute resolution and arbitration counsel for corporate and institutional clients.',
  firmName: 'Cornelias Kipkirui Advocates',
};

export const environment = {
  production: true,
  apiBaseUrl: 'https://api.lexiscore.io/api',
  brand,
};
