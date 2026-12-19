export type ArticleCategory =
  | 'Pijat Tradisional'
  | 'Refleksologi & Terapi'
  | 'Kesehatan & Relaksasi'
  | 'Tips & Gaya Hidup'
  | 'Berita & Industri';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface MassageArticle {
  id: number;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: ArticleCategory;
  author: string;
  authorRole: string;
  publishedAt: string;
  displayDate: string;
  readTimeMinutes: number;
  keywords: string[];
  keyTakeaways: string[];
  sections: ArticleSection[];
}

export type ServicePillar = 'massage' | 'cleaning';

export interface ServiceItem {
  id: string;
  pillar: ServicePillar;
  number: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  baseDurationMinutes: number;
  durationLabel: string;
  basePriceIdr: number;
  inclusions: string[];
  idealFor: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  service: string;
  quote: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface InquiryPayload {
  name: string;
  phone: string;
  email: string;
  city: string;
  topic: 'pemesanan' | 'kemitraan-kota' | 'daftar-terapis' | 'korporasi';
  message: string;
}

export interface InquiryResult {
  id: string;
  receivedAt: string;
  topic: InquiryPayload['topic'];
  name: string;
}
