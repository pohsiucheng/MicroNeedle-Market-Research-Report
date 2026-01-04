
export enum BusinessModel {
  DIRECT = 'Direct Sales',
  DISTRIBUTION = 'Distribution Network',
  HYBRID = 'Hybrid (Direct + Dist)',
  RAAS = 'Revenue as a Service'
}

export enum TargetAudience {
  CLINICS = 'Medical Aesthetics Clinics',
  HOSPITALS = 'Dermatology Hospitals',
  SPAS = 'High-end Medspas',
  HOME = 'Home-use Consumers'
}

export interface ClinicalData {
  studyName: string;
  result: string;
  year: number;
}

export interface Review {
  user: string;
  role: string;
  comment: string;
  rating: number;
}

export interface Reference {
  title: string;
  url: string;
}

export interface Company {
  id: string;
  name: string;
  origin: string;
  logo: string;
  rank: number;
  revenue: number; // In Million USD
  equipmentPrice: number; // Average unit price in USD
  treatmentCost: number; // Average treatment price in USD
  certifications: string[];
  salesRegions: string[];
  applicationAreas: string[];
  businessModel: BusinessModel;
  targetAudience: TargetAudience[];
  description: string;
  websiteUrl: string;
  mainProducts: {
    name: string;
    features: string[];
  }[];
  clinicalStudies: ClinicalData[];
  customerReviews: Review[];
  marketShare: number; // Percentage
}

export interface FilterState {
  search: string;
  model: string;
  audience: string;
  sort: 'rank' | 'price' | 'revenue';
}
