// Sample data for a design concept. Counts, prices and reviews are illustrative, not Etuk's real figures.

export type Mode = 'law' | 'short'

export type Place = { id: string; name: string; city: string; count: number; mode: Mode; blurb: string }

export const campuses: Place[] = [
  { id: 'bwari', name: 'Bwari', city: 'Abuja', count: 214, mode: 'law', blurb: 'Headquarters campus' },
  { id: 'lagos', name: 'Lagos', city: 'Victoria Island', count: 168, mode: 'law', blurb: 'Victoria Island campus' },
  { id: 'agbani', name: 'Agbani', city: 'Enugu', count: 121, mode: 'law', blurb: 'Augustine Nnamani campus' },
  { id: 'kano', name: 'Kano', city: 'Kano', count: 96, mode: 'law', blurb: 'Aminu Kano campus' },
  { id: 'portharcourt', name: 'Port Harcourt', city: 'Rivers', count: 133, mode: 'law', blurb: 'Port Harcourt campus' },
  { id: 'yenagoa', name: 'Yenagoa', city: 'Bayelsa', count: 74, mode: 'law', blurb: 'Yenagoa campus' },
  { id: 'yola', name: 'Yola', city: 'Adamawa', count: 58, mode: 'law', blurb: 'Yola campus' },
]

export const cities: Place[] = [
  { id: 'abuja', name: 'Abuja', city: 'Wuse · Maitama · Gwarinpa', count: 186, mode: 'short', blurb: 'Business trips, weekends' },
  { id: 'lekki', name: 'Lagos', city: 'Lekki · VI · Ikeja', count: 242, mode: 'short', blurb: 'Lagos stays by the night' },
  { id: 'ph', name: 'Port Harcourt', city: 'GRA · Trans-Amadi', count: 64, mode: 'short', blurb: 'Quiet GRA stays' },
]

export const places = [...campuses, ...cities]
export const placeById = (id: string) => places.find((p) => p.id === id)

export type Stay = {
  id: string
  mode: Mode
  place: string
  title: string
  area: string
  type: string
  price: number
  unit: 'session' | 'night'
  deposit: number
  walk?: number
  drive?: number
  power: string
  water: string
  security: string
  beds: number
  baths: number
  photos: string[]
  rating: number
  reviews: number
  verified: string
  left: number
  perks: string[]
}

const P = (...n: string[]) => n.map((x) => `/images/${x}.jpg`)

