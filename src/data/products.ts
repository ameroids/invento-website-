// CENTRAL PRODUCT FILE. Add or edit products here. Optional fields can be left out.
// verified:true = named INVENTO product; false = product line pending client confirmation.
export interface Product {
  id: string; name: string; slug: string; category: string; type?: string; productCode?: string
  description: string; image?: string; gallery?: string[]; variants?: string[]; packSizes?: string[]
  price?: number; availability?: 'in-stock' | 'on-request'; featured?: boolean; verified: boolean
  specifications?: Record<string, string>
}
export interface CartItem { key: string; productId: string; variant?: string; packSize?: string; quantity: number }
export interface Customer { name?: string; company?: string; contact?: string; city?: string; state?: string; location?: string; message?: string }
const p = (id: string, name: string, category: string, type: string, description: string, verified: boolean, featured = false): Product =>
  ({ id, name, slug: id, category, type, description, verified, featured })
export const products: Product[] = [
  p('iPaint-acrylic-emulsion', 'INVENTO iPaint Acrylic Emulsion Paint', 'paints', 'Wall paint', 'Acrylic emulsion paint for walls.', true, true),
  p('coolplus-functional-wall-paint', 'INVENTO CoolPlus Functional Wall Paint', 'paints', 'Functional wall paint', 'Functional wall paint from the INVENTO range.', true, true),
  p('dp007-functional-wall-paint', 'INVENTO DP007 Functional Wall Paint', 'paints', 'Functional wall paint', 'Functional wall paint from the INVENTO range.', true, true),
  p('001-acrylic-primer', 'INVENTO 001 Acrylic Primer', 'primers', 'Acrylic primer', 'Acrylic primer to prepare surfaces before painting.', true, true),
  p('primer01-acrylic-primer', 'INVENTO Primer01 Acrylic Primer', 'primers', 'Acrylic primer', 'Acrylic primer to prepare surfaces before painting.', true),
  p('acrylic-paints', 'Acrylic Paints', 'paints', 'Product line', 'Acrylic paints product line.', false),
  p('aerosol-paints', 'Aerosol Paints', 'paints', 'Product line', 'Aerosol paints product line.', false),
  p('red-oxide', 'Red Oxide', 'paints', 'Product line', 'Red oxide paint product line.', false),
  p('primers', 'Primers', 'primers', 'Product line', 'Primer product line.', false),
  p('thinners', 'Thinners', 'thinners', 'Product line', 'Thinner product line.', false),
  p('oil-thinner', 'Oil Thinner', 'thinners', 'Product line', 'Oil thinner product line.', false),
  p('thinol-turpentine-oil', 'THIN-OL / THINOL Turpentine Oil', 'thinners', 'Product line', 'Turpentine oil product line.', false),
  p('a1-nitro-cellulose-thinner', 'A-1 Nitro Cellulose Thinner', 'thinners', 'Product line', 'Nitro cellulose thinner product line.', false),
  p('distilled-water', 'Distilled Water', 'thinners', 'Product line', 'Distilled water product line.', false),
  p('mto-furniture-polish', 'MTO Furniture Polish', 'wood', 'Product line', 'Furniture polish product line.', false),
  p('furniture-polish', 'Furniture Polish', 'wood', 'Product line', 'Furniture polish product line.', false),
  p('varnish', 'Varnish', 'wood', 'Product line', 'Varnish product line.', false),
]
// Product categories without confirmed individual products yet (not shown as stock):
export const pendingCategories = ['Wall Putty', 'Waterproofing Solutions', 'Adhesives', 'Damp-Proof Solutions', 'Heat-Reflective Coatings', 'Industrial Coatings', 'Infrastructure Coatings', 'Surface Protection Solutions']
