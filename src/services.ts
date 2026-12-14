export interface Service {
  id: number
  name: string
  description: string
  levels: string
  /** Fee for one month, in Kenyan shillings */
  monthlyFee: number
  image: string
  imageAlt: string
}

// Sample data for an invented business. The fees are made up.
export const services: Service[] = [
  {
    id: 1,
    name: 'Mathematics',
    description: 'Step-by-step practice, from fractions to algebra and geometry.',
    levels: 'Class 4 to Form 4',
    monthlyFee: 2500,
    image: '/images/maths.svg',
    imageAlt: 'The symbol pi next to the formula a squared plus b squared equals c squared',
  },
  {
    id: 2,
    name: 'English',
    description: 'Reading, grammar and composition writing with weekly feedback.',
    levels: 'Class 4 to Form 4',
    monthlyFee: 2000,
    image: '/images/english.svg',
    imageAlt: 'The letters capital A and small a next to lines of text',
  },
  {
    id: 3,
    name: 'Kiswahili',
    description: 'Insha, sarufi na ufahamu, taught by a Kiswahili specialist.',
    levels: 'Class 4 to Form 4',
    monthlyFee: 2000,
    image: '/images/kiswahili.svg',
    imageAlt: 'A speech bubble that says Karibu',
  },
  {
    id: 4,
    name: 'Science',
    description: 'Biology, Chemistry and Physics explained with simple experiments.',
    levels: 'Class 6 to Form 4',
    monthlyFee: 2500,
    image: '/images/science.svg',
    imageAlt: 'A laboratory flask and an atom',
  },
  {
    id: 5,
    name: 'Computer skills',
    description: 'Typing, Word, Excel, safe internet use and a first look at coding.',
    levels: 'All ages',
    monthlyFee: 3000,
    image: '/images/computer.svg',
    imageAlt: 'A laptop showing a line of code',
  },
  {
    id: 6,
    name: 'KCSE revision',
    description: 'Weekend past-paper practice with timed tests and marking.',
    levels: 'Form 3 and Form 4',
    monthlyFee: 3500,
    image: '/images/revision.svg',
    imageAlt: 'An exam paper marked with grade A',
  },
]