export const stays: Stay[] = [
  {
    id: 'bwari-sunrise-studio', mode: 'law', place: 'bwari', title: 'Sunrise Court studio', area: 'Kuduru, Bwari', type: 'Self-contain',
    price: 850000, unit: 'session', deposit: 150000, walk: 6, power: '24h solar + inverter', water: 'Borehole, overhead tank', security: 'Gated, night guard',
    beds: 1, baths: 1, photos: P('apt-studio', 'apt-study', 'apt-bathroom', 'building-day'), rating: 4.8, reviews: 63, verified: 'Visited 3 Nov', left: 4,
    perks: ['Study desk and lamp', 'Wi-Fi ready', 'Wardrobe', 'Tiled floor', 'Ceiling fan'],
  },
  {
    id: 'bwari-palm-2bed', mode: 'law', place: 'bwari', title: 'Palm Lodge, shared 2-bed', area: 'Bwari town', type: '2-bed (share with 1)',
    price: 620000, unit: 'session', deposit: 100000, walk: 11, power: 'Grid + generator 6pm–2am', water: 'Borehole', security: 'Gated compound',
    beds: 2, baths: 2, photos: P('apt-living', 'apt-bedroom', 'apt-kitchen', 'building-day'), rating: 4.6, reviews: 41, verified: 'Visited 28 Oct', left: 2,
    perks: ['Own bedroom', 'Shared kitchen', 'Sitting room', 'Prepaid meter'],
  },
  {
    id: 'bwari-quiet-room', mode: 'law', place: 'bwari', title: 'Quiet Hill room and parlour', area: 'Ushafa road, Bwari', type: 'Room and parlour',
    price: 1150000, unit: 'session', deposit: 200000, walk: 9, power: '24h solar', water: 'Borehole, overhead tank', security: 'CCTV, night guard',
    beds: 1, baths: 1, photos: P('apt-bedroom', 'apt-living', 'apt-kitchen', 'apt-study'), rating: 4.9, reviews: 37, verified: 'Visited 5 Nov', left: 1,
    perks: ['Private kitchen', 'Parlour for study groups', 'Water heater', 'Parking'],
  },
  {
    id: 'lagos-vi-studio', mode: 'law', place: 'lagos', title: 'Adeola Odeku studio', area: 'Victoria Island', type: 'Studio',
    price: 2400000, unit: 'session', deposit: 400000, walk: 8, power: '24h estate power', water: 'Treated, 24h', security: 'Estate, access card',
    beds: 1, baths: 1, photos: P('cover-lagos-vi', 'apt-bathroom', 'apt-kitchen', 'apt-study'), rating: 4.7, reviews: 29, verified: 'Visited 1 Nov', left: 3,
    perks: ['Air conditioning', 'Wi-Fi included', 'Cleaner twice a week'],
  },
  {
    id: 'agbani-green-lodge', mode: 'law', place: 'agbani', title: 'Green Lodge self-contain', area: 'Agbani', type: 'Self-contain',
    price: 480000, unit: 'session', deposit: 80000, walk: 5, power: 'Grid + solar backup', water: 'Borehole', security: 'Gated',
    beds: 1, baths: 1, photos: P('cover-agbani', 'apt-bedroom', 'apt-bathroom', 'building-day'), rating: 4.5, reviews: 52, verified: 'Visited 30 Oct', left: 6,
    perks: ['Study desk', 'Wardrobe', 'Prepaid meter'],
  },
  {
    id: 'kano-court', mode: 'law', place: 'kano', title: 'Bompai Court 1-bed', area: 'Bompai, Kano', type: '1-bed flat',
    price: 560000, unit: 'session', deposit: 90000, drive: 7, power: 'Grid + generator', water: 'Borehole', security: 'Gated, guard',
    beds: 1, baths: 1, photos: P('cover-kano', 'apt-bedroom', 'apt-kitchen', 'apt-bathroom'), rating: 4.6, reviews: 18, verified: 'Visited 25 Oct', left: 5,
    perks: ['Private kitchen', 'Parking', 'Water heater'],
  },
  {
    id: 'ph-campus-studio', mode: 'law', place: 'portharcourt', title: 'Rumuibekwe studio', area: 'Port Harcourt', type: 'Studio',
    price: 720000, unit: 'session', deposit: 120000, walk: 10, power: 'Solar + inverter', water: 'Borehole', security: 'Gated',
    beds: 1, baths: 1, photos: P('cover-ph-campus', 'apt-study', 'apt-bathroom', 'apt-kitchen'), rating: 4.7, reviews: 22, verified: 'Visited 2 Nov', left: 3,
    perks: ['Study desk', 'Wi-Fi ready', 'Kitchenette'],
  },
  {
    id: 'yenagoa-river', mode: 'law', place: 'yenagoa', title: 'Riverside room', area: 'Yenagoa', type: 'Self-contain',
    price: 420000, unit: 'session', deposit: 70000, walk: 12, power: 'Grid + generator', water: 'Borehole', security: 'Gated',
    beds: 1, baths: 1, photos: P('cover-yenagoa', 'apt-bathroom', 'apt-study', 'building-day'), rating: 4.4, reviews: 14, verified: 'Visited 20 Oct', left: 4,
    perks: ['Wardrobe', 'Study desk'],
  },
  {
    id: 'yola-sahel', mode: 'law', place: 'yola', title: 'Sahel House self-contain', area: 'Jimeta, Yola', type: 'Self-contain',
    price: 380000, unit: 'session', deposit: 60000, drive: 8, power: 'Solar', water: 'Borehole', security: 'Gated',
    beds: 1, baths: 1, photos: P('cover-yola', 'apt-bedroom', 'apt-bathroom', 'apt-kitchen'), rating: 4.5, reviews: 11, verified: 'Visited 18 Oct', left: 5,
    perks: ['Ceiling fan', 'Study desk'],
  },
  {
    id: 'lekki-velvet', mode: 'short', place: 'lekki', title: 'The Velvet, Lekki Phase 1', area: 'Lekki Phase 1, Lagos', type: '2-bed luxury',
    price: 145000, unit: 'night', deposit: 0, drive: 4, power: '24h estate power', water: 'Treated, 24h', security: 'Estate, 24h guards',
    beds: 2, baths: 2, photos: P('apt-luxury', 'apt-bedroom', 'apt-kitchen', 'apt-bathroom'), rating: 4.9, reviews: 88, verified: 'Visited 4 Nov', left: 2,
    perks: ['Netflix', 'Fast Wi-Fi', 'PS5', 'Housekeeping', 'Self check-in'],
  },
  {
    id: 'abuja-maitama', mode: 'short', place: 'abuja', title: 'Maitama Garden flat', area: 'Maitama, Abuja', type: '1-bed',
    price: 85000, unit: 'night', deposit: 0, drive: 6, power: '24h, inverter', water: 'Treated, 24h', security: 'Gated, CCTV',
    beds: 1, baths: 1, photos: P('cover-maitama', 'apt-bedroom', 'apt-kitchen', 'apt-bathroom'), rating: 4.8, reviews: 54, verified: 'Visited 2 Nov', left: 3,
    perks: ['Workspace', 'Fast Wi-Fi', 'Smart TV', 'Free parking'],
  },
  {
    id: 'abuja-wuse-loft', mode: 'short', place: 'abuja', title: 'Wuse 2 loft', area: 'Wuse 2, Abuja', type: 'Studio loft',
    price: 62000, unit: 'night', deposit: 0, drive: 3, power: '24h solar', water: 'Treated', security: 'Access card',
    beds: 1, baths: 1, photos: P('cover-wuse-loft', 'apt-luxury', 'apt-bathroom', 'apt-kitchen'), rating: 4.7, reviews: 36, verified: 'Visited 6 Nov', left: 4,
    perks: ['Fast Wi-Fi', 'Smart TV', 'Kitchenette'],
  },
  {
    id: 'ph-gra', mode: 'short', place: 'ph', title: 'GRA Phase 2 apartment', area: 'Old GRA, Port Harcourt', type: '2-bed',
    price: 70000, unit: 'night', deposit: 0, drive: 5, power: '24h, generator', water: 'Treated', security: 'Gated, guard',
    beds: 2, baths: 2, photos: P('cover-ph-gra', 'apt-bedroom', 'apt-kitchen', 'apt-bathroom'), rating: 4.6, reviews: 19, verified: 'Visited 29 Oct', left: 2,
    perks: ['Fast Wi-Fi', 'Smart TV', 'Free parking'],
  },
]

