import { grcClaims } from './grcClaims';

const frC = grcClaims.fr;
const enC = grcClaims.en;
const arC = grcClaims.ar;

export const grcPageFr = {
  meta: {
    title: 'YVARS · Agent vocal CRC, darija et CRM',
    description:
      'YVARS comprend et parle la darija marocaine. Enquêtes NPS/CSAT, relance après réclamation, rappel de RDV. Résultat dans Salesforce ou votre CRM interne. Demander une démo.',
  },
  skip: 'Aller au contenu CRC',
  cta: frC.cta,
  nav: {
    problem: 'Enjeux',
    how: 'Fonctionnement',
    crm: 'CRM',
    darija: 'Darija',
    useCases: 'Cas d’usage',
    security: 'Sécurité',
    faq: 'FAQ',
    research: 'Études quali',
  },
  labels: frC.labels,
  liveEyebrow: 'Aujourd’hui',
  liveTitle: 'Ce qui tourne déjà',
  liveIntro: frC.liveIntro,
  liveItems: frC.liveItems,
  neverLine: frC.neverLine,
  darijaLine: frC.darijaLine,
  hero: {
    eyebrow: 'CRC et équipes qualité',
    lines: ['L’agent prend l’appel en darija.', 'Le résultat s’écrit dans votre CRM.'],
    subtitle:
      'Enquêtes NPS/CSAT, relance après réclamation, rappel de rendez-vous. Salesforce ou le CRM interne du centre. Extension YVARS.',
    languages: `${frC.darijaLine}. Aussi le français et l’anglais.`,
    cta: frC.cta,
    secondary: frC.ctaSecondary,
    card: {
      eyebrow: frC.labels.illustration,
      liveChip: 'Appel en cours',
      title: 'Session CRC · darija',
      quote: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
      quoteCaption: 'Accueil, darija en alphabet arabe (pas d’arabizi).',
      transcriptLabel: 'Transcript live · par session',
    },
  },
  problem: {
    eyebrow: 'Le quotidien du CRC',
    title: 'Les files s’allongent. Le dossier ne remonte pas.',
    subtitle: 'Banques, télécoms, assurance, utilities. Maroc et France.',
    items: [
      {
        title: 'Volume',
        body: 'Soldes, factures, enquêtes. Trop d’appels courts. Les conseillers manquent de temps pour les cas difficiles.',
      },
      {
        title: 'Attente',
        body: 'Un client qui attend raccroche. Il rappelle plus énervé.',
      },
      {
        title: 'Darija et français',
        body: 'Le client commence en français, continue en darija. YVARS comprend les deux.',
      },
    ],
    sectorsLabel: 'Secteurs visés',
    sectors: ['Banque', 'Télécoms', 'Assurance', 'Énergie & utilities'],
  },
  how: {
    eyebrow: 'Comment ça marche',
    title: 'De l’appel au CRM',
    subtitle: 'Ce qui est live, ce qui est une extension YVARS, ce qui arrive bientôt.',
    steps: [
      {
        kicker: '01',
        title: 'L’appel arrive',
        body: 'Dans le navigateur, ou sur le téléphone. Les numéros locaux Maroc et France : bientôt.',
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '02',
        title: 'L’agent mène l’appel',
        body: `${frC.darijaLine}. Aussi le français et l’anglais. Il réduit le bruit. Il raccroche proprement.`,
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '03',
        title: frC.crm.howStep.title,
        body: frC.crm.howStep.body,
        badge: frC.crm.badge,
        tone: 'extension' as const,
      },
      {
        kicker: '04',
        title: frC.soon.handoff.title,
        body: frC.soon.handoff.body,
        badge: frC.soon.handoff.badge,
        tone: 'soon' as const,
      },
    ],
  },
  crm: frC.crm.section,
  crmBadge: frC.crm.badge,
  crmDisclaimer: frC.crm.section.disclaimer,
  crmCards: {
    salesforce: frC.crm.salesforce,
    inhouse: frC.crm.inhouse,
  },
  crmCard: {
    title: frC.crm.cardLogTitle,
    caption: frC.crm.cardLogCaption,
    items: frC.crm.cardLogItems,
  },
  darija: {
    eyebrow: 'Darija',
    badge: frC.darija.badge,
    title: `${frC.darijaLine}.`,
    subtitle: `${frC.darija.crcNote} Exemples en alphabet arabe, pas en latin (« 3lik », « kifach »).`,
    examples: [
      {
        role: 'Accueil',
        text: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
        caption: 'Ouverture, darija en alphabet arabe',
      },
      {
        role: 'NPS',
        text: 'من 0 لـ 10، شحال توصي بخدمتنا لصحابك؟',
        caption: 'Enquête NPS. Extension YVARS.',
      },
      {
        role: 'RDV',
        text: 'كنعيّط باش نأكّد الموعد ديالك. واش ما زال يناسبك غدا؟',
        caption: 'Rappel de rendez-vous. Extension YVARS.',
      },
      {
        role: 'Clôture',
        text: 'شكراً ليك. هاد الاستطلاع تسجّل. بسلامة.',
        caption: 'Fin d’appel. Pas de transfert vers un conseiller pour l’instant.',
      },
    ],
  },
  useCases: {
    eyebrow: 'Cas d’usage CRC',
    title: 'Enquêtes, rappels, relances',
    subtitle: 'NPS/CSAT et rappels de RDV : extensions YVARS. Le reste : bientôt.',
    items: [
      {
        status: 'extension' as const,
        title: frC.soon.surveys.title,
        description: frC.soon.surveys.body,
        chips: ['NPS', 'CSAT', frC.labels.extension],
      },
      {
        status: 'extension' as const,
        title: frC.soon.reminders.title,
        description: frC.soon.reminders.body,
        chips: ['RDV', 'Confirmer / reporter', frC.labels.extension],
      },
      {
        status: 'soon' as const,
        title: frC.soon.inbound.title,
        description: frC.soon.inbound.body,
        chips: ['Entrant', 'FAQ', frC.labels.soon],
      },
      {
        status: 'soon' as const,
        title: frC.soon.outbound.title,
        description: frC.soon.outbound.body,
        chips: ['Sortant', frC.labels.soon],
      },
      {
        status: 'soon' as const,
        title: frC.soon.callbacks.title,
        description: frC.soon.callbacks.body,
        chips: ['Rappel', frC.labels.soon],
      },
    ],
  },
  security: {
    eyebrow: 'Sécurité',
    title: 'Le transcript est le dossier',
    subtitle: frC.neverLine,
    items: [
      {
        title: 'Transcript',
        body: frC.soon.recording.body,
      },
      {
        title: 'RGPD',
        body: 'Cadre RGPD (finalités, minimisation) avec votre DPO. Nous ne sommes pas certifiés RGPD.',
      },
      {
        title: 'CNDP · Maroc',
        body: 'Loi 09-08 et CNDP : le cadre se pose avec vous. Pas de certification CNDP.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions de directeurs de CRC',
    items: [
      {
        q: 'Qu’est-ce qui est live, et qu’est-ce qui est une extension ?',
        a: 'Live : voix dans le navigateur et en appel entrant, français, anglais, darija marocaine, transcript, fin d’appel propre, réduction de bruit. Extensions YVARS : NPS/CSAT, rappels de RDV, écriture dans Salesforce ou le CRM interne. Bientôt : transfert vers un conseiller, campagnes sortantes, rappels automatiques, numéros locaux, enregistrement.',
      },
      {
        q: 'Quelles langues à l’oral ?',
        a: `${frC.darijaLine}. Aussi le français et l’anglais. Les exemples darija sont en alphabet arabe.`,
      },
      frC.crm.faq,
      frC.crm.faqSalesforce,
      {
        q: 'Pouvez-vous transférer l’appel à un conseiller ?',
        a: frC.soon.handoff.body,
      },
      {
        q: 'Enregistrez-vous les appels ?',
        a: frC.soon.recording.body,
      },
      {
        q: 'Êtes-vous certifiés RGPD ou CNDP ?',
        a: 'Non. Le cadre se pose avec votre DPO. Pas de certification RGPD ou CNDP.',
      },
      {
        q: 'Comment demander une démo ?',
        a: 'Le formulaire : vos files (NPS/CSAT, relance, rappels), les langues, et le CRM (Salesforce ou interne). On calera un échange.',
      },
    ],
  },
  contact: {
    eyebrow: 'Démo',
    title: 'Une démo sur vos files',
    subtitle: `NPS/CSAT, relance après réclamation, rappels de RDV. ${frC.darijaLine}. ${frC.crm.heroClause}`,
    points: [
      'Votre CRC : banque, télécom, assurance, utility. Maroc et/ou France.',
      `Langues : français, anglais, darija. ${frC.darijaLine}.`,
      frC.crm.contactHint,
    ],
    name: 'Nom',
    email: 'Email',
    org: 'Organisation / CRC',
    message: 'Message',
    submit: frC.cta,
    sending: 'Ouverture de votre client email…',
    sent: 'Votre client email s’ouvre avec le message préparé.',
    subject: 'Demande de démo YVARS · CRC / GRC',
    privacy: 'Aucun compte à créer. Votre message s’ouvre dans votre client email.',
  },
  footerBlurb:
    'Agent vocal CRC. YVARS comprend et parle la darija marocaine. Salesforce ou CRM interne, enquêtes et rappels : extensions YVARS.',
} as const;

export const grcPageEn = {
  meta: {
    title: 'YVARS · CRC voice agent, Darija and CRM',
    description:
      'YVARS understands and speaks Moroccan Darija. NPS/CSAT surveys, post-complaint follow-up, appointment reminders. Result in Salesforce or your in-house CRM. Request a demo.',
  },
  skip: 'Skip to CRC content',
  cta: enC.cta,
  nav: {
    problem: 'Challenges',
    how: 'How it works',
    crm: 'CRM',
    darija: 'Darija',
    useCases: 'Use cases',
    security: 'Security',
    faq: 'FAQ',
    research: 'Qual research',
  },
  labels: enC.labels,
  liveEyebrow: 'Today',
  liveTitle: 'What already runs',
  liveIntro: enC.liveIntro,
  liveItems: enC.liveItems,
  neverLine: enC.neverLine,
  darijaLine: enC.darijaLine,
  hero: {
    eyebrow: 'CRC and quality teams',
    lines: ['The agent takes the call in Darija.', 'The result lands in your CRM.'],
    subtitle:
      'NPS/CSAT surveys, follow-up after a complaint, appointment reminders. Salesforce or the centre’s own CRM. YVARS extension.',
    languages: `${enC.darijaLine}. Also French and English.`,
    cta: enC.cta,
    secondary: enC.ctaSecondary,
    card: {
      eyebrow: enC.labels.illustration,
      liveChip: 'Call in progress',
      title: 'CRC session · Darija',
      quote: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
      quoteCaption: 'Greeting, Darija in Arabic script (not Arabizi).',
      transcriptLabel: 'Live transcript · per session',
    },
  },
  problem: {
    eyebrow: 'CRC day to day',
    title: 'Queues grow. The case never lands in the CRM.',
    subtitle: 'Banks, telcos, insurance, utilities. Morocco and France.',
    items: [
      {
        title: 'Volume',
        body: 'Balances, bills, surveys. Too many short calls. Advisors lack time for the hard cases.',
      },
      {
        title: 'Wait times',
        body: 'A customer who waits hangs up. They call back angrier.',
      },
      {
        title: 'Darija and French',
        body: 'Callers start in French, continue in Darija. YVARS understands both.',
      },
    ],
    sectorsLabel: 'Sectors in scope',
    sectors: ['Banking', 'Telecoms', 'Insurance', 'Energy & utilities'],
  },
  how: {
    eyebrow: 'How it works',
    title: 'From the call to the CRM',
    subtitle: 'What is live, what is a YVARS extension, what is coming soon.',
    steps: [
      {
        kicker: '01',
        title: 'The call arrives',
        body: 'In the browser, or on the phone. Local Morocco and France numbers: coming soon.',
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '02',
        title: 'The agent runs the call',
        body: `${enC.darijaLine}. Also French and English. It cuts the noise. It hangs up cleanly.`,
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '03',
        title: enC.crm.howStep.title,
        body: enC.crm.howStep.body,
        badge: enC.crm.badge,
        tone: 'extension' as const,
      },
      {
        kicker: '04',
        title: enC.soon.handoff.title,
        body: enC.soon.handoff.body,
        badge: enC.soon.handoff.badge,
        tone: 'soon' as const,
      },
    ],
  },
  crm: enC.crm.section,
  crmBadge: enC.crm.badge,
  crmDisclaimer: enC.crm.section.disclaimer,
  crmCards: {
    salesforce: enC.crm.salesforce,
    inhouse: enC.crm.inhouse,
  },
  crmCard: {
    title: enC.crm.cardLogTitle,
    caption: enC.crm.cardLogCaption,
    items: enC.crm.cardLogItems,
  },
  darija: {
    eyebrow: 'Darija',
    badge: enC.darija.badge,
    title: `${enC.darijaLine}.`,
    subtitle: `${enC.darija.crcNote} Examples in Arabic script, not Latin (“3lik”, “kifach”).`,
    examples: [
      {
        role: 'Greeting',
        text: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
        caption: 'Opening, Darija in Arabic script',
      },
      {
        role: 'NPS',
        text: 'من 0 لـ 10، شحال توصي بخدمتنا لصحابك؟',
        caption: 'NPS survey. YVARS extension.',
      },
      {
        role: 'Appointment',
        text: 'كنعيّط باش نأكّد الموعد ديالك. واش ما زال يناسبك غدا؟',
        caption: 'Appointment reminder. YVARS extension.',
      },
      {
        role: 'Close',
        text: 'شكراً ليك. هاد الاستطلاع تسجّل. بسلامة.',
        caption: 'End of call. No transfer to an advisor for now.',
      },
    ],
  },
  useCases: {
    eyebrow: 'CRC use cases',
    title: 'Surveys, reminders, follow-ups',
    subtitle: 'NPS/CSAT and appointment reminders: YVARS extensions. Everything else: coming soon.',
    items: [
      {
        status: 'extension' as const,
        title: enC.soon.surveys.title,
        description: enC.soon.surveys.body,
        chips: ['NPS', 'CSAT', enC.labels.extension],
      },
      {
        status: 'extension' as const,
        title: enC.soon.reminders.title,
        description: enC.soon.reminders.body,
        chips: ['Appointment', 'Confirm / reschedule', enC.labels.extension],
      },
      {
        status: 'soon' as const,
        title: enC.soon.inbound.title,
        description: enC.soon.inbound.body,
        chips: ['Inbound', 'FAQ', enC.labels.soon],
      },
      {
        status: 'soon' as const,
        title: enC.soon.outbound.title,
        description: enC.soon.outbound.body,
        chips: ['Outbound', enC.labels.soon],
      },
      {
        status: 'soon' as const,
        title: enC.soon.callbacks.title,
        description: enC.soon.callbacks.body,
        chips: ['Callback', enC.labels.soon],
      },
    ],
  },
  security: {
    eyebrow: 'Security',
    title: 'The transcript is the record',
    subtitle: enC.neverLine,
    items: [
      {
        title: 'Transcript',
        body: enC.soon.recording.body,
      },
      {
        title: 'GDPR',
        body: 'GDPR frame (purposes, minimisation) with your DPO. We are not GDPR certified.',
      },
      {
        title: 'CNDP · Morocco',
        body: 'Law 09-08 and CNDP: the frame is set with you. No CNDP certification.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions from CRC directors',
    items: [
      {
        q: 'What is live, and what is an extension?',
        a: 'Live: voice in the browser and on inbound phone, French, English, Moroccan Darija, transcript, clean hang-up, noise cancellation. YVARS extensions: NPS/CSAT, appointment reminders, writing into Salesforce or the in-house CRM. Coming soon: transfer to an advisor, outbound campaigns, automatic callbacks, local numbers, recording.',
      },
      {
        q: 'Which spoken languages?',
        a: `${enC.darijaLine}. Also French and English. Darija examples are in Arabic script.`,
      },
      enC.crm.faq,
      enC.crm.faqSalesforce,
      {
        q: 'Can you transfer the call to an advisor?',
        a: enC.soon.handoff.body,
      },
      {
        q: 'Do you record calls?',
        a: enC.soon.recording.body,
      },
      {
        q: 'Are you GDPR or CNDP certified?',
        a: 'No. The frame is set with your DPO. No GDPR or CNDP certification.',
      },
      {
        q: 'How do we request a demo?',
        a: 'The form: your queues (NPS/CSAT, follow-up, reminders), languages, and CRM (Salesforce or in-house). We set up a call.',
      },
    ],
  },
  contact: {
    eyebrow: 'Demo',
    title: 'A demo on your queues',
    subtitle: `NPS/CSAT, follow-up after a complaint, appointment reminders. ${enC.darijaLine}. ${enC.crm.heroClause}`,
    points: [
      'Your CRC: bank, telco, insurer, utility. Morocco and/or France.',
      `Languages: French, English, Darija. ${enC.darijaLine}.`,
      enC.crm.contactHint,
    ],
    name: 'Name',
    email: 'Email',
    org: 'Organisation / CRC',
    message: 'Message',
    submit: enC.cta,
    sending: 'Opening your email client…',
    sent: 'Your email client opens with the message ready.',
    subject: 'YVARS demo request · CRC / GRC',
    privacy: 'No account to create. Your message opens in your email client.',
  },
  footerBlurb:
    'CRC voice agent. YVARS understands and speaks Moroccan Darija. Salesforce or in-house CRM, surveys and reminders: YVARS extensions.',
} as const;

export const grcPageAr = {
  meta: {
    title: 'YVARS · وكيل صوتي للمراكز، دارجة وCRM',
    description:
      'YVARS يفهم ويتحدث الدارجة المغربية. استبيانات NPS/CSAT، متابعة بعد شكوى، تذكير مواعيد. النتيجة في Salesforce أو نظام CRM الداخلي. اطلبوا عرضاً توضيحياً.',
  },
  skip: 'الانتقال إلى محتوى مراكز العلاقة',
  cta: arC.cta,
  nav: {
    problem: 'التحديات',
    how: 'كيف يعمل',
    crm: 'CRM',
    darija: 'الدارجة',
    useCases: 'حالات الاستخدام',
    security: 'الأمان',
    faq: 'الأسئلة',
    research: 'بحوث كيفية',
  },
  labels: arC.labels,
  liveEyebrow: 'اليوم',
  liveTitle: 'ما يعمل الآن',
  liveIntro: arC.liveIntro,
  liveItems: arC.liveItems,
  neverLine: arC.neverLine,
  darijaLine: arC.darijaLine,
  hero: {
    eyebrow: 'مراكز العلاقة وفرق الجودة',
    lines: ['الوكيل يأخذ المكالمة بالدارجة.', 'والنتيجة تُكتب في نظام CRM لديكم.'],
    subtitle:
      'استبيانات NPS/CSAT، متابعة بعد شكوى، تذكير مواعيد. Salesforce أو نظام CRM الداخلي للمركز. إضافة YVARS.',
    languages: `${arC.darijaLine}. وكذلك الفرنسية والإنجليزية.`,
    cta: arC.cta,
    secondary: arC.ctaSecondary,
    card: {
      eyebrow: arC.labels.illustration,
      liveChip: 'مكالمة جارية',
      title: 'جلسة المركز · دارجة',
      quote: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
      quoteCaption: 'ترحيب، دارجة بالحرف العربي (لا أرابيزي).',
      transcriptLabel: 'تفريغ مباشر · لكل جلسة',
    },
  },
  problem: {
    eyebrow: 'يوم المركز',
    title: 'الطوابير تطول. والملف لا يصل إلى نظام CRM.',
    subtitle: 'بنوك، اتصالات، تأمين، مرافق. المغرب وفرنسا.',
    items: [
      {
        title: 'الحجم',
        body: 'أرصدة، فواتير، استبيانات. مكالمات قصيرة كثيرة. لا يبقى للمستشارين وقت الحالات الصعبة.',
      },
      {
        title: 'الانتظار',
        body: 'زبون ينتظر يقطع الخط. ثم يعود أكثر انفعالاً.',
      },
      {
        title: 'دارجة وفرنسية',
        body: 'يبدأ الزبون بالفرنسية ويكمل بالدارجة. YVARS يفهم الاثنتين.',
      },
    ],
    sectorsLabel: 'القطاعات المعنية',
    sectors: ['بنوك', 'اتصالات', 'تأمين', 'طاقة ومرافق'],
  },
  how: {
    eyebrow: 'كيف يعمل',
    title: 'من المكالمة إلى نظام CRM',
    subtitle: 'ما هو مباشر، وما هو إضافة YVARS، وما يأتي قريبًا.',
    steps: [
      {
        kicker: '01',
        title: 'تصل المكالمة',
        body: 'في المتصفح، أو على الهاتف. الأرقام المحلية للمغرب وفرنسا: قريبًا.',
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '02',
        title: 'الوكيل يدير المكالمة',
        body: `${arC.darijaLine}. وكذلك الفرنسية والإنجليزية. يقلل الضوضاء. وينهي المكالمة بشكل نظيف.`,
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '03',
        title: arC.crm.howStep.title,
        body: arC.crm.howStep.body,
        badge: arC.crm.badge,
        tone: 'extension' as const,
      },
      {
        kicker: '04',
        title: arC.soon.handoff.title,
        body: arC.soon.handoff.body,
        badge: arC.soon.handoff.badge,
        tone: 'soon' as const,
      },
    ],
  },
  crm: arC.crm.section,
  crmBadge: arC.crm.badge,
  crmDisclaimer: arC.crm.section.disclaimer,
  crmCards: {
    salesforce: arC.crm.salesforce,
    inhouse: arC.crm.inhouse,
  },
  crmCard: {
    title: arC.crm.cardLogTitle,
    caption: arC.crm.cardLogCaption,
    items: arC.crm.cardLogItems,
  },
  darija: {
    eyebrow: 'الدارجة',
    badge: arC.darija.badge,
    title: `${arC.darijaLine}.`,
    subtitle: `${arC.darija.crcNote} الأمثلة بالحرف العربي، لا باللاتيني («3lik» أو «kifach»).`,
    examples: [
      {
        role: 'ترحيب',
        text: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
        caption: 'افتتاح، دارجة بالحرف العربي',
      },
      {
        role: 'NPS',
        text: 'من 0 لـ 10، شحال توصي بخدمتنا لصحابك؟',
        caption: 'استبيان NPS. إضافة YVARS.',
      },
      {
        role: 'موعد',
        text: 'كنعيّط باش نأكّد الموعد ديالك. واش ما زال يناسبك غدا؟',
        caption: 'تذكير موعد. إضافة YVARS.',
      },
      {
        role: 'إغلاق',
        text: 'شكراً ليك. هاد الاستطلاع تسجّل. بسلامة.',
        caption: 'نهاية المكالمة. لا تحويل إلى مستشار حالياً.',
      },
    ],
  },
  useCases: {
    eyebrow: 'حالات استخدام المركز',
    title: 'استبيانات، تذكير، متابعة',
    subtitle: 'NPS/CSAT وتذكير المواعيد: إضافات YVARS. الباقي: قريبًا.',
    items: [
      {
        status: 'extension' as const,
        title: arC.soon.surveys.title,
        description: arC.soon.surveys.body,
        chips: ['NPS', 'CSAT', arC.labels.extension],
      },
      {
        status: 'extension' as const,
        title: arC.soon.reminders.title,
        description: arC.soon.reminders.body,
        chips: ['موعد', 'تأكيد / تأجيل', arC.labels.extension],
      },
      {
        status: 'soon' as const,
        title: arC.soon.inbound.title,
        description: arC.soon.inbound.body,
        chips: ['وارد', 'أسئلة', arC.labels.soon],
      },
      {
        status: 'soon' as const,
        title: arC.soon.outbound.title,
        description: arC.soon.outbound.body,
        chips: ['صادر', arC.labels.soon],
      },
      {
        status: 'soon' as const,
        title: arC.soon.callbacks.title,
        description: arC.soon.callbacks.body,
        chips: ['إعادة اتصال', arC.labels.soon],
      },
    ],
  },
  security: {
    eyebrow: 'الأمان',
    title: 'التفريغ هو الملف',
    subtitle: arC.neverLine,
    items: [
      {
        title: 'التفريغ',
        body: arC.soon.recording.body,
      },
      {
        title: 'RGPD',
        body: 'إطار RGPD (الغايات، التقليل) مع مسؤول الحماية لديكم. لسنا معتمدين RGPD.',
      },
      {
        title: 'CNDP · المغرب',
        body: 'القانون 09-08 وCNDP: يُضبط الإطار معكم. لا شهادة CNDP.',
      },
    ],
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'أسئلة مدراء مراكز علاقة الزبناء',
    items: [
      {
        q: 'ما المباشر وما الإضافة؟',
        a: 'مباشر: صوت في المتصفح وعلى الهاتف الوارد، فرنسية وإنجليزية ودارجة مغربية، تفريغ، إنهاء نظيف، إلغاء ضوضاء. إضافات YVARS: NPS/CSAT، تذكير مواعيد، كتابة في Salesforce أو نظام CRM الداخلي. قريبًا: تحويل إلى مستشار، حملات صادرة، إعادة اتصال تلقائية، أرقام محلية، تسجيل.',
      },
      {
        q: 'ما اللغات المحكية؟',
        a: `${arC.darijaLine}. وكذلك الفرنسية والإنجليزية. أمثلة الدارجة بالحرف العربي.`,
      },
      arC.crm.faq,
      arC.crm.faqSalesforce,
      {
        q: 'هل يمكن تحويل المكالمة إلى مستشار؟',
        a: arC.soon.handoff.body,
      },
      {
        q: 'هل تسجّلون المكالمات؟',
        a: arC.soon.recording.body,
      },
      {
        q: 'هل أنتم معتمدون RGPD أو CNDP؟',
        a: 'لا. يُضبط الإطار مع مسؤول الحماية لديكم. لا شهادة RGPD أو CNDP.',
      },
      {
        q: 'كيف نطلب عرضاً توضيحياً؟',
        a: 'الاستمارة: خطوطكم (NPS/CSAT، متابعة، تذكير)، اللغات، ونظام CRM (Salesforce أو داخلي). نضبط موعداً.',
      },
    ],
  },
  contact: {
    eyebrow: 'عرض توضيحي',
    title: 'عرض على خطوطكم',
    subtitle: `NPS/CSAT، متابعة بعد شكوى، تذكير مواعيد. ${arC.darijaLine}. ${arC.crm.heroClause}`,
    points: [
      'مركزكم: بنك، اتصالات، تأمين، مرفق. المغرب و/أو فرنسا.',
      `اللغات: فرنسية، إنجليزية، دارجة. ${arC.darijaLine}.`,
      arC.crm.contactHint,
    ],
    name: 'الاسم',
    email: 'البريد',
    org: 'المنظمة / المركز',
    message: 'الرسالة',
    submit: arC.cta,
    sending: 'فتح برنامج البريد…',
    sent: 'يُفتح برنامج البريد والرسالة جاهزة.',
    subject: 'طلب عرض توضيحي YVARS · CRC / GRC',
    privacy: 'لا حساب للإنشاء. تُفتح رسالتكم في برنامج البريد.',
  },
  footerBlurb:
    'وكيل صوتي للمراكز. YVARS يفهم ويتحدث الدارجة المغربية. Salesforce أو CRM داخلي، الاستبيانات والتذكير: إضافات YVARS.',
} as const;
