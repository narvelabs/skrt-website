export interface SustainCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SustainStat {
  value: string;
  label: string;
}

export const SUSTAIN_CARDS: SustainCard[] = [
  {
    id: 'solar',
    title: 'Solar Energy',
    description: 'Over 40% of our energy needs are met through on-site solar installations.',
    icon: 'M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1z',
  },
  {
    id: 'water',
    title: 'Water Recycling',
    description: 'Closed-loop effluent treatment plant recycles over 80% of process water.',
    icon: 'M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2C20 10.48 17.33 6.55 12 2z',
  },
  {
    id: 'certifications',
    title: 'Global Certifications',
    description: 'GOTS, OEKO-TEX Standard 100, and ISO 9001:2015 certified across our operations.',
    icon: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z',
  },
  {
    id: 'zero-waste',
    title: 'Zero Waste to Landfill',
    description: 'Fabric offcuts and yarn waste are channeled to recycling partners and upcycling programs.',
    icon: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM8 9h8v10H8V9zm7.5-5l-1-1h-5l-1 1H5v2h14V4z',
  },
];

export const SUSTAIN_STATS: SustainStat[] = [
  { value: '40%', label: 'Renewable Energy' },
  { value: '80%', label: 'Water Recycled' },
];