export const stayById = (id: string) => stays.find((s) => s.id === id)
export const staysFor = (place: string) => stays.filter((s) => s.place === place)

export const naira = (n: number) => '₦' + n.toLocaleString('en-NG')
export const nairaShort = (n: number) => (n >= 1_000_000 ? `₦${(n / 1_000_000).toFixed(n % 1_000_000 ? 2 : 0).replace(/0$/, '')}m` : `₦${Math.round(n / 1000)}k`)
export const per = (s: Stay) => (s.unit === 'session' ? '/ session' : '/ night')
export const distance = (s: Stay) => (s.walk ? `${s.walk} min walk` : `${s.drive} min drive`)

export const reviews = [
  { name: 'Chiamaka O.', role: 'Bar Part II, Bwari', photo: '/images/review-1.jpg', text: 'I booked from Owerri without seeing it first. The photos were exactly the room I got. Light at night was never a problem during exams.' },
  { name: 'Tobi A.', role: 'Bar Part II, Lagos', photo: '/images/review-2.jpg', text: 'Six minutes to class. My deposit receipt came instantly, and the caretaker was waiting with my keys.' },
  { name: 'Mrs. Nkechi E.', role: 'Parent, Enugu', photo: '/images/review-3.jpg', text: 'As a mother, I needed to know where my daughter would sleep. Etuk sent a video of the compound before I paid a kobo.' },
]

export const WHATSAPP = 'https://wa.me/?text=' + encodeURIComponent('Hello Etuk, I need an apartment near campus.')
