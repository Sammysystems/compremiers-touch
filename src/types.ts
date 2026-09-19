export type PageId = 'home' | 'services' | 'gallery' | 'about' | 'contact';

export interface ServiceItem {
  id: string;
  category: 'bridal' | 'braids' | 'wigs' | 'locs' | 'care' | 'addons';
  name: string;
  tagline: string;
  description: string;
  details: string[];
  duration?: string;
  pricingNote: string;
  imageUrl: string;
  featured?: boolean;
}

export interface ReviewItem {
  id: string;
  reviewerName: string;
  rating: number;
  location?: string;
  quote: string;
  highlight: string;
  serviceMentioned: string;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'bridal' | 'braids' | 'wigs' | 'locs';
  categoryLabel: string;
  imageUrl: string;
  description: string;
  aspectRatio?: 'tall' | 'wide' | 'square';
}

export interface BookingFormData {
  name: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'preparation' | 'policies';
  categoryLabel: string;
}

export interface PriceListItem {
  id: string;
  name: string;
  category: 'braids' | 'weaving' | 'wigs' | 'natural' | 'bridal' | 'treatments' | 'beauty';
  categoryLabel: string;
  salonPrice: number;
  homePrice?: number;
  genPrice?: number;
  electricityPrice?: number;
  description: string;
  badge?: string;
  duration?: string;
  homeAvailable?: boolean;
}


