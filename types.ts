export enum ArticleCategory {
  NEWS = 'News',
  TECHNIQUE = 'Technique',
  FEATURES = 'Features',
  REVIEWS = 'Reviews',
  STORE = 'Store',
  CHARTS = 'Charts'
}

export interface Article {
  id: string;
  title: string;
  category: ArticleCategory | string;
  image: string;
  excerpt?: string;
  url?: string;
  author?: string;
  date?: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number; // Changed to mandatory number
  url: string;
}

export interface Spotlight {
  id: string;
  name: string;
  image: string;
  link: string;
  description: string;
}

export interface EditorsPick {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  link: string;
}