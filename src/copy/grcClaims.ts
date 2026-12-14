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
 * EXTENSIONS YVARS (status badge, separate from live):
 *   - Result written into Salesforce or the CRC’s own CRM
 *   - NPS/CSAT surveys
 *   - Appointment reminders
 *   - Follow-up after a complaint
 *
 * BIENTÔT / COMING SOON:
 *   - Outbound campaigns, callbacks
 *   - Moroccan or French local numbers
 *   - Transfer to a human agent
 *   - Call recording / replay
 *   - Inbound FAQ with a knowledge base
 *
 * Keep off the page:
 *   certified Salesforce app, Dynamics, Zendesk, HubSpot, SAP.
 *   Where the product runs.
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
    liveIntro:
      'Voix dans le navigateur ou en appel entrant. Transcript par session. Fin d’appel propre. Réduction de bruit.',
    liveItems: [
      {
        title: 'YVARS comprend et parle la darija marocaine',
        body: 'Aussi le français et l’anglais, au choix de la session.',
      },
      {
        title: 'Navigateur et téléphone',
        body: 'Conversation vocale dans le navigateur, ou appel entrant.',
      },
      {
        title: 'Transcript live',
        body: 'Conservé par session. C’est le dossier.',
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
        disclaimer: 'Extension YVARS. Cartes d’exemple.',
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
        q: 'Avec quels CRM travaillez-vous ?',
        a: 'Salesforce, ou le CRM interne du centre. Extension YVARS.',
      },
      contactHint:
        'Votre CRM : Salesforce ou interne. L’écriture est une extension YVARS.',
      cardLogTitle: 'Dans le CRM',
      cardLogCaption: 'Maquette. Extension YVARS.',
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
        body: 'Bientôt. Les extensions actuelles : enquêtes et rappels de RDV.',
      },
      callbacks: {
        badge: 'Bientôt',
        title: 'Rappels automatiques',
        body: 'Bientôt.',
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
      complaintFollowUp: {
        badge: 'Extension YVARS',
        title: 'Relance après réclamation',
        body: 'Un appel court après une réclamation. Le client dit si le problème est réglé, et un conseiller rappelle si besoin.',
      },
      inbound: {
        badge: 'Bientôt',
        title: 'Triage et FAQ entrants',
        body: 'Bientôt. L’appel entrant existe déjà.',
      },
      localNumbers: {
        badge: 'Bientôt',
        title: 'Numéros locaux MA / FR',
        body: 'Bientôt : numéros locaux marocains et français.',
      },
      recording: {
        badge: 'Bientôt',
        title: 'Enregistrement et replay',
        body: 'Le transcript est le dossier, conservé par session. Enregistrement : bientôt.',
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
    liveIntro:
      'Voice in the browser or on an inbound call. Transcript per session. Clean hang-up. Noise cancellation.',
    liveItems: [
      {
        title: 'YVARS understands and speaks Moroccan Darija',
        body: 'Also French and English, chosen per session.',
      },
      {
        title: 'Browser and phone',
        body: 'Voice in the browser, or an inbound call.',
      },
      {
        title: 'Live transcript',
        body: 'Kept per session. That is the record.',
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
        disclaimer: 'YVARS extension. Sample cards.',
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
        q: 'Which CRMs do you work with?',
        a: 'Salesforce, or the centre’s own CRM. YVARS extension.',
      },
      contactHint:
        'Your CRM: Salesforce or in-house. Writing into the CRM is a YVARS extension.',
      cardLogTitle: 'In the CRM',
      cardLogCaption: 'Mock-up. YVARS extension.',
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
        body: 'Coming soon. Current extensions: surveys and appointment reminders.',
      },
      callbacks: {
        badge: 'Coming soon',
        title: 'Automatic callbacks',
        body: 'Coming soon.',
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
      complaintFollowUp: {
        badge: 'YVARS extension',
        title: 'Follow-up after a complaint',
        body: 'A short call after a complaint. The customer says whether the issue is resolved, and an advisor calls back if needed.',
      },
      inbound: {
        badge: 'Coming soon',
        title: 'Inbound triage and FAQ',
        body: 'Coming soon. Inbound calling already exists.',
      },
      localNumbers: {
        badge: 'Coming soon',
        title: 'Local MA / FR numbers',
        body: 'Coming soon: Moroccan and French local numbers.',
      },
      recording: {
        badge: 'Coming soon',
        title: 'Recording and replay',
        body: 'The transcript is the record, kept per session. Recording: coming soon.',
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
    liveIntro:
      'صوت في المتصفح أو مكالمة واردة. تفريغ لكل جلسة. إنهاء نظيف. إلغاء ضوضاء.',
    liveItems: [
      {
        title: 'YVARS يفهم ويتحدث الدارجة المغربية',
        body: 'وكذلك الفرنسية والإنجليزية، حسب اختيار الجلسة.',
      },
      {
        title: 'المتصفح والهاتف',
        body: 'محادثة صوتية في المتصفح، أو مكالمة واردة.',
      },
      {
        title: 'تفريغ مباشر',
        body: 'يُحفظ لكل جلسة. هذا هو الملف.',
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
        disclaimer: 'إضافة YVARS. بطاقات للتوضيح.',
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
        q: 'مع أي أنظمة CRM تعملون؟',
        a: 'Salesforce، أو نظام CRM الداخلي للمركز. إضافة YVARS.',
      },
      contactHint:
        'نظام CRM لديكم: Salesforce أو داخلي. الكتابة إضافة YVARS.',
      cardLogTitle: 'في نظام CRM',
      cardLogCaption: 'نموذج. إضافة YVARS.',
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
        body: 'قريبًا. الإضافات الحالية: الاستبيانات وتذكير المواعيد.',
      },
      callbacks: {
        badge: 'قريبًا',
        title: 'إعادة اتصال تلقائية',
        body: 'قريبًا.',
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
      complaintFollowUp: {
        badge: 'إضافة YVARS',
        title: 'متابعة بعد شكوى',
        body: 'مكالمة قصيرة بعد الشكوى. يخبر الزبون إن كانت المشكلة قد حُلّت، ويعاود مستشار الاتصال عند الحاجة.',
      },
      inbound: {
        badge: 'قريبًا',
        title: 'فرز وأسئلة واردة',
        body: 'قريبًا. المكالمة الواردة موجودة.',
      },
      localNumbers: {
        badge: 'قريبًا',
        title: 'أرقام محلية المغرب / فرنسا',
        body: 'قريبًا: أرقام محلية مغربية وفرنسية.',
      },
      recording: {
        badge: 'قريبًا',
        title: 'تسجيل وإعادة تشغيل',
        body: 'التفريغ هو الملف، يُحفظ لكل جلسة. التسجيل: قريبًا.',
      },
    },
  },
} as const;
