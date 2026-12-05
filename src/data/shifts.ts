/*
 * Local mock data – the only data source of the prototype (no backend).
 * Shifts A, B and C, their times, capacities, coordinators and texts come
 * from the Figma frames. D–H are extra shifts so the filters have something
 * to filter.
 */

export type Difficulty = 'light' | 'medium' | 'heavy'
export type Area = 'Košice' | 'Košice-okolie'

export interface Shift {
  id: string
  title: string
  area: Area
  /** Short place name shown on cards, e.g. "Sklad" */
  place: string
  /** Full address shown in the detail */
  address: string
  /** 0 = dnes, 1 = zajtra */
  day: 0 | 1
  /** "HH:MM" */
  start: string
  end: string
  capacity: number
  /** Volunteers already signed up (without the current user) */
  registered: number
  /** People already waiting in the queue */
  waitlist: number
  coordinator: { name: string; phone: string }
  description: string
  requirements: string[]
  difficulty: Difficulty
  /** What the volunteer should bring */
  bring: string[]
  /** Instructions shown on the confirmation screen */
  instructions: string[]
}

export const SHIFTS: Shift[] = [
  {
    id: 'a',
    title: 'Balenie pomoci A',
    area: 'Košice',
    place: 'Sklad',
    address: 'Sklad Moldavská 1, Košice',
    day: 0,
    start: '14:00',
    end: '16:00',
    capacity: 6,
    registered: 5,
    waitlist: 0,
    coordinator: { name: 'Jana K.', phone: '0905 123 456' },
    description: 'Balenie potravín a hygienických potrieb do balíčkov pre rodiny zasiahnuté povodňou.',
    requirements: ['Bez kvalifikácie'],
    difficulty: 'light',
    bring: ['Vlastné rukavice'],
    instructions: ['Príď 10 minút skôr', 'Hlás sa u koordinátora (Jana K.)', 'Vezmi si vlastné rukavice'],
  },
  {
    id: 'b',
    title: 'Triedenie pomoci B',
    area: 'Košice',
    place: 'Sklad',
    address: 'Sklad Moldavská 1, Košice',
    day: 0,
    start: '14:00',
    end: '16:00',
    capacity: 8,
    registered: 6,
    waitlist: 0,
    coordinator: { name: 'Peter M.', phone: '0911 654 321' },
    description: 'Triedenie darovaného oblečenia a potravín podľa druhu a veľkosti.',
    requirements: ['Bez kvalifikácie'],
    difficulty: 'medium',
    bring: ['Pohodlné oblečenie a obuv'],
    instructions: ['Príď 10 minút skôr', 'Hlás sa u koordinátora (Peter M.)'],
  },
  {
    id: 'c',
    title: 'Rozvoz vody C',
    area: 'Košice',
    place: 'Sklad',
    address: 'Sklad Moldavská 1, Košice',
    day: 0,
    start: '14:00',
    end: '16:00',
    capacity: 4,
    registered: 4,
    waitlist: 0,
    coordinator: { name: 'Marek T.', phone: '0915 222 333' },
    description: 'Rozvoz balenej pitnej vody do domácností v zatopených uliciach.',
    requirements: ['Vodičský preukaz skupiny B'],
    difficulty: 'heavy',
    bring: ['Pracovné rukavice', 'Pevnú obuv'],
    instructions: ['Príď 10 minút skôr', 'Hlás sa u koordinátora (Marek T.)', 'Vezmi si pracovné rukavice'],
  },
  {
    id: 'd',
    title: 'Čistenie pivníc D',
    area: 'Košice',
    place: 'Ťahanovce',
    address: 'Komunitné centrum Ťahanovce, Košice',
    day: 0,
    start: '08:00',
    end: '12:00',
    capacity: 10,
    registered: 3,
    waitlist: 0,
    coordinator: { name: 'Lucia H.', phone: '0948 777 210' },
    description: 'Vynášanie zničeného nábytku a čistenie zatopených pivníc v rodinných domoch.',
    requirements: ['Vek nad 18 rokov'],
    difficulty: 'heavy',
    bring: ['Gumáky', 'Pracovné rukavice', 'Náhradné oblečenie'],
    instructions: ['Príď 10 minút skôr', 'Hlás sa u koordinátorky (Lucia H.)', 'Vezmi si gumáky a pracovné rukavice'],
  },
  {
    id: 'e',
    title: 'Upratovanie ulíc E',
    area: 'Košice',
    place: 'Nad Jazerom',
    address: 'Parkovisko OC Jazero, Košice',
    day: 0,
    start: '08:00',
    end: '12:00',
    capacity: 8,
    registered: 8,
    waitlist: 2,
    coordinator: { name: 'Tomáš B.', phone: '0902 111 909' },
    description: 'Odstraňovanie bahna a naplavenín z chodníkov a verejných priestranstiev.',
    requirements: ['Bez kvalifikácie'],
    difficulty: 'heavy',
    bring: ['Gumáky', 'Pracovné rukavice'],
    instructions: ['Príď 10 minút skôr', 'Hlás sa u koordinátora (Tomáš B.)'],
  },
  {
    id: 'f',
    title: 'Varenie teplej stravy F',
    area: 'Košice',
    place: 'Jedáleň',
    address: 'Školská jedáleň, Postupimská 37, Košice',
    day: 0,
    start: '16:00',
    end: '20:00',
    capacity: 6,
    registered: 2,
    waitlist: 0,
    coordinator: { name: 'Martin S.', phone: '0907 456 789' },
    description: 'Príprava a výdaj teplej večere pre evakuované rodiny.',
    requirements: ['Zdravotný preukaz'],
    difficulty: 'medium',
    bring: ['Zásteru', 'Pohodlnú obuv'],
    instructions: ['Príď 10 minút skôr', 'Hlás sa u koordinátora (Martin S.)', 'Dodržiavaj hygienické pravidlá v kuchyni'],
  },
  {
    id: 'g',
    title: 'Výdaj pomoci G',
    area: 'Košice-okolie',
    place: 'Obecný úrad',
    address: 'Obecný úrad, Bukovec',
    day: 0,
    start: '14:00',
    end: '16:00',
    capacity: 3,
    registered: 2,
    waitlist: 0,
    coordinator: { name: 'Eva P.', phone: '0905 987 654' },
    description: 'Výdaj balíčkov s potravinami a hygienou obyvateľom obce.',
    requirements: ['Bez kvalifikácie'],
    difficulty: 'light',
    bring: ['Teplé oblečenie'],
    instructions: ['Príď 10 minút skôr', 'Hlás sa u koordinátorky (Eva P.)'],
  },
  {
    id: 'h',
    title: 'Plnenie vriec s pieskom H',
    area: 'Košice-okolie',
    place: 'Ihrisko',
    address: 'Futbalové ihrisko, Družstevná pri Hornáde',
    day: 1,
    start: '08:00',
    end: '12:00',
    capacity: 20,
    registered: 12,
    waitlist: 0,
    coordinator: { name: 'Ondrej V.', phone: '0911 333 444' },
    description: 'Plnenie a ukladanie protipovodňových vriec s pieskom pozdĺž hrádze.',
    requirements: ['Vek nad 18 rokov', 'Dobrá fyzická kondícia'],
    difficulty: 'heavy',
    bring: ['Pracovné rukavice', 'Pevnú obuv', 'Pršiplášť'],
    instructions: ['Príď 10 minút skôr', 'Hlás sa u koordinátora (Ondrej V.)', 'Vezmi si pracovné rukavice'],
  },
]

