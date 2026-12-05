import { contact } from '../data/ideacorner'

export function buildWhatsAppUrl(message: string = contact.whatsappMessageTemplate): string {
  const phoneNumber = contact.whatsappNumber.replace(/\D/g, '')
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
}
