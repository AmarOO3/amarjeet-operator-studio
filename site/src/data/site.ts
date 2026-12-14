export const contact = {
  name: 'Amarjeet Ramesh Abdar',
  shortName: 'Amarjeet Abdar',
  email: 'amarjeetabdar@gmail.com',
  phone: '+91 86053 92691',
  phoneHref: 'tel:+918605392691',
  linkedin: 'https://www.linkedin.com/in/amarjeet-abdar',
  location: 'Pune, India',
  webonacci: 'https://www.webonacci.in/',
}

/** Divider: a live product, so both links are public and verified. */
export const divider = {
  live: 'https://divider-money-split.vercel.app',
  code: 'https://github.com/AmarOO3/DIVIDER---MoneySplit',
}

export const nav = [
  { to: '/work/indo-metaforge', label: 'Indo Metaforge' },
  { to: '/work/webonacci', label: 'Webonacci' },
  { to: '/work/founders-find', label: "Founder's Find" },
]

/**
 * Prototype walkthrough recording. Leave as null until the real file exists.
 * Put the file in public/evidence/ and set e.g. { src: '/evidence/manufacturing-walkthrough.mp4', poster: '/evidence/manufacturing-walkthrough.jpg' }.
 * While null, no video, thumbnail or play control is rendered anywhere.
 */
export const walkthrough: { src: string; poster?: string; caption?: string } | null = null
