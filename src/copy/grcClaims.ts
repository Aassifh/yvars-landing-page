/**
 * Isolated CRC / GRC claims. Edit this file when status changes.
 *
 * LIVE (safe to present as available):
 *   - Voice in the browser and by inbound phone
 *   - French, English, Moroccan Darija (understands and speaks)
 *   - Live transcript stored per session (the transcript is the record)
 *   - Agent ends the call cleanly
 *   - Noise cancellation on phone calls
 *
 * EXTENSIONS YVARS (not presented as the default live product):
 *   - Result written into Salesforce or the CRC’s own CRM
 *   - NPS/CSAT surveys
 *   - Appointment reminders
 *
 * BIENTÔT / COMING SOON:
 *   - Outbound campaigns, callbacks
 *   - Moroccan or French local numbers
 *   - Transfer to a human agent
 *   - Call recording / replay
 *   - Inbound FAQ with a knowledge base
 *
 * NEVER CLAIM (keep out of the page):
 *   certified Salesforce app, Dynamics, Zendesk, HubSpot, SAP,
 *   GDPR/CNDP certified. Do not discuss where the product runs.
 */

export const grcClaims = {
  fr: {
    labels: {
      soon: 'Bientôt',
      extension: 'Extension YVARS',
      extensions: 'Extensions YVARS',
      illustration: 'Illustration',
    },
    cta: 'Demander une démo',
    ctaSecondary: 'Voir le fonctionnement',
    darijaLine: 'YVARS comprend et parle la darija marocaine',
    neverLine:
      'Hors périmètre : app Salesforce certifiée, Dynamics, Zendesk, HubSpot, SAP. Pas de certification RGPD ou CNDP.',
    liveIntro:
      'Voix dans le navigateur ou en appel entrant. Transcript par session. Fin d’appel propre. Réduction de bruit.',
    liveItems: [
      {
        title: 'YVARS comprend et parle la darija marocaine',
        body: 'Aussi le français et l’anglais, dans le même appel.',
      },
      {
        title: 'Navigateur et téléphone',
        body: 'Conversation vocale dans le navigateur, ou appel entrant.',
      },
      {
        title: 'Transcript live',
        body: 'Conservé par session. C’est le dossier. Pas d’enregistrement audio pour l’instant.',
      },
      {
        title: 'Fin d’appel',
        body: 'L’agent clôt l’appel proprement.',
      },
      {
        title: 'Réduction de bruit',
        body: 'Sur les appels téléphoniques.',
      },
    ],
    darija: {
      badge: '',
      crcNote:
        'YVARS comprend et parle la darija marocaine. Aussi le français et l’anglais.',
    },
    crm: {
      productName: 'votre CRM (Salesforce ou CRM interne)',
      badge: 'Extension YVARS',
      statusPhrase: 'extension YVARS',
      heroClause:
        'L’écriture dans Salesforce ou dans votre CRM interne est une extension YVARS.',
      howStep: {
        title: 'Retour dans votre CRM',
        body: 'Score, résumé, relance à faire : écrits dans Salesforce ou dans le CRM interne du centre. Extension YVARS.',
      },
      section: {
        eyebrow: 'Extensions YVARS',
        title: 'Le dossier revient dans votre CRM',
        subtitle: 'Salesforce, ou le CRM que vous avez déjà en interne.',
        disclaimer:
          'Extension YVARS. Cartes d’exemple, pas un compte client. Hors périmètre : Dynamics, Zendesk, HubSpot, SAP, app Salesforce certifiée.',
      },
      salesforce: {
        title: 'Salesforce',
        body: 'Après l’appel, le score et le résumé s’écrivent sur la fiche client.',
        items: [
          {
            title: 'Fiche client',
            body: 'Le transcript existe déjà. L’écriture dans Salesforce est l’extension.',
          },
          {
            title: 'Ce que l’équipe récupère',
            body: 'Score NPS/CSAT, résumé de l’appel, relance à faire.',
          },
        ],
      },
      inhouse: {
        title: 'CRM interne',
        body: 'Même résultat dans le CRM que vous avez déjà en interne.',
        items: [
          {
            title: 'Résultat d’appel',
            body: 'Synthèse, score NPS/CSAT, relance à faire.',
          },
          {
            title: 'Côté centre',
            body: 'L’équipe voit le dossier à jour. Elle peut aussi lancer un appel depuis son outil.',
          },
        ],
      },
      faq: {
        q: 'Vous ne marchez qu’avec Salesforce ?',
        a: 'Non. Salesforce ou le CRM interne du centre. Extension YVARS. Hors périmètre : Dynamics, Zendesk, HubSpot, SAP.',
      },
      faqSalesforce: {
        q: 'C’est une app Salesforce certifiée ?',
        a: 'Non. YVARS écrit le résultat dans Salesforce. Ce n’est pas une app Salesforce certifiée.',
      },
      contactHint:
        'Votre CRM : Salesforce ou interne. L’écriture est une extension YVARS.',
      cardLogTitle: 'Dans le CRM',
      cardLogCaption: 'Maquette. Extension YVARS, pas un compte client.',
      cardLogItems: [
        { label: 'Salesforce', value: 'Score et résumé sur la fiche' },
        { label: 'CRM interne', value: 'Même écriture, relances signalées' },
      ],
    },
    soon: {
      handoff: {
        badge: 'Bientôt',
        title: 'Transfert vers un conseiller',
        body: 'Bientôt. Aujourd’hui l’agent clôt l’appel. Le dossier se traite ensuite.',
      },
      outbound: {
        badge: 'Bientôt',
        title: 'Campagnes sortantes',
        body: 'Bientôt. Hors des extensions actuelles (enquêtes et rappels de RDV).',
      },
      callbacks: {
        badge: 'Bientôt',
        title: 'Rappels automatiques',
        body: 'Bientôt. Pas une file de rappel live.',
      },
      reminders: {
        badge: 'Extension YVARS',
        title: 'Rappels de rendez-vous',
        body: 'Extension YVARS. Confirmer ou reporter un RDV, en darija, français ou anglais.',
      },
      surveys: {
        badge: 'Extension YVARS',
        title: 'Enquêtes de satisfaction (NPS / CSAT)',
        body: 'Extension YVARS. Un script court, un score, un commentaire optionnel, puis clôture.',
      },
      inbound: {
        badge: 'Bientôt',
        title: 'Triage et FAQ entrants',
        body: 'Bientôt. L’appel entrant existe déjà. Une FAQ avec base de connaissance n’est pas l’offre actuelle.',
      },
      localNumbers: {
        badge: 'Bientôt',
        title: 'Numéros locaux MA / FR',
        body: 'Bientôt. Pas de numéros locaux marocains ou français pour l’instant.',
      },
      recording: {
        badge: 'Bientôt',
        title: 'Enregistrement et replay',
        body: 'Pas live. Le transcript est le dossier. Pas d’enregistrement audio pour l’instant.',
      },
    },
  },
  en: {
    labels: {
      soon: 'Coming soon',
      extension: 'YVARS extension',
      extensions: 'YVARS extensions',
      illustration: 'Illustration',
    },
    cta: 'Request a demo',
    ctaSecondary: 'See how it works',
    darijaLine: 'YVARS understands and speaks Moroccan Darija',
    neverLine:
      'Out of scope: certified Salesforce app, Dynamics, Zendesk, HubSpot, SAP. No GDPR or CNDP certification.',
    liveIntro:
      'Voice in the browser or on an inbound call. Transcript per session. Clean hang-up. Noise cancellation.',
    liveItems: [
      {
        title: 'YVARS understands and speaks Moroccan Darija',
        body: 'Also French and English, in the same call.',
      },
      {
        title: 'Browser and phone',
        body: 'Voice in the browser, or an inbound call.',
      },
      {
        title: 'Live transcript',
        body: 'Kept per session. That is the record. No audio recording for now.',
      },
      {
        title: 'Clean hang-up',
        body: 'The agent ends the call cleanly.',
      },
      {
        title: 'Noise cancellation',
        body: 'On phone calls.',
      },
    ],
    darija: {
      badge: '',
      crcNote:
        'YVARS understands and speaks Moroccan Darija. Also French and English.',
    },
    crm: {
      productName: 'your CRM (Salesforce or in-house)',
      badge: 'YVARS extension',
      statusPhrase: 'YVARS extension',
      heroClause:
        'Writing into Salesforce or your in-house CRM is a YVARS extension.',
      howStep: {
        title: 'Back into your CRM',
        body: 'Score, summary, follow-up flag: written into Salesforce or the centre’s own CRM. YVARS extension.',
      },
      section: {
        eyebrow: 'YVARS extensions',
        title: 'The case lands back in your CRM',
        subtitle: 'Salesforce, or the CRM you already run.',
        disclaimer:
          'YVARS extension. Sample cards, not a customer account. Out of scope: Dynamics, Zendesk, HubSpot, SAP, certified Salesforce app.',
      },
      salesforce: {
        title: 'Salesforce',
        body: 'After the call, the score and the summary land on the customer record.',
        items: [
          {
            title: 'Customer record',
            body: 'The live transcript already exists. Writing into Salesforce is the extension.',
          },
          {
            title: 'What the team gets',
            body: 'NPS/CSAT score, call summary, follow-up to do.',
          },
        ],
      },
      inhouse: {
        title: 'In-house CRM',
        body: 'The same result in the CRM you already have.',
        items: [
          {
            title: 'Call result',
            body: 'Summary, NPS/CSAT score, follow-up to do.',
          },
          {
            title: 'For the centre',
            body: 'The team sees an updated case. They can also start a call from their tool.',
          },
        ],
      },
      faq: {
        q: 'Do you only work with Salesforce?',
        a: 'No. Salesforce or the centre’s own CRM. YVARS extension. Out of scope: Dynamics, Zendesk, HubSpot, SAP.',
      },
      faqSalesforce: {
        q: 'Is this a certified Salesforce app?',
        a: 'No. YVARS writes the result into Salesforce. It is not a certified Salesforce app.',
      },
      contactHint:
        'Your CRM: Salesforce or in-house. Writing into the CRM is a YVARS extension.',
      cardLogTitle: 'In the CRM',
      cardLogCaption: 'Mock-up. YVARS extension, not a customer account.',
      cardLogItems: [
        { label: 'Salesforce', value: 'Score and summary on the record' },
        { label: 'In-house CRM', value: 'Same write, follow-ups flagged' },
      ],
    },
    soon: {
      handoff: {
        badge: 'Coming soon',
        title: 'Transfer to an advisor',
        body: 'Coming soon. Today the agent ends the call. The case is handled afterwards.',
      },
      outbound: {
        badge: 'Coming soon',
        title: 'Outbound campaigns',
        body: 'Coming soon. Outside current extensions (surveys and appointment reminders).',
      },
      callbacks: {
        badge: 'Coming soon',
        title: 'Automatic callbacks',
        body: 'Coming soon. Not a live callback queue.',
      },
      reminders: {
        badge: 'YVARS extension',
        title: 'Appointment reminders',
        body: 'YVARS extension. Confirm or reschedule an appointment, in Darija, French or English.',
      },
      surveys: {
        badge: 'YVARS extension',
        title: 'Satisfaction surveys (NPS / CSAT)',
        body: 'YVARS extension. A short script, a score, an optional comment, then the call ends.',
      },
      inbound: {
        badge: 'Coming soon',
        title: 'Inbound triage and FAQ',
        body: 'Coming soon. Inbound calling already exists. A FAQ with a knowledge base is not the current offer.',
      },
      localNumbers: {
        badge: 'Coming soon',
        title: 'Local MA / FR numbers',
        body: 'Coming soon. No Moroccan or French local numbers for now.',
      },
      recording: {
        badge: 'Coming soon',
        title: 'Recording and replay',
        body: 'Not live. The transcript is the record. No audio recording for now.',
      },
    },
  },
  ar: {
    labels: {
      soon: 'قريبًا',
      extension: 'إضافة YVARS',
      extensions: 'إضافات YVARS',
      illustration: 'توضيح',
    },
    cta: 'اطلب عرضاً توضيحياً',
    ctaSecondary: 'شاهدوا كيف يعمل',
    darijaLine: 'YVARS يفهم ويتحدث الدارجة المغربية',
    neverLine:
      'خارج النطاق: تطبيق Salesforce معتمد، Dynamics، Zendesk، HubSpot، SAP. لا شهادة RGPD أو CNDP.',
    liveIntro:
      'صوت في المتصفح أو مكالمة واردة. تفريغ لكل جلسة. إنهاء نظيف. إلغاء ضوضاء.',
    liveItems: [
      {
        title: 'YVARS يفهم ويتحدث الدارجة المغربية',
        body: 'وكذلك الفرنسية والإنجليزية، في المكالمة نفسها.',
      },
      {
        title: 'المتصفح والهاتف',
        body: 'محادثة صوتية في المتصفح، أو مكالمة واردة.',
      },
      {
        title: 'تفريغ مباشر',
        body: 'يُحفظ لكل جلسة. هذا هو الملف. لا تسجيل صوتي حالياً.',
      },
      {
        title: 'إنهاء المكالمة',
        body: 'ينهى الوكيل المكالمة بشكل نظيف.',
      },
      {
        title: 'إلغاء الضوضاء',
        body: 'على المكالمات الهاتفية.',
      },
    ],
    darija: {
      badge: '',
      crcNote: 'YVARS يفهم ويتحدث الدارجة المغربية. وكذلك الفرنسية والإنجليزية.',
    },
    crm: {
      productName: 'نظام CRM لديكم (Salesforce أو CRM داخلي)',
      badge: 'إضافة YVARS',
      statusPhrase: 'إضافة YVARS',
      heroClause:
        'الكتابة في Salesforce أو في نظام CRM الداخلي إضافة YVARS.',
      howStep: {
        title: 'العودة إلى نظام CRM لديكم',
        body: 'الدرجة والملخص والمتابعة المطلوبة: تُكتب في Salesforce أو في نظام CRM الداخلي للمركز. إضافة YVARS.',
      },
      section: {
        eyebrow: 'إضافات YVARS',
        title: 'يعود الملف إلى نظام CRM لديكم',
        subtitle: 'Salesforce، أو نظام CRM الذي تستخدمونه أصلاً.',
        disclaimer:
          'إضافة YVARS. بطاقات للتوضيح، وليست حساب عميل. خارج النطاق: Dynamics، Zendesk، HubSpot، SAP، تطبيق Salesforce معتمد.',
      },
      salesforce: {
        title: 'Salesforce',
        body: 'بعد المكالمة تُكتب الدرجة والملخص على ملف الزبون.',
        items: [
          {
            title: 'ملف الزبون',
            body: 'التفريغ المباشر موجود. الكتابة في Salesforce هي الإضافة.',
          },
          {
            title: 'ما يصل إلى الفريق',
            body: 'درجة NPS/CSAT، ملخص المكالمة، متابعة مطلوبة.',
          },
        ],
      },
      inhouse: {
        title: 'CRM داخلي',
        body: 'النتيجة نفسها في نظام CRM الذي لديكم أصلاً.',
        items: [
          {
            title: 'نتيجة المكالمة',
            body: 'ملخص، درجة NPS/CSAT، متابعة مطلوبة.',
          },
          {
            title: 'لدى المركز',
            body: 'يرى الفريق الملف محدّثاً. ويمكنه أيضاً إطلاق مكالمة من أداته.',
          },
        ],
      },
      faq: {
        q: 'هل تعملون مع Salesforce فقط؟',
        a: 'لا. Salesforce أو نظام CRM الداخلي للمركز. إضافة YVARS. خارج النطاق: Dynamics، Zendesk، HubSpot، SAP.',
      },
      faqSalesforce: {
        q: 'هل هذا تطبيق Salesforce معتمد؟',
        a: 'لا. YVARS يكتب النتيجة في Salesforce. وليس تطبيقاً معتمداً.',
      },
      contactHint:
        'نظام CRM لديكم: Salesforce أو داخلي. الكتابة إضافة YVARS.',
      cardLogTitle: 'في نظام CRM',
      cardLogCaption: 'نموذج. إضافة YVARS، وليست حساب عميل.',
      cardLogItems: [
        { label: 'Salesforce', value: 'درجة وملخص على الملف' },
        { label: 'CRM داخلي', value: 'الكتابة نفسها، ومتابعات معلَّمة' },
      ],
    },
    soon: {
      handoff: {
        badge: 'قريبًا',
        title: 'تحويل إلى مستشار',
        body: 'قريبًا. اليوم ينهي الوكيل المكالمة. يُعالج الملف بعد ذلك.',
      },
      outbound: {
        badge: 'قريبًا',
        title: 'حملات صادرة',
        body: 'قريبًا. خارج الإضافات الحالية (الاستبيانات وتذكير المواعيد).',
      },
      callbacks: {
        badge: 'قريبًا',
        title: 'إعادة اتصال تلقائية',
        body: 'قريبًا. ليست قائمة إعادة اتصال مباشرة.',
      },
      reminders: {
        badge: 'إضافة YVARS',
        title: 'تذكير بالمواعيد',
        body: 'إضافة YVARS. تأكيد أو تأجيل موعد، بالدارجة أو الفرنسية أو الإنجليزية.',
      },
      surveys: {
        badge: 'إضافة YVARS',
        title: 'استبيانات رضا (NPS / CSAT)',
        body: 'إضافة YVARS. أسئلة قصيرة، درجة، تعليق اختياري، ثم إنهاء المكالمة.',
      },
      inbound: {
        badge: 'قريبًا',
        title: 'فرز وأسئلة واردة',
        body: 'قريبًا. المكالمة الواردة موجودة. أسئلة بقاعدة معرفة ليست العرض الحالي.',
      },
      localNumbers: {
        badge: 'قريبًا',
        title: 'أرقام محلية المغرب / فرنسا',
        body: 'قريبًا. لا أرقام محلية مغربية أو فرنسية حالياً.',
      },
      recording: {
        badge: 'قريبًا',
        title: 'تسجيل وإعادة تشغيل',
        body: 'ليس مباشراً. التفريغ هو الملف. لا تسجيل صوتي حالياً.',
      },
    },
  },
} as const;
