export const RACE_ICONS = [
  'helmet',
  'steering',
  'timer',
  'fuel',
  'gauge',
  'checkered-flag',
  'marshal-flag',
  'pit-wrench',
  'cone',
  'trophy',
] as const

export type RaceIconName = (typeof RACE_ICONS)[number]
