export interface ArticleSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
}

export interface ArticleDetail {
  slug: string;
  title: string;
  content: string;
  category: string;
  publishedAt: string;
}

/** Mirrors Spring Data's Page<T> JSON shape. */
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  last: boolean;
}
