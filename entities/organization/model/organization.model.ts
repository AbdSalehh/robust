/** HRK organization. Headcount per function comes from the deck's Penta Sinergi Grup slide. */

export interface OrgLeader {
  role: string
  name: string
  photo: string
}

export interface OrgUnit {
  name: string
  headcount: number
  responsibility: string
  /** When a client works with this team, used on the About page. */
  stage: string
}

const leaderPhoto = (slug: string) => `/images/hrk/leadership/${slug}.webp`

export const leadership: OrgLeader[] = [
  { role: 'Director', name: 'David Simanungkalit', photo: leaderPhoto('david') },
  { role: 'President Director', name: 'Sutan Simandjuntak', photo: leaderPhoto('sutan') },
  { role: 'President Commissioner', name: 'Awan Karnadjaya', photo: leaderPhoto('awan') },
]

export const orgUnits: OrgUnit[] = [
  {
    name: 'Consultants',
    stage: 'During the rollout',
    headcount: 37,
    responsibility:
      'Business process analysis, implementation, and strategic consulting on client sites.',
  },
  {
    name: 'Research & Development',
    stage: 'Behind the product',
    headcount: 31,
    responsibility: 'Building RobustApp, Robust-AI, the mobile apps, and integrations.',
  },
  {
    name: 'Support',
    stage: 'After go-live',
    headcount: 19,
    responsibility: 'Post-implementation service, issue resolution, and regulatory updates.',
  },
  {
    name: 'Business Development & Marketing',
    stage: 'Before the project',
    headcount: 18,
    responsibility: 'Partnerships, presales, and conversations with prospective clients.',
  },
]

export const totalHeadcount = orgUnits.reduce((total, unit) => total + unit.headcount, 0)
