export interface ProcessStep {
  number: string;
  name: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    name: 'Yarn Sourcing',
    description: 'Carefully selected cotton, polyester, and blended yarns from certified suppliers across India.',
  },
  {
    number: '02',
    name: 'Warping & Sizing',
    description: 'Precision warping and chemical sizing to prepare yarn for high-speed weaving.',
  },
  {
    number: '03',
    name: 'Weaving',
    description: 'State-of-the-art rapier and air-jet looms producing greige fabric at scale.',
  },
  {
    number: '04',
    name: 'Grey Inspection',
    description: 'Four-point quality inspection of every greige roll before it enters processing.',
  },
  {
    number: '05',
    name: 'Processing & Finishing',
    description: 'Dyeing, printing, mercerizing, and functional finishing in our integrated wet-processing plant.',
  },
  {
    number: '06',
    name: 'Final Inspection & Dispatch',
    description: 'Final quality audit and packing to client specifications before global dispatch.',
  },
];
