export const SITE = {
  brand: 'INVENTO Coats',
  maker: 'GOPI INDUSTRIES',
  tagline: 'Inventing Tomorrow, Today!',
  whatsapp: '918958588787',
  whatsappDisplay: '+91 8958588787',
  email: 'invento.coats@gmail.com',
  address: 'A-75, MIDC Area, Amravati, Maharashtra – 444607, India.',
}

export const categories = [
  { id: 'thinners', name: 'Thinners & Solvents' },
  { id: 'paints', name: 'Paints & Emulsions' },
  { id: 'primers', name: 'Primers' },
  { id: 'putty', name: 'Putty & Fillers' },
  { id: 'wood', name: 'Wood Coatings' },
  { id: 'protection', name: 'Waterproofing & Roof Coatings' },
  { id: 'adhesives', name: 'Removers & Specialty' },
]

export const catName = (id: string) => categories.find(c => c.id === id)?.name ?? id
