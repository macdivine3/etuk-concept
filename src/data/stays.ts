// Sample data for a design concept. Counts, prices and reviews are illustrative, not Etuk's real figures.

export type Mode = 'law' | 'short'

export type Place = { id: string; name: string; region: string; mode: Mode; photo: string; blurb: string }

export const campuses: Place[] = [
  { id: 'bwari', name: 'Bwari', region: 'Abuja', mode: 'law', photo: '/images/campus-bwari.jpg', blurb: 'Quiet rooms under the hills, minutes from the headquarters campus.' },
  { id: 'lagos', name: 'Lagos', region: 'Victoria Island', mode: 'law', photo: '/images/campus-lagos.jpg', blurb: 'Studios on the Island, so you skip the traffic to class.' },
  { id: 'agbani', name: 'Agbani', region: 'Enugu', mode: 'law', photo: '/images/campus-agbani.jpg', blurb: 'Green, calm and close: self-contains a short walk from campus.' },
  { id: 'kano', name: 'Kano', region: 'Kano', mode: 'law', photo: '/images/campus-kano.jpg', blurb: 'Gated flats with steady water and power near the Kano campus.' },
]

export const cities: Place[] = [
  { id: 'abuja', name: 'Abuja', region: 'Maitama', mode: 'short', photo: '/images/cover-maitama.jpg', blurb: 'Business trips and weekends' },
  { id: 'lekki', name: 'Lagos', region: 'Lekki', mode: 'short', photo: '/images/apt-luxury.jpg', blurb: 'Lagos stays by the night' },
  { id: 'ph', name: 'Port Harcourt', region: 'Old GRA', mode: 'short', photo: '/images/cover-ph-gra.jpg', blurb: 'Quiet GRA stays' },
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
    id: 'sunrise-court', mode: 'law', place: 'bwari', title: 'Sunrise Court', area: 'Kuduru, Bwari', type: 'Self-contain studio',
    price: 850000, unit: 'session', deposit: 150000, walk: 6, power: '24h solar + inverter', water: 'Borehole, overhead tank', security: 'Gated, night guard',
    beds: 1, baths: 1, photos: P('apt-studio', 'apt-study', 'apt-bathroom', 'apt-kitchen'), rating: 4.8, reviews: 63, verified: 'Visited 3 Nov', left: 2,
    perks: ['Study desk and lamp', 'Wi-Fi ready', 'Wardrobe', 'Ceiling fan'],
  },
  {
    id: 'quiet-hill', mode: 'law', place: 'bwari', title: 'Quiet Hill', area: 'Ushafa road, Bwari', type: 'Room and parlour',
    price: 1150000, unit: 'session', deposit: 200000, walk: 9, power: '24h solar', water: 'Borehole, overhead tank', security: 'CCTV, night guard',
    beds: 1, baths: 1, photos: P('apt-bedroom', 'apt-living', 'apt-kitchen', 'apt-bathroom'), rating: 4.9, reviews: 37, verified: 'Visited 5 Nov', left: 1,
    perks: ['Private kitchen', 'Parlour for study groups', 'Water heater', 'Air conditioning'],
  },
  {
    id: 'adeola-studio', mode: 'law', place: 'lagos', title: 'Adeola Studio', area: 'Victoria Island', type: 'Studio',
    price: 2400000, unit: 'session', deposit: 400000, walk: 8, power: '24h estate power', water: 'Treated, 24h', security: 'Estate, access card',
    beds: 1, baths: 1, photos: P('cover-lagos-vi', 'apt-bathroom', 'apt-kitchen', 'apt-study'), rating: 4.7, reviews: 29, verified: 'Visited 1 Nov', left: 3,
    perks: ['Air conditioning', 'Wi-Fi included', 'Cleaner twice a week'],
  },
  {
    id: 'palm-lodge', mode: 'law', place: 'lagos', title: 'Palm Lodge', area: 'Victoria Island', type: '2-bed (share with 1)',
    price: 1600000, unit: 'session', deposit: 250000, walk: 12, power: '24h estate power', water: 'Treated, 24h', security: 'Estate, guards',
    beds: 2, baths: 2, photos: P('apt-living', 'apt-bedroom', 'apt-kitchen', 'apt-bathroom'), rating: 4.6, reviews: 41, verified: 'Visited 28 Oct', left: 2,
    perks: ['Own bedroom', 'Shared kitchen', 'Sitting room', 'Air conditioning'],
  },
  {
    id: 'green-lodge', mode: 'law', place: 'agbani', title: 'Green Lodge', area: 'Agbani', type: 'Self-contain',
    price: 480000, unit: 'session', deposit: 80000, walk: 5, power: 'Grid + solar backup', water: 'Borehole', security: 'Gated',
    beds: 1, baths: 1, photos: P('cover-agbani', 'apt-bathroom', 'apt-study', 'apt-kitchen'), rating: 4.5, reviews: 52, verified: 'Visited 30 Oct', left: 4,
    perks: ['Study desk', 'Standing fan', 'Prepaid meter'],
  },
  {
    id: 'blue-house', mode: 'law', place: 'agbani', title: 'Blue House', area: 'Agbani', type: 'Self-contain',
    price: 540000, unit: 'session', deposit: 90000, walk: 8, power: 'Solar + inverter', water: 'Borehole', security: 'Gated, guard',
    beds: 1, baths: 1, photos: P('cover-yenagoa', 'apt-bathroom', 'apt-kitchen', 'apt-study'), rating: 4.6, reviews: 24, verified: 'Visited 2 Nov', left: 3,
    perks: ['Wardrobe', 'Study desk', 'Tiled floor'],
  },
  {
    id: 'bompai-court', mode: 'law', place: 'kano', title: 'Bompai Court', area: 'Bompai, Kano', type: '1-bed flat',
    price: 560000, unit: 'session', deposit: 90000, drive: 7, power: 'Grid + generator', water: 'Borehole', security: 'Gated, guard',
    beds: 1, baths: 1, photos: P('cover-kano', 'apt-bedroom', 'apt-kitchen', 'apt-bathroom'), rating: 4.6, reviews: 18, verified: 'Visited 25 Oct', left: 5,
    perks: ['Private kitchen', 'Parking', 'Water heater'],
  },
  {
    id: 'sahel-house', mode: 'law', place: 'kano', title: 'Sahel House', area: 'Nassarawa, Kano', type: 'Self-contain',
    price: 420000, unit: 'session', deposit: 70000, drive: 9, power: 'Solar', water: 'Borehole', security: 'Gated',
    beds: 1, baths: 1, photos: P('cover-yola', 'apt-bathroom', 'apt-study', 'apt-kitchen'), rating: 4.5, reviews: 11, verified: 'Visited 18 Oct', left: 4,
    perks: ['Mosquito net', 'Ceiling fan', 'Study desk'],
  },
  {
    id: 'the-velvet', mode: 'short', place: 'lekki', title: 'The Velvet', area: 'Lekki Phase 1, Lagos', type: '2-bed luxury',
    price: 145000, unit: 'night', deposit: 0, drive: 4, power: '24h estate power', water: 'Treated, 24h', security: 'Estate, 24h guards',
    beds: 2, baths: 2, photos: P('apt-luxury', 'apt-bedroom', 'apt-kitchen', 'apt-bathroom'), rating: 4.9, reviews: 88, verified: 'Visited 4 Nov', left: 2,
    perks: ['Netflix', 'Fast Wi-Fi', 'Housekeeping', 'Self check-in'],
  },
  {
    id: 'maitama-garden', mode: 'short', place: 'abuja', title: 'Maitama Garden', area: 'Maitama, Abuja', type: '1-bed',
    price: 85000, unit: 'night', deposit: 0, drive: 6, power: '24h, inverter', water: 'Treated, 24h', security: 'Gated, CCTV',
    beds: 1, baths: 1, photos: P('cover-maitama', 'apt-bedroom', 'apt-kitchen', 'apt-bathroom'), rating: 4.8, reviews: 54, verified: 'Visited 2 Nov', left: 3,
    perks: ['Workspace', 'Fast Wi-Fi', 'Smart TV', 'Free parking'],
  },
  {
    id: 'gra-residence', mode: 'short', place: 'ph', title: 'GRA Residence', area: 'Old GRA, Port Harcourt', type: '2-bed',
    price: 70000, unit: 'night', deposit: 0, drive: 5, power: '24h, generator', water: 'Treated', security: 'Gated, guard',
    beds: 2, baths: 2, photos: P('cover-ph-gra', 'apt-bedroom', 'apt-kitchen', 'apt-bathroom'), rating: 4.6, reviews: 19, verified: 'Visited 29 Oct', left: 2,
    perks: ['Fast Wi-Fi', 'Smart TV', 'Free parking'],
  },
]

