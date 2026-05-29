export interface HeroStat {
  value: string;
  label: string;
  icon: string;
}

export const HERO_STATS: HeroStat[] = [
  {
    value: '30+ Years',
    label: 'In textile manufacturing',
    icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />',
  },
  {
    value: '15 Lakh Mtr',
    label: 'Greige to finished',
    icon: '<rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />',
  },
  {
    value: '100% ZLD',
    label: 'Zero liquid discharge',
    icon: '<path d="M12 2C8 8 4 10 4 15a8 8 0 0016 0c0-5-4-7-8-13z" />',
  },
];
