import { PHARMACY_INFO, type Language } from '../data/pharmacy';

export type FulfillmentMode = 'delivery' | 'pickup';

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
}

export interface OrderMessageParams {
  lang: Language;
  mode: FulfillmentMode;
  items: OrderItem[];
  address?: string;
}

export type OrderValidationError = 'EMPTY_LIST' | 'MISSING_ADDRESS' | null;

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralInquiryMessage(lang: Language): string {
  switch (lang) {
    case 'en':
      return 'Hello JOYFARMA, I would like to consult availability and prices with your team.';
    case 'fr':
      return 'Bonjour JOYFARMA, je souhaite consulter la disponibilité et les prix auprès de votre équipe.';
    case 'pt':
    default:
      return 'Olá JOYFARMA, gostaria de consultar a disponibilidade e os preços com a vossa equipa.';
  }
}

export function buildPrescriptionMessage(lang: Language, note?: string): string {
  const trimmedNote = note?.trim();
  switch (lang) {
    case 'en':
      return trimmedNote
        ? `Hello JOYFARMA, I would like to send a photo of my medical prescription. Note: ${trimmedNote}`
        : 'Hello JOYFARMA, I would like to send a photo of my medical prescription to check availability and prices.';
    case 'fr':
      return trimmedNote
        ? `Bonjour JOYFARMA, je souhaite envoyer une photo de mon ordonnance médicale. Remarque : ${trimmedNote}`
        : 'Bonjour JOYFARMA, je souhaite envoyer une photo de mon ordonnance médicale pour vérifier la disponibilité et les prix.';
    case 'pt':
    default:
      return trimmedNote
        ? `Olá JOYFARMA, pretendo enviar uma fotografia da minha receita médica. Observação: ${trimmedNote}`
        : 'Olá JOYFARMA, pretendo enviar uma fotografia da minha receita médica para consultar disponibilidade e preços.';
  }
}

export function buildProductInquiryMessage(lang: Language, queryOrTopic: string): string {
  const topic = queryOrTopic.trim();
  switch (lang) {
    case 'en':
      return topic
        ? `Hello JOYFARMA, I would like to check availability and price for: ${topic}.`
        : buildGeneralInquiryMessage(lang);
    case 'fr':
      return topic
        ? `Bonjour JOYFARMA, je souhaite vérifier la disponibilité et le prix pour : ${topic}.`
        : buildGeneralInquiryMessage(lang);
    case 'pt':
    default:
      return topic
        ? `Olá JOYFARMA, gostaria de consultar a disponibilidade e o preço de: ${topic}.`
        : buildGeneralInquiryMessage(lang);
  }
}

export function validateOrderParams(params: OrderMessageParams): OrderValidationError {
  if (!params.items || params.items.length === 0) {
    return 'EMPTY_LIST';
  }
  if (params.mode === 'delivery' && (!params.address || params.address.trim().length === 0)) {
    return 'MISSING_ADDRESS';
  }
  return null;
}

export function buildOrderMessage(params: OrderMessageParams): string {
  const { lang, mode, items, address } = params;
  const validItems = items.filter((item) => item.name.trim().length > 0 && item.quantity > 0);
  const itemLines = validItems.map((item) => `- ${item.name.trim()} (Qtd: ${item.quantity})`);

  if (lang === 'en') {
    const lines = [
      'Hello JOYFARMA, I would like to check availability and prices for the following order:',
      '',
      ...itemLines,
      '',
      mode === 'delivery' ? 'Option: Free home delivery' : 'Option: Pharmacy pickup',
    ];
    if (mode === 'delivery' && address?.trim()) {
      lines.push(`Delivery address: ${address.trim()}`);
    }
    return lines.join('\n');
  }

  if (lang === 'fr') {
    const lines = [
      'Bonjour JOYFARMA, je souhaite consulter la disponibilité et les prix pour la commande suivante :',
      '',
      ...itemLines,
      '',
      mode === 'delivery' ? 'Mode : Livraison gratuite à domicile' : 'Mode : Retrait en pharmacie',
    ];
    if (mode === 'delivery' && address?.trim()) {
      lines.push(`Adresse de livraison : ${address.trim()}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'Olá JOYFARMA, gostaria de consultar a disponibilidade e os preços para o seguinte pedido:',
    '',
    ...itemLines,
    '',
    mode === 'delivery'
      ? 'Modalidade: Entrega gratuita ao domicílio'
      : 'Modalidade: Levantamento na farmácia',
  ];
  if (mode === 'delivery' && address?.trim()) {
    lines.push(`Endereço de entrega: ${address.trim()}`);
  }
  return lines.join('\n');
}

export function getOrderWhatsAppTarget(mode: FulfillmentMode): string {
  return mode === 'delivery'
    ? PHARMACY_INFO.deliveryPhoneDigits
    : PHARMACY_INFO.whatsappMainDigits;
}
