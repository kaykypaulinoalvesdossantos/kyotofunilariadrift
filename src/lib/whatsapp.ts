type WhatsAppSource = {
  source: string
  service?: string
  projectSlug?: string
  eventSlug?: string
}

export function buildWhatsAppUrl(phoneE164: string, context: WhatsAppSource) {
  if (!/^\d{10,15}$/.test(phoneE164))
    throw new Error('Invalid E.164 phone number')

  const subject = context.service ? ` sobre ${context.service}` : ''
  const message = `Olá, vim pelo site da Kyoto e gostaria de solicitar uma avaliação${subject}.`
  return `https://wa.me/${phoneE164}?text=${encodeURIComponent(message)}`
}
