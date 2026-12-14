import { grcClaims } from './grcClaims';

const frC = grcClaims.fr;
const enC = grcClaims.en;
const arC = grcClaims.ar;

export const grcPageFr = {
  meta: {
    title: 'YVARS · Agent vocal CRC — darija, français, votre CRM',
    description:
      'YVARS comprend et parle la darija marocaine. Agent vocal CRC : NPS/CSAT, suivi après réclamation, écriture dans votre CRM (Salesforce ou interne). Transcript live. Demander une démo.',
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
  liveTitle: 'Déjà en ligne.',
  liveIntro: frC.liveIntro,
  liveItems: frC.liveItems,
  neverLine: frC.neverLine,
  darijaLine: frC.darijaLine,
  hero: {
    eyebrow: 'Pour les CRC et les équipes qualité',
    lines: ['Darija comprise.', 'Suivi après réclamation.', 'Retour dans le CRM.'],
    subtitle:
      'Agent vocal pour la satisfaction client : enquêtes NPS/CSAT, relance après réclamation, écriture dans votre CRM — Salesforce ou outil interne.',
    languages: `${frC.darijaLine} — ainsi que le français et l’anglais.`,
    cta: frC.cta,
    secondary: frC.ctaSecondary,
    card: {
      eyebrow: frC.labels.illustration,
      liveChip: 'Appel en cours',
      title: 'Session CRC · darija',
      quote: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
      quoteCaption: 'Accueil — darija en alphabet arabe, pas d’arabizi.',
      transcriptLabel: 'Transcript live · par session',
    },
  },
  problem: {
    eyebrow: 'Le problème',
    title: 'L’attente, le bilingue, le dossier qui ne remonte pas.',
    subtitle:
      'Directeurs CRC et qualité : banques, télécoms, assureurs, utilities — Maroc et France. Le volume monte ; le darija se mêle au français ; le suivi se perd.',
    items: [
      {
        title: 'Volumes et pics',
        body: 'Soldes, factures, enquêtes : trop de contacts courts. Les conseillers y laissent le temps des cas sensibles.',
      },
      {
        title: 'Temps d’attente',
        body: 'Une file trop longue, c’est un raccrochage — et un client qui revient plus énervé.',
      },
      {
        title: 'Darija et français',
        body: 'Le client commence en français, continue en darija. Un script monolingue casse la relation. YVARS comprend les deux.',
      },
    ],
    sectorsLabel: 'Secteurs visés',
    sectors: ['Banque', 'Télécoms', 'Assurance', 'Énergie & utilities'],
  },
  how: {
    eyebrow: 'Comment ça marche',
    title: 'De l’appel au CRM.',
    subtitle: 'Live, extensions YVARS, et bientôt — sans les mélanger.',
    steps: [
      {
        kicker: '01',
        title: 'L’appel arrive',
        body: 'Voix dans le navigateur, ou appel entrant. Pas de numéros locaux MA / FR aujourd’hui — BYO SIP en attendant.',
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '02',
        title: 'L’agent conduit l’échange',
        body: `${frC.darijaLine}. Aussi le français et l’anglais. Réduction de bruit. Fin d’appel propre. Pas de transfert humain live.`,
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '03',
        title: frC.crm.howStep.title,
        body: `${frC.crm.howStep.body} Le transcript live est déjà le record.`,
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
    subtitle: `${frC.darija.crcNote} Exemples en alphabet arabe — pas en latin « 3lik » ou « kifach ».`,
    examples: [
      {
        role: 'Accueil',
        text: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
        caption: 'Ouverture — darija en alphabet arabe',
      },
      {
        role: 'NPS',
        text: 'من 0 لـ 10، شحال توصي بخدمتنا لصحابك؟',
        caption: 'Enquête NPS — extension YVARS',
      },
      {
        role: 'RDV',
        text: 'كنعيّط باش نأكّد الموعد ديالك. واش ما زال يناسبك غدا؟',
        caption: 'Rappel de rendez-vous — extension YVARS',
      },
      {
        role: 'Clôture',
        text: 'شكراً ليك. هاد الاستطلاع تسجّل. بسلامة.',
        caption: 'Fin d’appel propre — pas de transfert humain',
      },
    ],
  },
  useCases: {
    eyebrow: 'Cas d’usage CRC',
    title: 'Qualité, satisfaction, suivi.',
    subtitle:
      'NPS/CSAT et rappels de RDV : extensions YVARS. Le reste est bientôt.',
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
        chips: ['RDV', 'Confirm / reporter', frC.labels.extension],
      },
      {
        status: 'soon' as const,
        title: frC.soon.inbound.title,
        description: frC.soon.inbound.body,
        chips: ['Inbound', 'FAQ', frC.labels.soon],
      },
      {
        status: 'soon' as const,
        title: frC.soon.outbound.title,
        description: frC.soon.outbound.body,
        chips: ['Outbound', frC.labels.soon],
      },
      {
        status: 'soon' as const,
        title: frC.soon.callbacks.title,
        description: frC.soon.callbacks.body,
        chips: ['Callback', frC.labels.soon],
      },
    ],
  },
  security: {
    eyebrow: 'Sécurité et conformité',
    title: 'Hébergement UE. Transcript comme record.',
    subtitle: frC.neverLine,
    items: [
      {
        title: 'Hébergement UE',
        body: 'Application hébergée dans l’UE (GCP Belgique, europe-west1). Pas une résidence France ou Maroc.',
      },
      {
        title: 'Transcript, pas replay',
        body: frC.soon.recording.body,
      },
      {
        title: 'RGPD',
        body: 'Cadre RGPD (finalités, minimisation, sous-traitance) avec votre DPO. Nous ne sommes pas « certifiés RGPD ».',
      },
      {
        title: 'CNDP · Maroc',
        body: 'Loi 09-08 et CNDP : le cadre se précise avec vous. Pas de certification CNDP, pas d’autorisation déjà délivrée.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions de directeurs de CRC',
    items: [
      {
        q: 'Qu’est-ce qui est live, et qu’est-ce qui est une extension ?',
        a: 'Live : voix dans le navigateur et en appel entrant ; français, anglais, darija marocain ; transcript ; fin d’appel propre ; réduction de bruit ; hébergement UE. Extensions YVARS : NPS/CSAT, rappels de RDV, écriture CRM (Salesforce ou interne). Bientôt : transfert humain, campagnes sortantes, callbacks, numéros locaux MA/FR, enregistrement.',
      },
      {
        q: 'Quelles langues à l’oral ?',
        a: `${frC.darijaLine}, ainsi que le français et l’anglais. Les exemples darija sont en alphabet arabe, pas en arabizi.`,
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
        q: 'Êtes-vous certifiés RGPD ou CNDP ? Avez-vous une résidence France / Maroc ?',
        a: 'Non. Hébergement applicatif dans l’UE (GCP Belgique). Pas de certification RGPD ou CNDP, pas de résidence des données en France ou au Maroc.',
      },
      {
        q: 'Comment demander une démo ?',
        a: 'Envoyez le formulaire : files (NPS/CSAT, suivi, rappels), langues, et CRM — Salesforce (Task + synthèse via REST) ou CRM interne (webhooks HMAC / API REST). Nous calons un échange.',
      },
    ],
  },
  contact: {
    eyebrow: 'Démo',
    title: 'Voyez YVARS sur vos files.',
    subtitle: `NPS/CSAT, suivi après réclamation, rappels de RDV. ${frC.darijaLine}. ${frC.crm.heroClause}`,
    points: [
      'Votre CRC : banque, télécom, assurance, utility — Maroc et/ou France',
      `Langues : français, anglais, darija — ${frC.darijaLine}.`,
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
    'Agent vocal CRC. YVARS comprend et parle la darija marocaine. CRM (Salesforce ou interne), enquêtes et rappels : extensions YVARS.',
} as const;

export const grcPageEn = {
  meta: {
    title: 'YVARS · CRC voice agent — Darija, French, your CRM',
    description:
      'YVARS understands and speaks Moroccan Darija. CRC voice agent: NPS/CSAT, post-complaint follow-up, write-back to your CRM (Salesforce or in-house). Live transcript. Request a demo.',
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
  liveTitle: 'Already live.',
  liveIntro: enC.liveIntro,
  liveItems: enC.liveItems,
  neverLine: enC.neverLine,
  darijaLine: enC.darijaLine,
  hero: {
    eyebrow: 'For CRCs and quality teams',
    lines: ['Darija understood.', 'Follow-up after a complaint.', 'Back into the CRM.'],
    subtitle:
      'A voice agent for customer satisfaction: NPS/CSAT surveys, post-complaint follow-up, write-back to your CRM — Salesforce or in-house.',
    languages: `${enC.darijaLine} — as well as French and English.`,
    cta: enC.cta,
    secondary: enC.ctaSecondary,
    card: {
      eyebrow: enC.labels.illustration,
      liveChip: 'Call in progress',
      title: 'CRC session · Darija',
      quote: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
      quoteCaption: 'Greeting — Darija in Arabic script, not Arabizi.',
      transcriptLabel: 'Live transcript · per session',
    },
  },
  problem: {
    eyebrow: 'The problem',
    title: 'Hold time, bilingual callers, cases that never land in the CRM.',
    subtitle:
      'CRC and quality leads: banks, telcos, insurers, utilities — Morocco and France. Volume rises; Darija mixes with French; follow-up drops.',
    items: [
      {
        title: 'Volume and peaks',
        body: 'Balances, bills, surveys: too many short contacts. Advisors spend time there that sensitive cases need.',
      },
      {
        title: 'Wait times',
        body: 'A long queue is a hang-up — and a customer who returns angrier.',
      },
      {
        title: 'Darija and French',
        body: 'Callers start in French, continue in Darija. A monolingual script breaks the call. YVARS understands both.',
      },
    ],
    sectorsLabel: 'Sectors in scope',
    sectors: ['Banking', 'Telecoms', 'Insurance', 'Energy & utilities'],
  },
  how: {
    eyebrow: 'How it works',
    title: 'From the call to the CRM.',
    subtitle: 'Live, YVARS extensions, and coming soon — kept apart.',
    steps: [
      {
        kicker: '01',
        title: 'The call arrives',
        body: 'Voice in the browser, or an inbound call. No local MA / FR numbers today — BYO SIP in the meantime.',
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '02',
        title: 'The agent runs the exchange',
        body: `${enC.darijaLine}. Also French and English. Noise cancellation. Clean hang-up. No live human transfer.`,
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '03',
        title: enC.crm.howStep.title,
        body: `${enC.crm.howStep.body} The live transcript is already the record.`,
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
    subtitle: `${enC.darija.crcNote} Examples in Arabic script — not Latin “3lik” or “kifach”.`,
    examples: [
      {
        role: 'Greeting',
        text: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
        caption: 'Opening — Darija in Arabic script',
      },
      {
        role: 'NPS',
        text: 'من 0 لـ 10، شحال توصي بخدمتنا لصحابك؟',
        caption: 'NPS survey — YVARS extension',
      },
      {
        role: 'Appointment',
        text: 'كنعيّط باش نأكّد الموعد ديالك. واش ما زال يناسبك غدا؟',
        caption: 'Appointment reminder — YVARS extension',
      },
      {
        role: 'Close',
        text: 'شكراً ليك. هاد الاستطلاع تسجّل. بسلامة.',
        caption: 'Clean hang-up — no human transfer',
      },
    ],
  },
  useCases: {
    eyebrow: 'CRC use cases',
    title: 'Quality, satisfaction, follow-up.',
    subtitle: 'NPS/CSAT and appointment reminders: YVARS extensions. The rest is coming soon.',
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
    eyebrow: 'Security and compliance',
    title: 'EU hosting. Transcript as the record.',
    subtitle: enC.neverLine,
    items: [
      {
        title: 'EU hosting',
        body: 'App hosted in the EU (GCP Belgium, europe-west1). Not France or Morocco residency.',
      },
      {
        title: 'Transcript, not replay',
        body: enC.soon.recording.body,
      },
      {
        title: 'GDPR',
        body: 'GDPR frame (purposes, minimisation, processors) with your DPO. We are not “GDPR certified”.',
      },
      {
        title: 'CNDP · Morocco',
        body: 'Law 09-08 and CNDP: the frame is set with you. No CNDP certification, no authorisation already granted.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions from CRC directors',
    items: [
      {
        q: 'What is live, and what is an extension?',
        a: 'Live: voice in the browser and on inbound phone; French, English, Moroccan Darija; transcript; clean hang-up; noise cancellation; EU hosting. YVARS extensions: NPS/CSAT, appointment reminders, CRM write-back (Salesforce or in-house). Coming soon: human transfer, outbound campaigns, callbacks, local MA/FR numbers, recording.',
      },
      {
        q: 'Which spoken languages?',
        a: `${enC.darijaLine}, as well as French and English. Darija examples are in Arabic script, not Arabizi.`,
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
        q: 'Are you GDPR or CNDP certified? Do you have France / Morocco residency?',
        a: 'No. App hosting in the EU (GCP Belgium). No GDPR or CNDP certification, no data residency in France or Morocco.',
      },
      {
        q: 'How do we request a demo?',
        a: 'Send the form: queues (NPS/CSAT, follow-up, reminders), languages, and CRM — Salesforce (Task + summary via REST) or in-house (HMAC webhooks / REST API). We schedule a conversation.',
      },
    ],
  },
  contact: {
    eyebrow: 'Demo',
    title: 'See YVARS on your queues.',
    subtitle: `NPS/CSAT, post-complaint follow-up, appointment reminders. ${enC.darijaLine}. ${enC.crm.heroClause}`,
    points: [
      'Your CRC: bank, telco, insurer, utility — Morocco and/or France',
      `Languages: French, English, Darija — ${enC.darijaLine}.`,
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
    'CRC voice agent. YVARS understands and speaks Moroccan Darija. CRM (Salesforce or in-house), surveys and reminders: YVARS extensions.',
} as const;

export const grcPageAr = {
  meta: {
    title: 'YVARS · وكيل صوتي للمراكز — دارجة، فرنسية، نظام CRM لديكم',
    description:
      'YVARS يفهم ويتحدث الدارجة المغربية. وكيل صوتي للمراكز: NPS/CSAT، متابعة بعد شكوى، كتابة في نظام CRM لديكم (Salesforce أو داخلي). تفريغ مباشر. اطلبوا عرضاً توضيحياً.',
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
  liveTitle: 'متاح الآن.',
  liveIntro: arC.liveIntro,
  liveItems: arC.liveItems,
  neverLine: arC.neverLine,
  darijaLine: arC.darijaLine,
  hero: {
    eyebrow: 'لمراكز العلاقة وفرق الجودة',
    lines: ['الدارجة مفهومة.', 'متابعة بعد الشكوى.', 'عودة إلى نظام CRM.'],
    subtitle:
      'وكيل صوتي لرضا العملاء: استبيانات NPS/CSAT، متابعة بعد شكوى، كتابة في نظام CRM لديكم — Salesforce أو أداة داخلية.',
    languages: `${arC.darijaLine} — وكذلك الفرنسية والإنجليزية.`,
    cta: arC.cta,
    secondary: arC.ctaSecondary,
    card: {
      eyebrow: arC.labels.illustration,
      liveChip: 'مكالمة جارية',
      title: 'جلسة المركز · دارجة',
      quote: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
      quoteCaption: 'ترحيب — دارجة بالحرف العربي، لا أرابيزي.',
      transcriptLabel: 'تفريغ مباشر · لكل جلسة',
    },
  },
  problem: {
    eyebrow: 'المشكلة',
    title: 'الانتظار، ثنائية اللغة، والملف الذي لا يصل إلى نظام CRM.',
    subtitle:
      'مدراء المراكز والجودة: بنوك، اتصالات، تأمين، مرافق — في المغرب وفرنسا. يرتفع الحجم؛ تختلط الدارجة بالفرنسية؛ تضيع المتابعة.',
    items: [
      {
        title: 'الحجم والذروات',
        body: 'أرصدة، فواتير، استبيانات: اتصالات قصيرة كثيرة. يصرف المستشارون فيها وقت الحالات الحساسة.',
      },
      {
        title: 'زمن الانتظار',
        body: 'طابور يطول يعني قطع الخط — وزبوناً يعود أكثر انفعالاً.',
      },
      {
        title: 'دارجة وفرنسية',
        body: 'يبدأ الزبون بالفرنسية ويكمل بالدارجة. سكربت أحادي اللغة يكسر العلاقة. YVARS يفهم الاثنتين.',
      },
    ],
    sectorsLabel: 'القطاعات المعنية',
    sectors: ['بنوك', 'اتصالات', 'تأمين', 'طاقة ومرافق'],
  },
  how: {
    eyebrow: 'كيف يعمل',
    title: 'من المكالمة إلى نظام CRM.',
    subtitle: 'مباشر، إضافات YVARS، وقريبًا — دون خلط.',
    steps: [
      {
        kicker: '01',
        title: 'تصل المكالمة',
        body: 'صوت في المتصفح، أو مكالمة واردة. لا أرقام محلية للمغرب / فرنسا اليوم — BYO SIP في الأثناء.',
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '02',
        title: 'الوكيل يدير التبادل',
        body: `${arC.darijaLine}. وكذلك الفرنسية والإنجليزية. إلغاء ضوضاء. إنهاء نظيف. لا تحويل بشري مباشر.`,
        badge: '',
        tone: 'extension' as const,
      },
      {
        kicker: '03',
        title: arC.crm.howStep.title,
        body: `${arC.crm.howStep.body} التفريغ المباشر هو السجل.`,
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
    subtitle: `${arC.darija.crcNote} الأمثلة بالحرف العربي — لا باللاتيني «3lik» أو «kifach».`,
    examples: [
      {
        role: 'ترحيب',
        text: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
        caption: 'افتتاح — دارجة بالحرف العربي',
      },
      {
        role: 'NPS',
        text: 'من 0 لـ 10، شحال توصي بخدمتنا لصحابك؟',
        caption: 'استبيان NPS — إضافة YVARS',
      },
      {
        role: 'موعد',
        text: 'كنعيّط باش نأكّد الموعد ديالك. واش ما زال يناسبك غدا؟',
        caption: 'تذكير موعد — إضافة YVARS',
      },
      {
        role: 'إغلاق',
        text: 'شكراً ليك. هاد الاستطلاع تسجّل. بسلامة.',
        caption: 'إنهاء نظيف — لا تحويل بشري',
      },
    ],
  },
  useCases: {
    eyebrow: 'حالات استخدام المركز',
    title: 'الجودة، الرضا، المتابعة.',
    subtitle: 'NPS/CSAT وتذكير المواعيد: إضافات YVARS. الباقي قريبًا.',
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
    eyebrow: 'الأمان والامتثال',
    title: 'استضافة أوروبية. التفريغ هو السجل.',
    subtitle: arC.neverLine,
    items: [
      {
        title: 'استضافة أوروبية',
        body: 'التطبيق مستضاف في الاتحاد الأوروبي (GCP بلجيكا، europe-west1). ليست إقامة فرنسا أو المغرب.',
      },
      {
        title: 'تفريغ لا إعادة تشغيل',
        body: arC.soon.recording.body,
      },
      {
        title: 'RGPD',
        body: 'إطار RGPD (الغايات، التقليل، المعالِجون) مع مسؤول الحماية لديكم. لسنا «معتمدين RGPD».',
      },
      {
        title: 'CNDP · المغرب',
        body: 'القانون 09-08 وCNDP: يُضبط الإطار معكم. لا شهادة CNDP ولا ترخيص سبق منحه.',
      },
    ],
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'أسئلة مدراء مراكز علاقة الزبناء',
    items: [
      {
        q: 'ما المباشر وما الإضافة؟',
        a: 'مباشر: صوت في المتصفح وعلى الهاتف الوارد؛ فرنسية وإنجليزية ودارجة مغربية؛ تفريغ؛ إنهاء نظيف؛ إلغاء ضوضاء؛ استضافة أوروبية. إضافات YVARS: NPS/CSAT، تذكير مواعيد، كتابة CRM (Salesforce أو داخلي). قريبًا: تحويل بشري، حملات صادرة، إعادة اتصال، أرقام محلية، تسجيل.',
      },
      {
        q: 'ما اللغات المحكية؟',
        a: `${arC.darijaLine}، وكذلك الفرنسية والإنجليزية. أمثلة الدارجة بالحرف العربي، لا أرابيزي.`,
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
        q: 'هل أنتم معتمدون RGPD أو CNDP؟ هل لديكم إقامة فرنسا / المغرب؟',
        a: 'لا. استضافة التطبيق في الاتحاد الأوروبي (GCP بلجيكا). لا شهادة RGPD أو CNDP، ولا إقامة بيانات في فرنسا أو المغرب.',
      },
      {
        q: 'كيف نطلب عرضاً توضيحياً؟',
        a: 'أرسلوا الاستمارة: الخطوط (NPS/CSAT، متابعة، تذكير)، اللغات، ونظام CRM — Salesforce (Task + ملخص عبر REST) أو CRM داخلي (webhooks HMAC / REST API). نضبط حديثاً.',
      },
    ],
  },
  contact: {
    eyebrow: 'عرض توضيحي',
    title: 'شاهدوا YVARS على خطوطكم.',
    subtitle: `NPS/CSAT، متابعة بعد شكوى، تذكير مواعيد. ${arC.darijaLine}. ${arC.crm.heroClause}`,
    points: [
      'مركزكم: بنك، اتصالات، تأمين، مرفق — المغرب و/أو فرنسا',
      `اللغات: فرنسية، إنجليزية، دارجة — ${arC.darijaLine}.`,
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
    'وكيل صوتي للمراكز. YVARS يفهم ويتحدث الدارجة المغربية. نظام CRM (Salesforce أو داخلي)، الاستبيانات والتذكير: إضافات YVARS.',
} as const;
