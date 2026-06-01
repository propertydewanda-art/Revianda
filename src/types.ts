export interface Property {
  id: string;
  name: string;
  location: string;
  price: string;
  numericPrice: number; // For sorting and filtering
  type: string; // 'Minimalist' | 'Cluster' | 'Strategic' | 'Investment'
  beds: number;
  baths: number;
  sqft: number; // building size in m2
  landSqft: number; // land size in m2
  carport: number;
  imageUrl: string;
  isPromoDP0: boolean;
  isHotDeal: boolean;
  badges: string[];
  description: string;
  detailedDescription: string;
  amenities: string[];
  cicilanEstimasi: string; // monthly installment estimation
}

export interface LeadSubmission {
  id: string;
  name: string;
  whatsapp: string;
  budget: string;
  location: string;
  propertyName?: string;
  type: 'general_consultation' | 'survey_booking';
  surveyDate?: string;
  surveyTime?: string;
  timestamp: string;
  status: 'Baru' | 'Dihubungi' | 'Closing';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
  propertyBought: string;
}

export interface FilterOptions {
  location: string;
  maxBudget: number;
  beds: number;
  dpZeroOnly: boolean;
}
