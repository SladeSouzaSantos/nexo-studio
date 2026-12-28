export const offeredServices = {
  institutional: 'Sites institucionais',
  landing: 'Landing pages',
  systems: 'Sistemas web',
  design: 'UI/UX Design',
} as const;

export type OfferedService = (typeof offeredServices)[keyof typeof offeredServices];