export const stayById = (id: string) => stays.find((s) => s.id === id)
export const staysFor = (place: string) => stays.filter((s) => s.place === place)
export const fromPrice = (place: string) => Math.min(...staysFor(place).map((s) => s.price))

export const naira = (n: number) => '₦' + n.toLocaleString('en-NG')
export const nairaShort = (n: number) => (n >= 1_000_000 ? `₦${+(n / 1_000_000).toFixed(2)}m` : `₦${Math.round(n / 1000)}k`)
export const per = (s: Stay) => (s.unit === 'session' ? '/ session' : '/ night')
export const distance = (s: Stay) => (s.walk ? `${s.walk} min walk` : `${s.drive} min drive`)

export const reviews = [
  { name: 'Chiamaka O.', role: 'Bar Part II, Bwari', photo: '/images/review-1.jpg', text: 'I booked from Owerri without seeing it first. The room was exactly what the photos showed, and light at night was never a problem during exams.' },
  { name: 'Tobi A.', role: 'Bar Part II, Lagos', photo: '/images/review-2.jpg', text: 'Eight minutes to class. My deposit receipt came instantly, and the caretaker was waiting with my keys.' },
  { name: 'Mrs. Nkechi E.', role: 'Parent, Enugu', photo: '/images/review-3.jpg', text: 'I needed to know where my daughter would sleep. Etuk walked me through the compound on video before I paid a kobo.' },
]

export const WHATSAPP = 'https://wa.me/?text=' + encodeURIComponent('Hello Etuk, I need an apartment near campus.')
