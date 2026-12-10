export const SITE = {
  brand: 'INVENTO Coats', maker: 'GOPI INDUSTRIES', tagline: 'Inventing Tomorrow, Today!',
  whatsapp: '917723868522', whatsappDisplay: '+91 7723868522', email: 'invento.coats@gmail.com',
  address: 'A-75, MIDC Area, Amravati, Maharashtra – 444607, India.',
}
export const categories = [
  { id: 'paints', name: 'Paints' }, { id: 'primers', name: 'Primers' },
  { id: 'thinners', name: 'Thinners and Solvents' }, { id: 'wood', name: 'Wood Coatings' },
  { id: 'protection', name: 'Waterproofing and Surface Protection' }, { id: 'adhesives', name: 'Adhesives and Specialty Solutions' },
]
export const catName = (id: string) => categories.find(c => c.id === id)?.name ?? id
