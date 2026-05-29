export interface Sector {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const SECTORS: Sector[] = [
  {
    id: 'healthcare',
    name: 'Healthcare & Medical',
    description: 'Antimicrobial and hygienic fabrics for hospitals, clinics, and medical linen.',
    icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z',
  },
  {
    id: 'hospitality',
    name: 'Hospitality & Hotels',
    description: 'Premium bedding, toweling, and uniform fabrics for luxury hospitality brands.',
    icon: 'M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z',
  },
  {
    id: 'apparel',
    name: 'Apparel & Fashion',
    description: 'High-quality woven fabrics for garment manufacturers and fashion houses globally.',
    icon: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2z',
  },
  {
    id: 'home-textiles',
    name: 'Home Textiles',
    description: 'Durable and beautiful fabrics for curtains, upholstery, and home furnishings.',
    icon: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  },
  {
    id: 'workwear',
    name: 'Workwear & Uniforms',
    description: 'Functional, durable fabrics engineered for industrial and corporate workwear.',
    icon: 'M20 6h-2.18c.07-.44.18-.88.18-1.36C18 2.53 15.86.5 13.5.5c-1.23 0-2.31.6-3 1.5-.69-.9-1.77-1.5-3-1.5C5.14.5 3 2.53 3 4.64c0 .48.1.93.18 1.36H1v2h22V6z',
  },
  {
    id: 'technical',
    name: 'Technical Textiles',
    description: 'Specialty fabrics engineered for automotive, filtration, and industrial applications.',
    icon: 'M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z',
  },
];
