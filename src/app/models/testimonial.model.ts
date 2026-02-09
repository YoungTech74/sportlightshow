export interface Testimonial {
  id: string;
  author: string;
  role?: string;
  company?: string;
  quote: string;
  rating?: number;
  imageUrl?: string;
}
