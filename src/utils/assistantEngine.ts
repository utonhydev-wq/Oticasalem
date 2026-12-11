import { BRAND, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/brand';

export interface AssistantAction {
  label: string;
  href: string;
  kind: 'whatsapp' | 'maps' | 'instagram' | 'review';
}

export interface AssistantReply {
  text: string;
  actions: AssistantAction[];
}

export const QUICK_CHIPS = [
  { label: 'Exame de vista', query: 'Quero saber sobre o exame de vista computadorizado' },
  { label: 'Atend. domicílio', query: 'Como funciona o atendimento à domicílio?' },
  { label: 'Armações', query: 'Quais armações vocês têm disponíveis?' },
  { label: 'Localização', query: 'Onde fica a Ótica Salém e como chegar?' },
] as const;

function normalizeInput(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hasAny(text: string, terms: readonly string[]): boolean {
  return terms.some((term) => text.includes(term));
}

export function getAssistantReply(rawInput: string): AssistantReply {
  const text = normalizeInput(rawInput);

  if (!text) {
    return {
      text: `Olá! Sou o atendimento virtual da ${BRAND.name}. Posso ajudar com exame de vista computadorizado, atendimento à domicílio, armações, pagamento ou localização.`,
      actions: [
        {
          label: 'Falar no WhatsApp',
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.general),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 1. Exame de vista computadorizado
  if (
    hasAny(text, [
      'exame',
      'vista',
      'computadorizado',
      'consulta',
      'grau',
      'receita',
      'oftalmo',
      'optometr',
      'agendar',
      'agendamento',
      'marcar',
    ])
  ) {
    return {
      text: `Na ${BRAND.name}, realizamos exame de vista computadorizado. O agendamento é feito diretamente pelo WhatsApp para confirmarmos a disponibilidade da semana (funcionamos de ${BRAND.operatingDays}).`,
      actions: [
        {
          label: 'Agendar exame no WhatsApp',
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.exam),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 2. Atendimento à domicílio
  if (
    hasAny(text, [
      'domicilio',
      'casa',
      'residencia',
      'visita',
      'ir ate',
      'vai ate',
      'atendimento em',
      'buscar',
      'levar',
    ])
  ) {
    return {
      text: `Oferecemos atendimento à domicílio para quem busca praticidade ao escolher a armação e ser atendido no conforto de casa. Basta chamar no WhatsApp para combinarmos a visita.`,
      actions: [
        {
          label: 'Solicitar visita no WhatsApp',
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.homeCare),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 3. Armações / modelos / Instagram
  if (
    hasAny(text, [
      'armacao',
      'armacoes',
      'oculos',
      'modelo',
      'modelos',
      'lente',
      'lentes',
      'estilo',
      'catalogo',
      'foto',
      'fotos',
      'instagram',
      'insta',
      'novidade',
    ])
  ) {
    return {
      text: `Trabalhamos com diversas armações para diferentes estilos e necessidades. Você pode conferir novidades no nosso Instagram (${BRAND.instagramHandle}) ou pedir sugestões diretamente pelo WhatsApp.`,
      actions: [
        {
          label: 'Ver opções no WhatsApp',
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.frames),
          kind: 'whatsapp',
        },
        {
          label: `Abrir ${BRAND.instagramHandle}`,
          href: BRAND.instagramUrl,
          kind: 'instagram',
        },
      ],
    };
  }

  // 4. Localização / Mapa / Como chegar
  if (
    hasAny(text, [
      'localizacao',
      'local',
      'endereco',
      'onde fica',
      'como chegar',
      'mapa',
      'maps',
      'rota',
      'rua',
      'bairro',
      'cidade',
      'fica onde',
    ])
  ) {
    return {
      text: `Você pode abrir a localização exata e traçar sua rota diretamente pelo Google Maps. Funcionamos de ${BRAND.operatingDays} — se preferir, também confirmamos o horário de hoje pelo WhatsApp.`,
      actions: [
        {
          label: 'Abrir rota no Google Maps',
          href: BRAND.mapsUrl,
          kind: 'maps',
        },
        {
          label: 'Confirmar horário no WhatsApp',
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.hours),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 5. Pagamento, cartões e valores (sem inventar preços)
  if (
    hasAny(text, [
      'pagamento',
      'pagar',
      'cartao',
      'cartoes',
      'credito',
      'debito',
      'parcela',
      'parcelamento',
      'pix',
      'preco',
      'valor',
      'valores',
      'quanto custa',
      'orcamento',
    ])
  ) {
    return {
      text: `Aceitamos todos os cartões para facilitar a compra dos seus óculos. Como os valores variam conforme a armação e a necessidade visual, nossa equipe passa todas as informações certinhas pelo WhatsApp.`,
      actions: [
        {
          label: 'Consultar no WhatsApp',
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.payment),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 6. Horário e dias de funcionamento (sem inventar horas numéricas)
  if (
    hasAny(text, [
      'horario',
      'hora',
      'horas',
      'aberto',
      'aberta',
      'fechado',
      'fecha',
      'abre',
      'funciona',
      'funcionamento',
      'sabado',
      'domingo',
      'segunda',
      'hoje',
      'dia',
      'dias',
    ])
  ) {
    return {
      text: `A ${BRAND.name} atende de ${BRAND.operatingDays}. Para confirmar o horário exato de atendimento de hoje antes de vir ou agendar, fale direto com nossa equipe no WhatsApp.`,
      actions: [
        {
          label: 'Confirmar horário de hoje',
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.hours),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 7. Avaliação no Google
  if (
    hasAny(text, [
      'avaliacao',
      'avaliar',
      'google',
      'review',
      'estrela',
      'opiniao',
      'comentario',
      'feedback',
    ])
  ) {
    return {
      text: `Ficamos muito felizes em receber sua opinião! Você pode avaliar seu atendimento na ${BRAND.name} diretamente no Google pelo botão abaixo.`,
      actions: [
        {
          label: 'Avaliar no Google',
          href: BRAND.googleReviewUrl,
          kind: 'review',
        },
        {
          label: 'Falar no WhatsApp',
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.general),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 8. Contato / WhatsApp / Telefone
  if (
    hasAny(text, [
      'whatsapp',
      'whats',
      'zap',
      'telefone',
      'numero',
      'contato',
      'falar',
      'atendente',
      'humano',
    ])
  ) {
    return {
      text: `Nosso WhatsApp oficial é ${BRAND.whatsappDisplay}. Clique abaixo para iniciar a conversa com a equipe da ${BRAND.name}.`,
      actions: [
        {
          label: `Chamar no ${BRAND.whatsappDisplay}`,
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.general),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 9. Saudações
  if (
    hasAny(text, [
      'oi',
      'ola',
      'bom dia',
      'boa tarde',
      'boa noite',
      'tudo bem',
      'opa',
      'e ai',
    ])
  ) {
    return {
      text: `Olá! Bem-vindo à ${BRAND.name}. Trabalhamos com exame de vista computadorizado, diversas armações, atendimento à domicílio e aceitamos todos os cartões (${BRAND.operatingDays}). Como posso ajudar?`,
      actions: [
        {
          label: 'Falar no WhatsApp',
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.general),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // 10. Agradecimentos / despedida
  if (hasAny(text, ['obrigado', 'obrigada', 'valeu', 'brigado', 'tchau', 'ate mais'])) {
    return {
      text: `Por nada! Sempre que precisar, a equipe da ${BRAND.name} está à disposição de ${BRAND.operatingDays} pelo WhatsApp ${BRAND.whatsappDisplay}.`,
      actions: [
        {
          label: 'Abrir WhatsApp',
          href: buildWhatsAppUrl(WHATSAPP_MESSAGES.general),
          kind: 'whatsapp',
        },
      ],
    };
  }

  // Fallback honesto e objetivo sem inventar informações
  return {
    text: `Posso ajudar com informações sobre exame de vista computadorizado, atendimento à domicílio, diversas armações, pagamento em todos os cartões, funcionamento (${BRAND.operatingDays}) e localização. Para detalhes específicos, fale direto com nossa equipe no WhatsApp.`,
    actions: [
      {
        label: 'Falar no WhatsApp agora',
        href: buildWhatsAppUrl(
          `Olá, Ótica Salém! Tenho uma dúvida: ${rawInput.trim()}`
        ),
        kind: 'whatsapp',
      },
    ],
  };
}