/* ---------- Filter options ---------- */

export interface Option {
  value: string
  label: string
}

export const LOCATION_OPTIONS: Option[] = [
  { value: 'all', label: 'Všetky lokality' },
  { value: 'Košice', label: 'Košice' },
  { value: 'Košice-okolie', label: 'Košice-okolie' },
]

export interface TimeSlot extends Option {
  /** Text used in the result summary, e.g. "dnes 14:00 – 16:00" */
  summary: string
  day?: 0 | 1
  from?: string
  to?: string
}

export const TIME_OPTIONS: TimeSlot[] = [
  { value: 'all', label: 'Kedykoľvek', summary: 'kedykoľvek' },
  { value: 'today-8-12', label: 'Dnes 8 – 12 h', summary: 'dnes 8:00 – 12:00', day: 0, from: '08:00', to: '12:00' },
  { value: 'today-14-16', label: 'Dnes 14 – 16 h', summary: 'dnes 14:00 – 16:00', day: 0, from: '14:00', to: '16:00' },
  { value: 'today-16-20', label: 'Dnes 16 – 20 h', summary: 'dnes 16:00 – 20:00', day: 0, from: '16:00', to: '20:00' },
  { value: 'tomorrow-8-12', label: 'Zajtra 8 – 12 h', summary: 'zajtra 8:00 – 12:00', day: 1, from: '08:00', to: '12:00' },
]

export const DIFFICULTY_OPTIONS: Option[] = [
  { value: 'all', label: 'Akákoľvek' },
  { value: 'light', label: 'Ľahká práca' },
  { value: 'medium', label: 'Stredná práca' },
  { value: 'heavy', label: 'Ťažká práca' },
]

/** Human readable difficulty: label + what it means physically */
export const DIFFICULTY_INFO: Record<Difficulty, { label: string; description: string }> = {
  light: { label: 'Ľahká práca', description: 'V stoji alebo v sede, bez dvíhania ťažkých vecí.' },
  medium: { label: 'Stredná práca', description: 'Dlhšie státie a prenášanie krabíc do 10 kg.' },
  heavy: { label: 'Ťažká práca', description: 'Fyzicky náročná práca, prenášanie bremien nad 10 kg.' },
}

/** Filters preselected in the Figma frames: Košice, dnes 14 – 16 h */
export const DEFAULT_FILTERS = { location: 'Košice', time: 'today-14-16', difficulty: 'all' }
export type Filters = typeof DEFAULT_FILTERS
