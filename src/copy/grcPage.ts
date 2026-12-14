import { grcClaims } from './grcClaims';

const frC = grcClaims.fr;
const enC = grcClaims.en;
const arC = grcClaims.ar;

export const grcPageFr = {
  meta: {
    title: 'YVARS · Agent vocal CRC — darija, français, votre CRM',
    description:
      'Agent vocal YVARS pour CRC : conversations dans le navigateur et en appel entrant, en français, anglais et darija marocain (bêta CRC). Transcript live. Programme pilote : enquêtes NPS/CSAT, rappels de RDV, intégration à votre CRM (Salesforce ou CRM interne).',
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
  liveTitle: 'Ce qui est déjà live — sans le pilote.',
  liveIntro: frC.liveIntro,
  liveItems: frC.liveItems,
  neverLine: frC.neverLine,
  hero: {
    eyebrow: 'Agent vocal pour centres de relation client',
    lines: ['Parlez.', 'Dans le navigateur ou au téléphone.', 'Le transcript reste.'],
    subtitle: `${frC.liveIntro} ${frC.crm.heroClause}`,
    languages: 'Français, anglais, darija marocain — darija en bêta pour les CRC.',
    cta: frC.cta,
    secondary: frC.ctaSecondary,
    card: {
      eyebrow: frC.labels.illustration,
      liveChip: 'Appel en cours',
      title: 'Session CRC · darija (bêta)',
      quote: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
      quoteCaption: 'Accueil — darija en alphabet arabe, pas d’arabizi. Bêta CRC.',
      transcriptLabel: 'Transcript live · par session',
    },
  },
  problem: {
    eyebrow: 'Le problème',
    title: 'Les files n’attendent pas que le CRC recrute assez de voix bilingues.',
    subtitle:
      'Directeurs de CRC, responsables service client : banques, télécoms, assureurs, utilities — au Maroc et en France. Le volume monte, l’attente fait raccrocher, et le darija se mêle au français dans le même appel.',
    items: [
      {
        title: 'Volumes et pics',
        body: 'Soldes, factures, suivi de dossier, enquêtes : une large part des contacts est courte et répétitive. Les conseillers y laissent du temps qui manquera aux cas sensibles.',
      },
      {
        title: 'Temps d’attente',
        body: 'Une file trop longue, c’est un raccrochage, un rappel, un client qui revient plus tard plus énervé. L’attente n’est pas un détail d’exploitation.',
      },
      {
        title: 'Darija, français, anglais',
        body: 'Le client commence souvent en français et continue en darija. Un script monolingue casse la relation dès la première minute. En CRC, notre darija est en bêta.',
      },
    ],
    sectorsLabel: 'Secteurs visés',
    sectors: ['Banque', 'Télécoms', 'Assurance', 'Énergie & utilities'],
  },
  how: {
    eyebrow: 'Comment ça marche',
    title: 'De la voix au transcript — le reste est un pilote.',
    subtitle:
      'Ce qui est live, et ce qui est programme pilote ou bientôt, sans les mélanger.',
    steps: [
      {
        kicker: '01',
        title: 'L’appel arrive',
        body: 'Conversation vocale dans le navigateur, ou appel téléphonique entrant. Pas de numéros locaux MA / FR aujourd’hui — le pilote s’appuie sur BYO SIP.',
        badge: '',
        tone: 'pilot' as const,
      },
      {
        kicker: '02',
        title: 'L’agent conduit l’échange',
        body: 'Français, anglais, ou darija marocain (bêta CRC). Réduction de bruit sur le téléphone. L’agent clôt l’appel proprement. Pas de transfert humain live.',
        badge: frC.darija.badge,
        tone: 'beta' as const,
      },
      {
        kicker: '03',
        title: frC.crm.howStep.title,
        body: `${frC.crm.howStep.body} La transcription live est déjà stockée par session : c’est le record, pas un enregistrement.`,
        badge: frC.crm.badge,
        tone: 'pilot' as const,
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
    title: 'Le darija n’est pas de l’arabe littéral, ni de l’arabizi.',
    subtitle: `${frC.darija.crcNote} Les exemples ci-dessous sont écrits en alphabet arabe — pas en latin « 3lik » ou « kifach ».`,
    examples: [
      {
        role: 'Accueil',
        text: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
        caption: 'Ouverture — darija bêta CRC',
      },
      {
        role: 'NPS',
        text: 'من 0 لـ 10، شحال توصي بخدمتنا لصحابك؟',
        caption: 'Enquête NPS — offre du programme pilote',
      },
      {
        role: 'RDV',
        text: 'كنعيّط باش نأكّد الموعد ديالك. واش ما زال يناسبك غدا؟',
        caption: 'Rappel de rendez-vous — programme pilote, pas live',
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
    title: 'Le pilote d’abord, la feuille de route ensuite.',
    subtitle:
      'Offre du programme pilote : enquêtes de satisfaction et rappels de rendez-vous. Le reste est bientôt — jamais présenté comme live.',
    items: [
      {
        status: 'pilot' as const,
        title: frC.soon.surveys.title,
        description: frC.soon.surveys.body,
        chips: ['NPS', 'CSAT', frC.labels.pilot],
      },
      {
        status: 'pilot' as const,
        title: frC.soon.reminders.title,
        description: frC.soon.reminders.body,
        chips: ['RDV', 'Confirm / reporter', frC.labels.pilot],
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
    title: 'Hébergement UE, transcript comme record — sans certificats inventés.',
    subtitle: frC.neverLine,
    items: [
      {
        title: 'Hébergement UE',
        body: 'L’application est hébergée dans l’UE (GCP Belgique, europe-west1). Ce n’est pas une résidence des données en France ou au Maroc, et nous ne la revendiquons pas.',
      },
      {
        title: 'Transcript, pas replay',
        body: frC.soon.recording.body,
      },
      {
        title: 'RGPD',
        body: 'Nous travaillons dans le cadre du RGPD (finalités, minimisation, sous-traitance) avec votre DPO. Nous ne sommes pas « certifiés RGPD ».',
      },
      {
        title: 'CNDP · Maroc',
        body: 'Loi 09-08 et CNDP : le cadre (déclaration, transferts) se précise avec vous en pilote. Nous ne prétendons pas à une certification CNDP ni à une autorisation déjà délivrée.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions de directeurs de CRC',
    items: [
      {
        q: 'Qu’est-ce qui est live, et qu’est-ce qui est pilote ?',
        a: 'Live : voix dans le navigateur et en appel entrant ; français, anglais, darija marocain ; transcript par session ; fin d’appel propre ; réduction de bruit ; hébergement UE (GCP Belgique). Programme pilote : enquêtes NPS/CSAT, rappels de RDV, intégration à votre CRM (Salesforce ou CRM interne). Bientôt : transfert humain, campagnes sortantes, callbacks, numéros locaux MA/FR, enregistrement.',
      },
      {
        q: 'Quelles langues à l’oral ?',
        a: 'Français, anglais et darija marocain. Les exemples darija sont en alphabet arabe, pas en arabizi. En CRC, le darija est en bêta : ce n’est pas un agent de grade production.',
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
        a: 'Non. Hébergement applicatif dans l’UE (GCP Belgique). Pas de certification RGPD ou CNDP affichée, pas de résidence des données en France ou au Maroc. Le cadre se cale avec votre DPO / RSSI avant un pilote.',
      },
      {
        q: 'Comment rejoindre le programme pilote ?',
        a: 'C’est un pilote payant, cadré sur vos files (NPS/CSAT ou rappels de RDV), vos langues, et votre CRM — Salesforce (Task + synthèse via REST) ou un CRM interne (webhooks HMAC / API REST). Envoyez le formulaire : nous calons un échange.',
      },
    ],
  },
  contact: {
    eyebrow: 'Programme pilote CRC',
    title: 'Rejoindre un pilote payant, sur vos files réelles.',
    subtitle: `NPS/CSAT ou rappels de rendez-vous, en français d’abord, darija en bêta. ${frC.crm.heroClause}`,
    points: [
      'Votre CRC : banque, télécom, assurance, utility — Maroc et/ou France',
      'Langues des files : français, anglais, darija (bêta CRC)',
      frC.crm.contactHint,
    ],
    name: 'Nom',
    email: 'Email',
    org: 'Organisation / CRC',
    message: 'Message',
    submit: frC.cta,
    sending: 'Ouverture de votre client email…',
    sent: 'Votre client email s’ouvre avec le message préparé.',
    subject: 'Programme pilote YVARS · CRC / GRC',
    privacy: 'Aucun compte à créer. Votre message s’ouvre dans votre client email.',
  },
  footerBlurb:
    'Agent vocal CRC : voix live (navigateur, appel entrant), transcript. Votre CRM (Salesforce ou interne), enquêtes et rappels : programme pilote. Darija CRC : bêta.',
} as const;

export const grcPageEn = {
  meta: {
    title: 'YVARS · CRC voice agent — Darija, French, your CRM',
    description:
      'YVARS voice agent for CRCs: browser and inbound-phone conversations in French, English and Moroccan Darija (CRC beta). Live transcript. Pilot: NPS/CSAT surveys, appointment reminders, your CRM (Salesforce or in-house).',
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
  liveTitle: 'What is already live — without the pilot.',
  liveIntro: enC.liveIntro,
  liveItems: enC.liveItems,
  neverLine: enC.neverLine,
  hero: {
    eyebrow: 'Voice agent for customer relationship centers',
    lines: ['Speak.', 'In the browser or on the phone.', 'The transcript stays.'],
    subtitle: `${enC.liveIntro} ${enC.crm.heroClause}`,
    languages: 'French, English, Moroccan Darija — Darija is beta for CRCs.',
    cta: enC.cta,
    secondary: enC.ctaSecondary,
    card: {
      eyebrow: enC.labels.illustration,
      liveChip: 'Call in progress',
      title: 'CRC session · Darija (beta)',
      quote: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
      quoteCaption: 'Greeting — Darija in Arabic script, not Arabizi. CRC beta.',
      transcriptLabel: 'Live transcript · per session',
    },
  },
  problem: {
    eyebrow: 'The problem',
    title: 'Queues will not wait until the CRC hires enough bilingual voices.',
    subtitle:
      'CRC directors and customer-service heads: banks, telcos, insurers, utilities — in Morocco and France. Volume rises, hold time makes people hang up, and Darija mixes with French in the same call.',
    items: [
      {
        title: 'Volume and peaks',
        body: 'Balances, bills, case follow-up, surveys: a large share of contacts is short and repetitive. Advisors spend time there that will be missing on sensitive cases.',
      },
      {
        title: 'Wait times',
        body: 'A queue that runs long is a hang-up, a callback, a customer who returns later and angrier. Hold time is not an operations footnote.',
      },
      {
        title: 'Darija, French, English',
        body: 'Callers often start in French and continue in Darija. A monolingual script breaks the relationship in the first minute. In a CRC, our Darija is beta.',
      },
    ],
    sectorsLabel: 'Sectors in scope',
    sectors: ['Banking', 'Telecoms', 'Insurance', 'Energy & utilities'],
  },
  how: {
    eyebrow: 'How it works',
    title: 'From voice to transcript — the rest is a pilot.',
    subtitle: 'What is live, and what is a pilot or coming soon, kept apart.',
    steps: [
      {
        kicker: '01',
        title: 'The call arrives',
        body: 'A voice conversation in the browser, or an inbound phone call. No local MA / FR numbers today — the pilot uses BYO SIP.',
        badge: '',
        tone: 'pilot' as const,
      },
      {
        kicker: '02',
        title: 'The agent runs the exchange',
        body: 'French, English, or Moroccan Darija (CRC beta). Noise cancellation on the phone. The agent ends the call cleanly. No live human transfer.',
        badge: enC.darija.badge,
        tone: 'beta' as const,
      },
      {
        kicker: '03',
        title: enC.crm.howStep.title,
        body: `${enC.crm.howStep.body} The live transcript is already stored per session: that is the record, not a recording.`,
        badge: enC.crm.badge,
        tone: 'pilot' as const,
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
    title: 'Darija is not Modern Standard Arabic, and it is not Arabizi.',
    subtitle: `${enC.darija.crcNote} Examples below are written in Arabic script — not Latin “3lik” or “kifach”.`,
    examples: [
      {
        role: 'Greeting',
        text: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
        caption: 'Opening — Darija CRC beta',
      },
      {
        role: 'NPS',
        text: 'من 0 لـ 10، شحال توصي بخدمتنا لصحابك؟',
        caption: 'NPS survey — pilot programme offer',
      },
      {
        role: 'Appointment',
        text: 'كنعيّط باش نأكّد الموعد ديالك. واش ما زال يناسبك غدا؟',
        caption: 'Appointment reminder — pilot, not live',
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
    title: 'The pilot first, the roadmap after.',
    subtitle:
      'Pilot offer: satisfaction surveys and appointment reminders. Everything else is coming soon — never presented as live.',
    items: [
      {
        status: 'pilot' as const,
        title: enC.soon.surveys.title,
        description: enC.soon.surveys.body,
        chips: ['NPS', 'CSAT', enC.labels.pilot],
      },
      {
        status: 'pilot' as const,
        title: enC.soon.reminders.title,
        description: enC.soon.reminders.body,
        chips: ['Appointment', 'Confirm / reschedule', enC.labels.pilot],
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
    title: 'EU hosting, transcript as the record — no invented certificates.',
    subtitle: enC.neverLine,
    items: [
      {
        title: 'EU hosting',
        body: 'The app is hosted in the EU (GCP Belgium, europe-west1). This is not data residency in France or Morocco, and we do not claim it.',
      },
      {
        title: 'Transcript, not replay',
        body: enC.soon.recording.body,
      },
      {
        title: 'GDPR',
        body: 'We work within the GDPR frame (purposes, minimisation, processors) with your DPO. We are not “GDPR certified”.',
      },
      {
        title: 'CNDP · Morocco',
        body: 'Law 09-08 and CNDP: filings and transfers are specified with you in the pilot. We do not claim a CNDP certification or an authorisation already granted.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions from CRC directors',
    items: [
      {
        q: 'What is live, and what is a pilot?',
        a: 'Live: voice in the browser and on inbound phone; French, English, Moroccan Darija; transcript per session; clean hang-up; noise cancellation; EU hosting (GCP Belgium). Pilot: NPS/CSAT surveys, appointment reminders, your CRM (Salesforce or in-house). Coming soon: human transfer, outbound campaigns, callbacks, local MA/FR numbers, recording.',
      },
      {
        q: 'Which spoken languages?',
        a: 'French, English and Moroccan Darija. Darija examples are in Arabic script, not Arabizi. In a CRC, Darija is beta: not a production-grade agent.',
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
        a: 'No. App hosting in the EU (GCP Belgium). No GDPR or CNDP certification on display, no data residency in France or Morocco. The frame is set with your DPO / CISO before a pilot.',
      },
      {
        q: 'How do we join the pilot programme?',
        a: 'It is a paid pilot, scoped on your queues (NPS/CSAT or appointment reminders), your languages, and your CRM — Salesforce (Task + summary via REST) or an in-house CRM (HMAC webhooks / REST API). Send the form and we schedule a conversation.',
      },
    ],
  },
  contact: {
    eyebrow: 'CRC pilot programme',
    title: 'Join a paid pilot, on your real queues.',
    subtitle: `NPS/CSAT or appointment reminders, French first, Darija in beta. ${enC.crm.heroClause}`,
    points: [
      'Your CRC: bank, telco, insurer, utility — Morocco and/or France',
      'Queue languages: French, English, Darija (CRC beta)',
      enC.crm.contactHint,
    ],
    name: 'Name',
    email: 'Email',
    org: 'Organisation / CRC',
    message: 'Message',
    submit: enC.cta,
    sending: 'Opening your email client…',
    sent: 'Your email client opens with the message ready.',
    subject: 'YVARS paid pilot · CRC / GRC',
    privacy: 'No account to create. Your message opens in your email client.',
  },
  footerBlurb:
    'CRC voice agent: live voice (browser, inbound phone), transcript. Your CRM (Salesforce or in-house), surveys and reminders: pilot. CRC Darija: beta.',
} as const;

export const grcPageAr = {
  meta: {
    title: 'YVARS · وكيل صوتي للمراكز — دارجة، فرنسية، نظام CRM لديكم',
    description:
      'وكيل YVARS الصوتي لمراكز علاقة الزبناء: محادثات في المتصفح وعلى الهاتف الوارد بالفرنسية والإنجليزية والدارجة المغربية (تجريبي للمركز). تفريغ مباشر. برنامج تجريبي: NPS/CSAT، تذكير مواعيد، التكامل مع نظام CRM لديكم (Salesforce أو CRM داخلي).',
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
  liveTitle: 'ما هو مباشر اليوم — دون التجريب.',
  liveIntro: arC.liveIntro,
  liveItems: arC.liveItems,
  neverLine: arC.neverLine,
  hero: {
    eyebrow: 'وكيل صوتي لمراكز علاقة الزبناء',
    lines: ['تكلّموا.', 'في المتصفح أو على الهاتف.', 'التفريغ يبقى.'],
    subtitle: `${arC.liveIntro} ${arC.crm.heroClause}`,
    languages: 'الفرنسية والإنجليزية والدارجة المغربية — الدارجة تجريبية للمراكز.',
    cta: arC.cta,
    secondary: arC.ctaSecondary,
    card: {
      eyebrow: arC.labels.illustration,
      liveChip: 'مكالمة جارية',
      title: 'جلسة المركز · دارجة (تجريبي)',
      quote: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
      quoteCaption: 'ترحيب — دارجة بالحرف العربي، لا أرابيزي. تجريبي للمركز.',
      transcriptLabel: 'تفريغ مباشر · لكل جلسة',
    },
  },
  problem: {
    eyebrow: 'المشكلة',
    title: 'الطوابير لا تنتظر حتى يوظّف المركز أصواتًا ثنائية اللغة كافية.',
    subtitle:
      'مدراء مراكز علاقة الزبناء ومسؤولو خدمة العملاء: بنوك، اتصالات، تأمين، مرافق — في المغرب وفرنسا. يرتفع الحجم، والانتظار يدفع إلى قطع الخط، وتختلط الدارجة بالفرنسية في المكالمة نفسها.',
    items: [
      {
        title: 'الحجم والذروات',
        body: 'أرصدة، فواتير، متابعة ملف، استبيانات: جزء كبير من الاتصالات قصير ومتكرر. يصرف المستشارون فيه وقتًا سينقص في الحالات الحساسة.',
      },
      {
        title: 'زمن الانتظار',
        body: 'طابور يطول يعني قطعًا، وإعادة اتصال، وزبونًا يعود أكثر انفعالًا. الانتظار ليس هامش تشغيل.',
      },
      {
        title: 'دارجة، فرنسية، إنجليزية',
        body: 'يبدأ الزبون غالبًا بالفرنسية ويكمل بالدارجة. سكربت أحادي اللغة يكسر العلاقة من الدقيقة الأولى. في المركز، دارجتنا تجريبية.',
      },
    ],
    sectorsLabel: 'القطاعات المعنية',
    sectors: ['بنوك', 'اتصالات', 'تأمين', 'طاقة ومرافق'],
  },
  how: {
    eyebrow: 'كيف يعمل',
    title: 'من الصوت إلى التفريغ — والباقي تجريب.',
    subtitle: 'ما هو مباشر، وما هو برنامج تجريبي أو قريب، دون خلط.',
    steps: [
      {
        kicker: '01',
        title: 'تصل المكالمة',
        body: 'محادثة صوتية في المتصفح، أو مكالمة هاتفية واردة. لا أرقام محلية للمغرب / فرنسا اليوم — التجريب يعتمد BYO SIP.',
        badge: '',
        tone: 'pilot' as const,
      },
      {
        kicker: '02',
        title: 'الوكيل يدير التبادل',
        body: 'فرنسية أو إنجليزية أو دارجة مغربية (تجريبي للمركز). إلغاء ضوضاء على الهاتف. ينهي الوكيل المكالمة نظيفًا. لا تحويل بشري مباشر.',
        badge: arC.darija.badge,
        tone: 'beta' as const,
      },
      {
        kicker: '03',
        title: arC.crm.howStep.title,
        body: `${arC.crm.howStep.body} التفريغ المباشر يُحفظ لكل جلسة: هذا هو السجل، لا تسجيل صوتي.`,
        badge: arC.crm.badge,
        tone: 'pilot' as const,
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
    title: 'الدارجة ليست فصحى، وليست أرابيزي.',
    subtitle: `${arC.darija.crcNote} الأمثلة أدناه مكتوبة بالحرف العربي — لا باللاتيني «3lik» أو «kifach».`,
    examples: [
      {
        role: 'ترحيب',
        text: 'السلام عليكم، أنا الوكيل الصوتي ديال المركز. كيفاش نقدر نعاونك؟',
        caption: 'افتتاح — دارجة تجريبية للمركز',
      },
      {
        role: 'NPS',
        text: 'من 0 لـ 10، شحال توصي بخدمتنا لصحابك؟',
        caption: 'استبيان NPS — عرض البرنامج التجريبي',
      },
      {
        role: 'موعد',
        text: 'كنعيّط باش نأكّد الموعد ديالك. واش ما زال يناسبك غدا؟',
        caption: 'تذكير موعد — تجريبي، ليس مباشرًا',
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
    title: 'التجريب أولًا، ثم الخارطة.',
    subtitle:
      'عرض البرنامج التجريبي: استبيانات رضا وتذكير مواعيد. الباقي قريبًا — لا يُعرض كأنه مباشر.',
    items: [
      {
        status: 'pilot' as const,
        title: arC.soon.surveys.title,
        description: arC.soon.surveys.body,
        chips: ['NPS', 'CSAT', arC.labels.pilot],
      },
      {
        status: 'pilot' as const,
        title: arC.soon.reminders.title,
        description: arC.soon.reminders.body,
        chips: ['موعد', 'تأكيد / تأجيل', arC.labels.pilot],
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
    title: 'استضافة أوروبية، التفريغ هو السجل — بلا شهادات مخترعة.',
    subtitle: arC.neverLine,
    items: [
      {
        title: 'استضافة أوروبية',
        body: 'التطبيق مُستضاف في الاتحاد الأوروبي (GCP بلجيكا، europe-west1). ليست إقامة بيانات في فرنسا أو المغرب، ولا ندّعيها.',
      },
      {
        title: 'تفريغ لا إعادة تشغيل',
        body: arC.soon.recording.body,
      },
      {
        title: 'RGPD',
        body: 'نعمل في إطار RGPD (الغايات، التقليل، المعالِجون) مع مسؤول الحماية لديكم. لسنا «معتمدين RGPD».',
      },
      {
        title: 'CNDP · المغرب',
        body: 'القانون 09-08 وCNDP: تُحدَّد الشكليات والتحويلات معكم في التجريب. لا ندّعي شهادة CNDP ولا ترخيصًا سبق منحه.',
      },
    ],
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'أسئلة مدراء مراكز علاقة الزبناء',
    items: [
      {
        q: 'ما المباشر وما التجريبي؟',
        a: 'مباشر: صوت في المتصفح وعلى الهاتف الوارد؛ فرنسية وإنجليزية ودارجة مغربية؛ تفريغ لكل جلسة؛ إنهاء نظيف؛ إلغاء ضوضاء؛ استضافة أوروبية (GCP بلجيكا). تجريبي: NPS/CSAT، تذكير مواعيد، التكامل مع نظام CRM لديكم (Salesforce أو CRM داخلي). قريبًا: تحويل بشري، حملات صادرة، إعادة اتصال، أرقام محلية، تسجيل.',
      },
      {
        q: 'ما اللغات المحكية؟',
        a: 'الفرنسية والإنجليزية والدارجة المغربية. أمثلة الدارجة بالحرف العربي، لا أرابيزي. في المركز، الدارجة تجريبية: ليست وكيل إنتاج.',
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
        a: 'لا. استضافة التطبيق في الاتحاد الأوروبي (GCP بلجيكا). لا شهادة RGPD أو CNDP معروضة، ولا إقامة بيانات في فرنسا أو المغرب. يُضبط الإطار مع مسؤول الحماية قبل التجريب.',
      },
      {
        q: 'كيف ننضم إلى البرنامج التجريبي؟',
        a: 'تجريب مدفوع، على خطوطكم (NPS/CSAT أو تذكير مواعيد)، ولغاتكم، ونظام CRM لديكم — Salesforce (Task + ملخص عبر REST) أو CRM داخلي (webhooks HMAC / REST API). أرسلوا الاستمارة لنضبط حديثًا.',
      },
    ],
  },
  contact: {
    eyebrow: 'برنامج تجريبي للمركز',
    title: 'انضموا إلى تجريب مدفوع، على خطوطكم الفعلية.',
    subtitle: `NPS/CSAT أو تذكير مواعيد، الفرنسية أولًا، الدارجة تجريبية. ${arC.crm.heroClause}`,
    points: [
      'مركزكم: بنك، اتصالات، تأمين، مرفق — المغرب و/أو فرنسا',
      'لغات الخطوط: فرنسية، إنجليزية، دارجة (تجريبي للمركز)',
      arC.crm.contactHint,
    ],
    name: 'الاسم',
    email: 'البريد',
    org: 'المنظمة / المركز',
    message: 'الرسالة',
    submit: arC.cta,
    sending: 'فتح برنامج البريد…',
    sent: 'يُفتح برنامج البريد والرسالة جاهزة.',
    subject: 'برنامج تجريبي YVARS · CRC / GRC',
    privacy: 'لا حساب للإنشاء. تُفتح رسالتكم في برنامج البريد.',
  },
  footerBlurb:
    'وكيل صوتي للمراكز: صوت مباشر (متصفح، هاتف وارد)، تفريغ. نظام CRM لديكم (Salesforce أو داخلي)، الاستبيانات والتذكير: تجريبي. دارجة المركز: تجريبي.',
} as const;
