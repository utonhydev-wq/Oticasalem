export const BRAND = {
  name: 'Ótica Salém',
  instagramHandle: '@oticasalemm',
  instagramUrl: 'https://www.instagram.com/oticasalemm/',
  logoUrl: 'https://i.postimg.cc/ZnqJF5p2/logo.jpg',
  whatsappDisplay: '(81) 98770-6514',
  whatsappPhone: '5581987706514',
  mapsUrl: 'https://maps.app.goo.gl/Pmwy8zT6M1HGAiFh7',
  googleReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJLV_uRMDhqgcR2LEH9LOmphE',
  operatingDays: 'Segunda a Sábado',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappPhone}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    'Olá, Ótica Salém! Gostaria de falar com o atendimento e tirar uma dúvida.',
  exam: 'Olá, Ótica Salém! Gostaria de agendar um exame de vista computadorizado.',
  homeCare:
    'Olá, Ótica Salém! Gostaria de solicitar informações sobre o atendimento à domicílio.',
  frames:
    'Olá, Ótica Salém! Gostaria de conhecer opções de armações disponíveis.',
  hours:
    'Olá, Ótica Salém! Gostaria de confirmar o horário de atendimento de hoje.',
  payment:
    'Olá, Ótica Salém! Gostaria de tirar dúvidas sobre as formas de pagamento nos cartões.',
} as const;

export const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Domicílio', href: '#atendimento-domicilio' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Localização', href: '#localizacao' },
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  whatsappLabel: string;
  whatsappMessage: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'exame-computadorizado',
    question: 'Como funciona o agendamento do exame de vista computadorizado?',
    answer:
      'O agendamento do exame de vista computadorizado é feito diretamente pelo nosso WhatsApp. Nossa equipe orienta sobre a disponibilidade da semana e confirma o melhor momento para o seu atendimento.',
    whatsappLabel: 'Agendar exame no WhatsApp',
    whatsappMessage: WHATSAPP_MESSAGES.exam,
  },
  {
    id: 'atendimento-domicilio',
    question: 'Como solicitar o atendimento à domicílio da Ótica Salém?',
    answer:
      'Se você prefere escolher sua armação e receber orientação sem sair de casa, basta enviar uma mensagem pelo WhatsApp informando o interesse no atendimento à domicílio. Combinamos a visita diretamente com você.',
    whatsappLabel: 'Solicitar visita à domicílio',
    whatsappMessage: WHATSAPP_MESSAGES.homeCare,
  },
  {
    id: 'formas-pagamento',
    question: 'Quais formas de pagamento a Ótica Salém aceita?',
    answer:
      'Para facilitar a compra dos seus óculos, aceitamos todos os cartões. Caso queira confirmar detalhes sobre condições de pagamento antes de ir à loja ou solicitar visita, nossa equipe responde rapidamente no WhatsApp.',
    whatsappLabel: 'Tirar dúvida sobre pagamento',
    whatsappMessage: WHATSAPP_MESSAGES.payment,
  },
  {
    id: 'dias-funcionamento',
    question: 'Em quais dias a Ótica Salém funciona e como confirmo o horário do dia?',
    answer:
      'Atendemos de Segunda a Sábado. Como os horários podem variar em datas especiais ou conforme a agenda de atendimentos, clique no botão abaixo para confirmar o horário de hoje diretamente no WhatsApp.',
    whatsappLabel: 'Confirmar horário de hoje',
    whatsappMessage: WHATSAPP_MESSAGES.hours,
  },
] as const;
