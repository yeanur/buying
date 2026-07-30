export interface ServiceCategory {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc?: string;
  detailedDesc?: string;
  middleText?: string;
  concludingText?: string;
  galleryImages?: string[];
  numberedPoints?: string[];
  iconName: string;
  icon?: string;
  imageUrl: string;
  itemsList?: string[];
  features: string[];
  bgAccent?: string;
}

export interface FAQItem {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  role?: string;
  comment: string;
  avatarUrl: string;
  district?: string;
}

export interface ValuationOption {
  id: string;
  label: string;
  minPrice: number;
  maxPrice: number;
  icon: string;
}

export interface Neighborhood {
  name: string;
  zone: string;
  popular?: boolean;
}

export interface ValuationFormState {
  itemType: string;
  condition: string;
  quantity: number;
  district: string;
  notes: string;
  contactPhone: string;
}

export interface InstagramPost {
  id: number;
  title: string;
  imageUrl: string;
  likes: string;
  comments: string;
  postUrl?: string;
}

export interface SiteSettings {
  companyName: string;
  phoneNumber: string;
  phoneInt: string;
  whatsappUrl: string;
  email?: string;
  logoUrl?: string;
  heroImageUrl?: string;
  facebookUrl?: string;
  youtubeUrl?: string;
  xUrl?: string;
  instagramUrl?: string;
  instagramHandle: string;
  instagramFollowers: string;
  instagramPostsCount: string;
  developerCredit: string;
  isMaintenanceMode?: boolean;
  maintenanceMessage?: string;
  showLanguageSwitcher?: boolean;
}

export type UserRole = 'mother' | 'admin' | 'guest';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  clientName?: string;
  status: 'active' | 'suspended';
  createdAt: string;
}

export interface ClientAccount {
  id: string;
  clientName: string;
  email: string;
  password: string;
  phone: string;
  status: 'active' | 'suspended';
  createdAt: string;
}

