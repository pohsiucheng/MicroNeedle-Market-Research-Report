
import { Company, BusinessModel, TargetAudience, Reference } from './types';

export const COMPANIES: Company[] = [
  {
    id: 'dermapenworld',
    name: 'DermapenWorld (Equipmed)',
    origin: 'Australia',
    logo: 'https://picsum.photos/200/200?random=1',
    rank: 1,
    revenue: 120,
    equipmentPrice: 4500,
    treatmentCost: 250,
    certifications: ['CE', 'FDA', 'TGA'],
    salesRegions: ['Global', 'EU', 'USA', 'Asia'],
    applicationAreas: ['Skin Rejuvenation', 'Acne Scarring', 'Alopecia'],
    businessModel: BusinessModel.HYBRID,
    targetAudience: [TargetAudience.CLINICS, TargetAudience.SPAS],
    description: 'DermapenWorld is the global leader in microneedling, famous for its Dermapen 4 device which offers unparalleled speed and precision.',
    websiteUrl: 'https://www.dermapenworld.com/',
    mainProducts: [
      { name: 'Dermapen 4', features: ['ACM Technology', 'Bluetooth connectivity', '1920 punctures/sec'] },
      { name: 'Dp Dermaceuticals', features: ['Specialized meso-glides', 'Post-treatment repair'] }
    ],
    clinicalStudies: [
      { studyName: 'Efficacy of DP4 in Melasma', result: '85% improvement after 4 sessions', year: 2022 }
    ],
    customerReviews: [
      { user: 'Dr. Sarah J.', role: 'Clinic Owner', comment: 'The gold standard for a reason.', rating: 5 }
    ],
    marketShare: 28
  },
  {
    id: 'skinpen',
    name: 'Crown Aesthetics (SkinPen)',
    origin: 'USA',
    logo: 'https://picsum.photos/200/200?random=2',
    rank: 2,
    revenue: 95,
    equipmentPrice: 6000,
    treatmentCost: 300,
    certifications: ['FDA Cleared', 'CE Class IIa'],
    salesRegions: ['North America', 'Europe'],
    applicationAreas: ['Acne Scars', 'Neck Wrinkles'],
    businessModel: BusinessModel.DIRECT,
    targetAudience: [TargetAudience.CLINICS, TargetAudience.HOSPITALS],
    description: 'SkinPen was the first FDA-cleared microneedling device. It is known for its rigorous safety standards and clinical validation.',
    websiteUrl: 'https://crownaesthetics.com/products/skinpen/',
    mainProducts: [
      { name: 'SkinPen Precision', features: ['Single-use needle cartridges', 'Inductive charging'] }
    ],
    clinicalStudies: [
      { studyName: 'Safety Study for Neck Wrinkles', result: '90% patient satisfaction', year: 2021 }
    ],
    customerReviews: [
      { user: 'James L.', role: 'Dermatologist', comment: 'Patient safety is my priority, hence SkinPen.', rating: 5 }
    ],
    marketShare: 22
  },
  {
    id: 'nanopore',
    name: 'Sesderma (Nanopore)',
    origin: 'Spain',
    logo: 'https://picsum.photos/200/200?random=3',
    rank: 3,
    revenue: 65,
    equipmentPrice: 3800,
    treatmentCost: 180,
    certifications: ['CE', 'ISO'],
    salesRegions: ['Europe', 'Latin America'],
    applicationAreas: ['Transdermal Delivery', 'Anti-aging'],
    businessModel: BusinessModel.DISTRIBUTION,
    targetAudience: [TargetAudience.CLINICS, TargetAudience.SPAS],
    description: 'Developed by Dr. Gabriel Serrano, Nanopore specializes in high-speed micro-punctures combined with liposomal serums.',
    websiteUrl: 'https://nanopore.es/',
    mainProducts: [
      { name: 'Nanopore Stylus', features: ['Linear puncture technology', 'Zero vibration'] }
    ],
    clinicalStudies: [
      { studyName: 'Combination Therapy Study', result: 'Enhanced absorption by 400%', year: 2023 }
    ],
    customerReviews: [
      { user: 'Ana P.', role: 'Aesthetician', comment: 'Minimal downtime compared to rollers.', rating: 4 }
    ],
    marketShare: 12
  },
  {
    id: 'mdpen',
    name: 'MDPen',
    origin: 'USA',
    logo: 'https://picsum.photos/200/200?random=4',
    rank: 4,
    revenue: 40,
    equipmentPrice: 2500,
    treatmentCost: 150,
    certifications: ['FDA Listed', 'Health Canada'],
    salesRegions: ['USA', 'Canada'],
    applicationAreas: ['Stretch Marks', 'Skin Tightening'],
    businessModel: BusinessModel.DIRECT,
    targetAudience: [TargetAudience.CLINICS, TargetAudience.SPAS],
    description: 'MDPen focuses on practitioner education and high-quality stainless steel needles for deep skin remodeling.',
    websiteUrl: 'https://mdpen.co/',
    mainProducts: [
      { name: 'MDPen Wireless', features: ['Adjustable needle depth 0-2.5mm', 'Li-ion battery'] }
    ],
    clinicalStudies: [
      { studyName: 'Stretch Mark Reduction', result: 'Significant texture improvement in 5 sessions', year: 2020 }
    ],
    customerReviews: [
      { user: 'Robert M.', role: 'MedSpa Director', comment: 'Excellent ROI and training programs.', rating: 5 }
    ],
    marketShare: 8
  },
  {
    id: 'nanopass',
    name: 'Aesthetic Group (Nanopass)',
    origin: 'France',
    logo: 'https://picsum.photos/200/200?random=5',
    rank: 5,
    revenue: 35,
    equipmentPrice: 4200,
    treatmentCost: 200,
    certifications: ['CE', 'ISO 13485'],
    salesRegions: ['EU', 'Middle East'],
    applicationAreas: ['Intradermal Injection', 'Hair Growth'],
    businessModel: BusinessModel.HYBRID,
    targetAudience: [TargetAudience.HOSPITALS, TargetAudience.CLINICS],
    description: 'A French pioneer focusing on precision micro-needles for painless drug delivery and skin revitalization.',
    websiteUrl: 'https://www.aestheticgroup.fr/',
    mainProducts: [
      { name: 'Meso-Gun Classic', features: ['High frequency injection', 'Customizable dosages'] }
    ],
    clinicalStudies: [
      { studyName: 'Scalp Mesotherapy Study', result: '30% increase in hair density', year: 2021 }
    ],
    customerReviews: [
      { user: 'Dr. Lucas', role: 'Trichologist', comment: 'The most precise injection depth in the market.', rating: 4 }
    ],
    marketShare: 7
  },
  {
    id: 'drpen',
    name: 'Dr. Pen (Zhongshan)',
    origin: 'China',
    logo: 'https://picsum.photos/200/200?random=6',
    rank: 6,
    revenue: 55,
    equipmentPrice: 150,
    treatmentCost: 80,
    certifications: ['CE', 'RoHS', 'FCC'],
    salesRegions: ['Global', 'E-commerce'],
    applicationAreas: ['Personal Care', 'Home Meso'],
    businessModel: BusinessModel.DISTRIBUTION,
    targetAudience: [TargetAudience.HOME, TargetAudience.SPAS],
    description: 'Dr. Pen is the world\'s largest manufacturer by volume, dominating the entry-level and home-use segments through e-commerce.',
    websiteUrl: 'https://drpen.com/',
    mainProducts: [
      { name: 'Dr. Pen M8', features: ['Digital display', '6 speeds', 'Fine gauge needles'] },
      { name: 'Dr. Pen A6S', features: ['Dual battery', 'Professional motor'] }
    ],
    clinicalStudies: [
      { studyName: 'Home-use Safety Study', result: 'Safe for non-professional use under 0.5mm', year: 2022 }
    ],
    customerReviews: [
      { user: 'Linda S.', role: 'Home User', comment: 'Saved me thousands in professional treatments.', rating: 5 }
    ],
    marketShare: 15
  },
  {
    id: 'candela',
    name: 'Candela Medical (Exceed)',
    origin: 'USA',
    logo: 'https://picsum.photos/200/200?random=7',
    rank: 7,
    revenue: 300,
    equipmentPrice: 8500,
    treatmentCost: 350,
    certifications: ['FDA Cleared for Acne Scars', 'CE'],
    salesRegions: ['Global'],
    applicationAreas: ['Acne Scarring', 'Wrinkles'],
    businessModel: BusinessModel.DIRECT,
    targetAudience: [TargetAudience.HOSPITALS, TargetAudience.CLINICS],
    description: 'Candela\'s Exceed device is the first dual-indication FDA-cleared microneedling system for facial wrinkles and acne scars.',
    websiteUrl: 'https://candelamedical.com/na/patient/product/exceed/',
    mainProducts: [
      { name: 'Exceed', features: ['High precision motor', 'Dual FDA clearance', 'Ultra-silent'] }
    ],
    clinicalStudies: [
      { studyName: 'Pivotal FDA Study', result: '86% clinical improvement in acne scars', year: 2018 }
    ],
    customerReviews: [
      { user: 'Dr. Emily', role: 'Dermatologist', comment: 'Superior build quality and clinical backing.', rating: 5 }
    ],
    marketShare: 5
  },
  {
    id: 'inmode',
    name: 'InMode (Morpheus8)',
    origin: 'Israel / USA',
    logo: 'https://picsum.photos/200/200?random=8',
    rank: 8,
    revenue: 450,
    equipmentPrice: 45000,
    treatmentCost: 800,
    certifications: ['FDA', 'CE'],
    salesRegions: ['Global'],
    applicationAreas: ['Deep Subdermal Remodeling', 'Face & Body Contouring'],
    businessModel: BusinessModel.DIRECT,
    targetAudience: [TargetAudience.HOSPITALS, TargetAudience.CLINICS],
    description: 'InMode revolutionized the industry by combining microneedling with Radiofrequency (RF) energy for fractional remodeling.',
    websiteUrl: 'https://inmodemd.com/technologies/morpheus8/',
    mainProducts: [
      { name: 'Morpheus8', features: ['Subdermal adipose remodeling', 'Up to 7mm depth', 'RF integration'] }
    ],
    clinicalStudies: [
      { studyName: 'Fat Remodeling Study', result: 'Visible contouring in 2 sessions', year: 2021 }
    ],
    customerReviews: [
      { user: 'The Spa at Beverly Hills', role: 'MedSpa', comment: 'The most requested treatment in 2023.', rating: 5 }
    ],
    marketShare: 20
  },
  {
    id: 'lutronic',
    name: 'Lutronic (Genius)',
    origin: 'South Korea',
    logo: 'https://picsum.photos/200/200?random=9',
    rank: 9,
    revenue: 180,
    equipmentPrice: 38000,
    treatmentCost: 700,
    certifications: ['KFDA', 'FDA', 'CE'],
    salesRegions: ['Asia', 'Global'],
    applicationAreas: ['Scar Treatment', 'Lifting'],
    businessModel: BusinessModel.HYBRID,
    targetAudience: [TargetAudience.HOSPITALS, TargetAudience.CLINICS],
    description: 'Lutronic focuses on intelligent RF microneedling, using sensors to deliver precise energy to specific tissue layers.',
    websiteUrl: 'https://lutronic.com/genius/',
    mainProducts: [
      { name: 'Genius RF', features: ['Intelligent skin sensing', 'Insulated needles'] }
    ],
    clinicalStudies: [
      { studyName: 'Real-time Energy Delivery Study', result: '100% precision in coagulation zones', year: 2020 }
    ],
    customerReviews: [
      { user: 'Dr. Kim', role: 'Plastic Surgeon', comment: 'Unmatched control over energy delivery.', rating: 5 }
    ],
    marketShare: 6
  },
  {
    id: 'cynosure',
    name: 'Cynosure (Potenza)',
    origin: 'USA',
    logo: 'https://picsum.photos/200/200?random=10',
    rank: 10,
    revenue: 250,
    equipmentPrice: 42000,
    treatmentCost: 750,
    certifications: ['FDA', 'CE'],
    salesRegions: ['Global'],
    applicationAreas: ['Skin Tightening', 'Blemish Reduction'],
    businessModel: BusinessModel.DIRECT,
    targetAudience: [TargetAudience.HOSPITALS, TargetAudience.CLINICS],
    description: 'Potenza is the world\'s first 4-mode RF microneedling system, offering both monopolar and bipolar RF.',
    websiteUrl: 'https://www.cynosure.com/product/potenza/',
    mainProducts: [
      { name: 'Potenza', features: ['Tiger Tip technology', 'Dual wave 1 & 2 MHz'] }
    ],
    clinicalStudies: [
      { studyName: 'Tiger Tip Efficacy', result: 'Reduced treatment time by 25%', year: 2022 }
    ],
    customerReviews: [
      { user: 'Aesthetic Partners', role: 'Global Chain', comment: 'Versatile tool for all skin types.', rating: 5 }
    ],
    marketShare: 8
  }
];

export const REFERENCES: Reference[] = [
  { title: 'Grand View Research - Medical Aesthetics Market Size & Trends', url: 'https://www.grandviewresearch.com/industry-analysis/medical-aesthetics-market' },
  { title: 'FDA Medical Device Database (CFR - Code of Federal Regulations Title 21)', url: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfcfr/cfrsearch.cfm' },
  { title: 'Journal of Cosmetic Dermatology - Microneedling: A Review and Update', url: 'https://onlinelibrary.wiley.com/journal/14732165' },
  { title: 'Medical Device Network - Key Players in Aesthetic Medical Devices', url: 'https://www.medicaldevice-network.com/' },
  { title: 'DermNet NZ - Microneedling Therapy Insights', url: 'https://dermnetnz.org/topics/microneedling' }
];
