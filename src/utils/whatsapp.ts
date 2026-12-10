import { SITE } from '../data/categories'
import { catName } from '../data/categories'
import { CartItem, Customer, Product, products } from '../data/products'
export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
const LINE = '--------------------------------'
const clean = (v?: string) => (v ?? '').trim()
export function cartMessage(items: CartItem[], c: Customer): string {
  const cust: [string, string][] = [['Name', clean(c.name)], ['Company', clean(c.company)], ['Contact', clean(c.contact)], ['City', clean(c.city)], ['State', clean(c.state)], ['Delivery Location', clean(c.location)]]
  const custLines = cust.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)
  const prod = items.map((it, i) => {
    const pr = products.find(x => x.id === it.productId)
    const rows = [`${i + 1}. ${pr?.name ?? it.productId}`, pr ? `   Category: ${catName(pr.category)}` : '']
    if (it.variant) rows.push(`   Variant: ${it.variant}`)
    if (it.packSize) rows.push(`   Pack Size: ${it.packSize}`)
    rows.push(`   Quantity: ${it.quantity}`)
    return rows.filter(Boolean).join('\n')
  })
  const units = items.reduce((s, i) => s + i.quantity, 0)
  const parts = ['Hello INVENTO Team!', 'I would like to enquire about the following products.', '*INVENTO COATS — PRODUCT ENQUIRY*', LINE]
  if (custLines.length) parts.push('*CUSTOMER DETAILS*', custLines.join('\n'), LINE)
  parts.push('*PRODUCT DETAILS*', prod.join('\n\n'), LINE, `Total Product Selections: ${items.length}`, `Total Units: ${units}`)
  if (clean(c.message)) parts.push(`Additional Message:\n${clean(c.message)}`)
  parts.push(LINE, 'Please share the availability, pricing and further details for these products.', 'Thank you!', `*INVENTO COATS*\n${SITE.tagline}`)
  return parts.join('\n\n')
}
export const productMessage = (p: Product) =>
  `Hello INVENTO Team!\n\nI would like to enquire about: ${p.name}\nCategory: ${catName(p.category)}\n\nPlease share the availability, pricing and further details.\n\nThank you!`
export const generalMessage = (text = 'I would like to know more about INVENTO products.') => `Hello INVENTO Team!\n\n${text}`
