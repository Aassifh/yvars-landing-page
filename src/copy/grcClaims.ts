/**
 * Isolated CRC / GRC claims — edit this file when status changes.
 *
 * LIVE (safe to present as available):
 *   - Voice in the browser and by inbound phone
 *   - French, English, Moroccan Darija (capability: understands and speaks)
 *   - Live transcript stored per session (the transcript is the record)
 *   - Agent ends the call cleanly
 *   - Noise cancellation on phone calls
 *   - App hosting in the EU (GCP Belgium, europe-west1)
 *
 * EXTENSIONS YVARS (not presented as the default live product):
 *   - CRM write-back, Salesforce or in-house:
 *       Salesforce: Task + call-summary via REST API
 *       In-house CRM: generic connector — signed outbound webhooks and/or
 *       client REST API; client can trigger calls via a YVARS REST API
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
 * NEVER CLAIM:
 *   Service Cloud Voice, Open CTI, AppExchange, Salesforce certified/native,
 *   pre-built connectors for named non-Salesforce CRMs (Dynamics, Zendesk,
 *   HubSpot, SAP, etc.), on-premise deployment, GDPR/CNDP certified,
 *   France or Morocco data residency.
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
      'Nous ne revendiquons pas Service Cloud Voice, Open CTI, AppExchange, une app Salesforce certifiée ou native, des connecteurs préconstruits vers d’autres CRM nommés (Dynamics, Zendesk, HubSpot, SAP, etc.), un déploiement on-premise, une certification RGPD ou CNDP, ni une résidence des données en France ou au Maroc.',
    liveIntro:
      'Voix dans le navigateur et en appel entrant. Transcript par session, fin d’appel propre, réduction de bruit. Hébergé dans l’UE (GCP Belgique).',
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
        body: 'Stocké par session. C’est le record : pas d’enregistrement, pas de replay.',
      },
      {
        title: 'Fin d’appel',
        body: 'L’agent clôt l’appel proprement.',
      },
      {
        title: 'Réduction de bruit',
        body: 'Sur les appels téléphoniques.',
      },
      {
        title: 'Hébergement UE',
        body: 'Application hébergée dans l’UE (GCP Belgique, europe-west1). Pas une résidence France ou Maroc.',
      },
    ],
    darija: {
      badge: '',
      crcNote:
        'YVARS comprend et parle la darija marocaine, ainsi que le français et l’anglais.',
    },
    crm: {
      productName: 'votre CRM (Salesforce ou CRM interne)',
      badge: 'Extension YVARS',
      statusPhrase: 'extension YVARS',
      heroClause:
        'L’écriture dans votre CRM (Salesforce ou CRM interne) est une extension YVARS. Salesforce, en exemple : Task + synthèse d’appel via REST. CRM interne : webhooks HMAC et/ou API REST. Pas Service Cloud Voice, pas Open CTI, pas AppExchange, pas de connecteurs Dynamics / Zendesk / HubSpot / SAP, pas d’on-premise.',
      howStep: {
        title: 'Retour dans votre CRM',
        body: 'Extension YVARS : Salesforce (Task + synthèse via REST) ou CRM interne (webhooks HMAC / API REST, payload JSON, retries). Le client peut déclencher des appels via une API REST YVARS.',
      },
      section: {
        eyebrow: 'Extensions YVARS',
        title: 'Le dossier revient dans votre CRM.',
        subtitle:
          'Salesforce, ou le CRM interne du CRC. Pas de connecteur Dynamics, Zendesk, HubSpot ou SAP.',
        disclaimer:
          'Extension YVARS. Deux voies : Salesforce (Task + synthèse via REST) ou CRM interne (webhooks HMAC / API REST). Pas de connecteurs préconstruits Dynamics, Zendesk, HubSpot, SAP. Pas d’on-premise. Pas Service Cloud Voice, Open CTI, AppExchange, ni app Salesforce certifiée ou native. Cartes illustratives, pas un org client.',
      },
      salesforce: {
        title: 'Salesforce',
        body: 'Task et synthèse d’appel via l’API REST. Salesforce est un exemple, pas le seul CRM.',
        items: [
          {
            title: 'Task + synthèse',
            body: 'Après l’appel : une Task sur le Contact / Lead, et la synthèse. Le transcript live existe déjà ; l’écriture Salesforce est l’extension.',
          },
          {
            title: 'API REST',
            body: 'Périmètre : REST. Pas Service Cloud Voice, pas Open CTI, pas AppExchange, pas une app certifiée ou native.',
          },
        ],
      },
      inhouse: {
        title: 'CRM interne',
        body: 'Connecteur générique. YVARS pousse le résultat d’appel ; le client peut lancer des appels.',
        items: [
          {
            title: 'Webhooks sortants',
            body: 'JSON : synthèse, score NPS/CSAT, tags, flag de suivi. Signés HMAC, avec retries.',
          },
          {
            title: 'API REST',
            body: 'YVARS appelle l’API du client. Le client déclenche des appels via une API REST YVARS. Pas d’autre CRM nommé, pas d’on-premise.',
          },
        ],
      },
      faq: {
        q: 'Vous ne vous intégrez qu’à Salesforce ?',
        a: 'Non. L’extension vise votre CRM : Salesforce (exemple) ou un CRM interne. Salesforce : Task + synthèse via REST. Interne : webhooks HMAC et/ou API REST, JSON, retries ; le client peut lancer des appels via une API REST YVARS. Pas de connecteurs Dynamics, Zendesk, HubSpot, SAP. Pas d’on-premise.',
      },
      faqSalesforce: {
        q: 'L’intégration Salesforce est-elle native, certifiée, ou sur AppExchange ?',
        a: 'Non. Extension YVARS : Task et synthèse via REST. Pas Service Cloud Voice, pas Open CTI, pas AppExchange, pas une app certifiée ou native.',
      },
      contactHint:
        'Votre CRM : Salesforce ou interne — écriture en extension YVARS, pas le produit live par défaut',
      cardLogTitle: 'Write-back CRM',
      cardLogCaption: 'Maquette — extension YVARS, pas un org client.',
      cardLogItems: [
        { label: 'Salesforce', value: 'Task + synthèse via REST' },
        { label: 'CRM interne', value: 'Webhooks HMAC / API REST' },
      ],
    },
    soon: {
      handoff: {
        badge: 'Bientôt',
        title: 'Transfert vers un conseiller',
        body: 'Bientôt : escalation vers un agent humain. Pas disponible aujourd’hui. L’agent clôt l’appel ; le dossier se traite ensuite.',
      },
      outbound: {
        badge: 'Bientôt',
        title: 'Campagnes sortantes',
        body: 'Bientôt. Hors des extensions actuelles (enquêtes et rappels de RDV).',
      },
      callbacks: {
        badge: 'Bientôt',
        title: 'Callbacks',
        body: 'Bientôt. Pas une file de rappel live.',
      },
      reminders: {
        badge: 'Extension YVARS',
        title: 'Rappels de rendez-vous',
        body: 'Extension YVARS : confirmer ou reporter un RDV, en darija, français ou anglais.',
      },
      surveys: {
        badge: 'Extension YVARS',
        title: 'Enquêtes de satisfaction (NPS / CSAT)',
        body: 'Extension YVARS : un script court, un score, un commentaire optionnel, puis clôture.',
      },
      inbound: {
        badge: 'Bientôt',
        title: 'Triage et FAQ entrants',
        body: 'Bientôt. L’appel entrant existe déjà ; une FAQ avec base de connaissance n’est pas l’offre actuelle.',
      },
      localNumbers: {
        badge: 'Bientôt',
        title: 'Numéros locaux MA / FR',
        body: 'Bientôt. Pas de numéros locaux marocains ou français aujourd’hui. BYO SIP en attendant.',
      },
      recording: {
        badge: 'Bientôt',
        title: 'Enregistrement et replay',
        body: 'Pas live. Le transcript est le record. Pas d’enregistrement audio ni de replay.',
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
      'We do not claim Service Cloud Voice, Open CTI, AppExchange, a certified or native Salesforce app, pre-built connectors for other named CRMs (Dynamics, Zendesk, HubSpot, SAP, etc.), on-premise deployment, GDPR or CNDP certification, or data residency in France or Morocco.',
    liveIntro:
      'Voice in the browser and on inbound phone. Transcript per session, clean hang-up, noise cancellation. Hosted in the EU (GCP Belgium).',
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
        body: 'Stored per session. That is the record: no recording, no replay.',
      },
      {
        title: 'Clean hang-up',
        body: 'The agent ends the call cleanly.',
      },
      {
        title: 'Noise cancellation',
        body: 'On phone calls.',
      },
      {
        title: 'EU hosting',
        body: 'App hosted in the EU (GCP Belgium, europe-west1). Not France or Morocco residency.',
      },
    ],
    darija: {
      badge: '',
      crcNote:
        'YVARS understands and speaks Moroccan Darija, as well as French and English.',
    },
    crm: {
      productName: 'your CRM (Salesforce or in-house)',
      badge: 'YVARS extension',
      statusPhrase: 'YVARS extension',
      heroClause:
        'Write-back to your CRM (Salesforce or in-house) is a YVARS extension. Salesforce, as an example: Task + call summary via REST. In-house CRM: HMAC webhooks and/or REST API. Not Service Cloud Voice, not Open CTI, not AppExchange, no Dynamics / Zendesk / HubSpot / SAP connectors, no on-premise.',
      howStep: {
        title: 'Back into your CRM',
        body: 'YVARS extension: Salesforce (Task + summary via REST) or in-house CRM (HMAC webhooks / REST API, JSON payload, retries). The client can trigger calls via a YVARS REST API.',
      },
      section: {
        eyebrow: 'YVARS extensions',
        title: 'The case lands back in your CRM.',
        subtitle:
          'Salesforce, or the CRC’s own CRM. No Dynamics, Zendesk, HubSpot or SAP connector.',
        disclaimer:
          'YVARS extension. Two paths: Salesforce (Task + summary via REST) or in-house CRM (HMAC webhooks / REST API). No pre-built connectors for Dynamics, Zendesk, HubSpot, SAP. No on-premise. Not Service Cloud Voice, Open CTI, AppExchange, or a certified/native Salesforce app. Cards are illustrative, not a customer org.',
      },
      salesforce: {
        title: 'Salesforce',
        body: 'Task and call summary via the REST API. Salesforce is an example, not the only CRM.',
        items: [
          {
            title: 'Task + summary',
            body: 'After the call: a Task on the Contact / Lead, and the summary. The live transcript already exists; Salesforce write-back is the extension.',
          },
          {
            title: 'REST API',
            body: 'Scope: REST. Not Service Cloud Voice, not Open CTI, not AppExchange, not a certified or native app.',
          },
        ],
      },
      inhouse: {
        title: 'In-house CRM',
        body: 'Generic connector. YVARS pushes the call result; the client can trigger calls.',
        items: [
          {
            title: 'Outbound webhooks',
            body: 'JSON: summary, NPS/CSAT score, tags, follow-up flag. HMAC-signed, with retries.',
          },
          {
            title: 'REST API',
            body: 'YVARS calls the client’s API. The client triggers calls via a YVARS REST API. No other named CRM, no on-premise.',
          },
        ],
      },
      faq: {
        q: 'Do you only integrate with Salesforce?',
        a: 'No. The extension targets your CRM: Salesforce (example) or in-house. Salesforce: Task + summary via REST. In-house: HMAC webhooks and/or REST API, JSON, retries; the client can trigger calls via a YVARS REST API. No Dynamics, Zendesk, HubSpot, SAP connectors. No on-premise.',
      },
      faqSalesforce: {
        q: 'Is the Salesforce integration native, certified, or on AppExchange?',
        a: 'No. YVARS extension: Task and summary via REST. Not Service Cloud Voice, not Open CTI, not AppExchange, not a certified or native app.',
      },
      contactHint:
        'Your CRM: Salesforce or in-house — write-back is a YVARS extension, not the default live product',
      cardLogTitle: 'CRM write-back',
      cardLogCaption: 'Mockup — YVARS extension, not a customer org.',
      cardLogItems: [
        { label: 'Salesforce', value: 'Task + summary via REST' },
        { label: 'In-house CRM', value: 'HMAC webhooks / REST API' },
      ],
    },
    soon: {
      handoff: {
        badge: 'Coming soon',
        title: 'Transfer to an advisor',
        body: 'Coming soon: escalation to a human agent. Not available today. The agent ends the call; the case is handled afterwards.',
      },
      outbound: {
        badge: 'Coming soon',
        title: 'Outbound campaigns',
        body: 'Coming soon. Outside current extensions (surveys and appointment reminders).',
      },
      callbacks: {
        badge: 'Coming soon',
        title: 'Callbacks',
        body: 'Coming soon. Not a live callback queue.',
      },
      reminders: {
        badge: 'YVARS extension',
        title: 'Appointment reminders',
        body: 'YVARS extension: confirm or reschedule an appointment, in Darija, French or English.',
      },
      surveys: {
        badge: 'YVARS extension',
        title: 'Satisfaction surveys (NPS / CSAT)',
        body: 'YVARS extension: a short script, a score, an optional comment, then the call ends.',
      },
      inbound: {
        badge: 'Coming soon',
        title: 'Inbound triage and FAQ',
        body: 'Coming soon. Inbound calling already exists; a FAQ with a knowledge base is not the current offer.',
      },
      localNumbers: {
        badge: 'Coming soon',
        title: 'Local MA / FR numbers',
        body: 'Coming soon. No Moroccan or French local numbers today. BYO SIP in the meantime.',
      },
      recording: {
        badge: 'Coming soon',
        title: 'Recording and replay',
        body: 'Not live. The transcript is the record. No audio recording and no replay.',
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
      'لا ندّعي Service Cloud Voice ولا Open CTI ولا AppExchange ولا تطبيق Salesforce معتمدًا أو أصليًا، ولا موصلات جاهزة لـ CRM أخرى مسماة (Dynamics وZendesk وHubSpot وSAP وغيرها)، ولا نشرًا محليًا on-premise، ولا شهادة RGPD أو CNDP، ولا إقامة بيانات في فرنسا أو المغرب.',
    liveIntro:
      'صوت في المتصفح وعلى الهاتف الوارد. تفريغ لكل جلسة، إنهاء نظيف، إلغاء ضوضاء. مستضاف في الاتحاد الأوروبي (GCP بلجيكا).',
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
        body: 'يُحفظ لكل جلسة. هذا هو السجل: لا تسجيل ولا إعادة تشغيل.',
      },
      {
        title: 'إنهاء المكالمة',
        body: 'ينهى الوكيل المكالمة بشكل نظيف.',
      },
      {
        title: 'إلغاء الضوضاء',
        body: 'على المكالمات الهاتفية.',
      },
      {
        title: 'استضافة أوروبية',
        body: 'التطبيق مستضاف في الاتحاد الأوروبي (GCP بلجيكا، europe-west1). ليست إقامة فرنسا أو المغرب.',
      },
    ],
    darija: {
      badge: '',
      crcNote: 'YVARS يفهم ويتحدث الدارجة المغربية، وكذلك الفرنسية والإنجليزية.',
    },
    crm: {
      productName: 'نظام CRM لديكم (Salesforce أو CRM داخلي)',
      badge: 'إضافة YVARS',
      statusPhrase: 'إضافة YVARS',
      heroClause:
        'الكتابة إلى نظام CRM لديكم (Salesforce أو CRM داخلي) إضافة YVARS. Salesforce كمثال: Task وملخص المكالمة عبر REST. CRM داخلي: webhooks HMAC و/أو REST API. ليس Service Cloud Voice ولا Open CTI ولا AppExchange، ولا موصلات Dynamics / Zendesk / HubSpot / SAP، ولا نشرًا محليًا.',
      howStep: {
        title: 'العودة إلى نظام CRM لديكم',
        body: 'إضافة YVARS: Salesforce (Task + ملخص عبر REST) أو CRM داخلي (webhooks HMAC / REST API، حمولة JSON، إعادة محاولات). يمكن للعميل إطلاق مكالمات عبر REST API لـ YVARS.',
      },
      section: {
        eyebrow: 'إضافات YVARS',
        title: 'يعود الملف إلى نظام CRM لديكم.',
        subtitle:
          'Salesforce، أو CRM المركز الداخلي. لا موصل Dynamics أو Zendesk أو HubSpot أو SAP.',
        disclaimer:
          'إضافة YVARS. مساران: Salesforce (Task + ملخص عبر REST) أو CRM داخلي (webhooks HMAC / REST API). لا موصلات جاهزة لـ Dynamics أو Zendesk أو HubSpot أو SAP. لا نشر on-premise. ليس Service Cloud Voice ولا Open CTI ولا AppExchange ولا تطبيق Salesforce معتمدًا أو أصليًا. البطاقات توضيحية، وليست بيئة عميل.',
      },
      salesforce: {
        title: 'Salesforce',
        body: 'Task وملخص المكالمة عبر REST API. Salesforce مثال، وليس نظام CRM الوحيد.',
        items: [
          {
            title: 'Task + ملخص',
            body: 'بعد المكالمة: Task على Contact / Lead والملخص. التفريغ المباشر موجود؛ الكتابة إلى Salesforce هي الإضافة.',
          },
          {
            title: 'REST API',
            body: 'النطاق: REST. ليس Service Cloud Voice ولا Open CTI ولا AppExchange ولا تطبيقًا معتمدًا أو أصليًا.',
          },
        ],
      },
      inhouse: {
        title: 'CRM داخلي',
        body: 'موصل عام. يدفع YVARS نتيجة المكالمة؛ ويمكن للعميل إطلاق مكالمات.',
        items: [
          {
            title: 'Webhooks صادرة',
            body: 'JSON: ملخص، درجة NPS/CSAT، وسوم، علامة متابعة. موقعة HMAC، مع إعادة محاولات.',
          },
          {
            title: 'REST API',
            body: 'يستدعي YVARS واجهة العميل. يطلق العميل مكالمات عبر REST API لـ YVARS. لا CRM مسمّى آخر، ولا نشر محلي.',
          },
        ],
      },
      faq: {
        q: 'هل تتكاملون مع Salesforce فقط؟',
        a: 'لا. الإضافة تستهدف نظام CRM لديكم: Salesforce (مثال) أو CRM داخلي. Salesforce: Task + ملخص عبر REST. الداخلي: webhooks HMAC و/أو REST API، JSON، إعادة محاولات؛ يمكن للعميل إطلاق مكالمات عبر REST API لـ YVARS. لا موصلات Dynamics أو Zendesk أو HubSpot أو SAP. لا نشر on-premise.',
      },
      faqSalesforce: {
        q: 'هل تكامل Salesforce أصلي أو معتمد أو على AppExchange؟',
        a: 'لا. إضافة YVARS: Task وملخص عبر REST. ليس Service Cloud Voice ولا Open CTI ولا AppExchange ولا تطبيقًا معتمدًا أو أصليًا.',
      },
      contactHint:
        'نظام CRM لديكم: Salesforce أو داخلي — الكتابة إضافة YVARS، وليست المنتج المباشر الافتراضي',
      cardLogTitle: 'كتابة CRM',
      cardLogCaption: 'نموذج — إضافة YVARS، وليست بيئة عميل.',
      cardLogItems: [
        { label: 'Salesforce', value: 'Task + ملخص عبر REST' },
        { label: 'CRM داخلي', value: 'Webhooks HMAC / REST API' },
      ],
    },
    soon: {
      handoff: {
        badge: 'قريبًا',
        title: 'تحويل إلى مستشار',
        body: 'قريبًا: تصعيد إلى وكيل بشري. غير متاح اليوم. ينهي الوكيل المكالمة؛ يُعالج الملف بعد ذلك.',
      },
      outbound: {
        badge: 'قريبًا',
        title: 'حملات صادرة',
        body: 'قريبًا. خارج الإضافات الحالية (الاستبيانات وتذكير المواعيد).',
      },
      callbacks: {
        badge: 'قريبًا',
        title: 'إعادة اتصال',
        body: 'قريبًا. ليست قائمة إعادة اتصال مباشرة.',
      },
      reminders: {
        badge: 'إضافة YVARS',
        title: 'تذكير بالمواعيد',
        body: 'إضافة YVARS: تأكيد أو تأجيل موعد، بالدارجة أو الفرنسية أو الإنجليزية.',
      },
      surveys: {
        badge: 'إضافة YVARS',
        title: 'استبيانات رضا (NPS / CSAT)',
        body: 'إضافة YVARS: سكربت قصير، درجة، تعليق اختياري، ثم إنهاء المكالمة.',
      },
      inbound: {
        badge: 'قريبًا',
        title: 'فرز وأسئلة واردة',
        body: 'قريبًا. المكالمة الواردة موجودة؛ أسئلة بقاعدة معرفة ليست العرض الحالي.',
      },
      localNumbers: {
        badge: 'قريبًا',
        title: 'أرقام محلية المغرب / فرنسا',
        body: 'قريبًا. لا أرقام محلية مغربية أو فرنسية اليوم. BYO SIP في الأثناء.',
      },
      recording: {
        badge: 'قريبًا',
        title: 'تسجيل وإعادة تشغيل',
        body: 'ليس مباشرًا. التفريغ هو السجل. لا تسجيل صوتي ولا إعادة تشغيل.',
      },
    },
  },
} as const;
