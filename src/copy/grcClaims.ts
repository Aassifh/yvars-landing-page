/**
 * Isolated CRC / GRC claims — edit this file when status changes.
 *
 * LIVE (safe to present as available):
 *   - Voice in the browser and by inbound phone
 *   - French, English, Moroccan Darija
 *   - Live transcript stored per session (the transcript is the record)
 *   - Agent ends the call cleanly
 *   - Noise cancellation on phone calls
 *   - App hosting in the EU (GCP Belgium, europe-west1)
 *
 * PROGRAMME PILOTE / BIENTÔT (never present as live):
 *   - Outbound campaigns, callbacks, appointment reminders
 *   - Moroccan or French local numbers
 *   - Transfer to a human agent
 *   - Call recording / replay
 *   - ALL Salesforce (pilot: Task + call-summary write-back, BYO SIP)
 *   - Production-grade Darija for call centers (CRC Darija = bêta)
 *
 * NEVER CLAIM:
 *   Service Cloud Voice, Open CTI, AppExchange, Salesforce certified/native,
 *   GDPR/CNDP certified, France or Morocco data residency.
 */

export const grcClaims = {
  fr: {
    labels: {
      soon: 'Bientôt',
      pilot: 'Programme pilote',
      beta: 'Bêta',
      illustration: 'Illustration',
    },
    cta: 'Rejoindre le programme pilote',
    ctaSecondary: 'Voir le fonctionnement',
    neverLine:
      'Nous ne revendiquons pas Service Cloud Voice, Open CTI, AppExchange, une app Salesforce certifiée ou native, une certification RGPD ou CNDP, ni une résidence des données en France ou au Maroc.',
    liveIntro:
      'YVARS tient déjà des conversations vocales dans le navigateur et en appel téléphonique entrant, en français, en anglais et en darija marocain. Transcription live par session, fin d’appel propre, réduction de bruit sur le téléphone. L’application est hébergée dans l’UE (GCP Belgique).',
    liveItems: [
      {
        title: 'Navigateur et téléphone',
        body: 'Conversations vocales dans le navigateur et en appel entrant.',
      },
      {
        title: 'Français, anglais, darija',
        body: 'Trois langues à l’oral. En CRC, le darija marocain est en bêta — pas un agent de grade production.',
      },
      {
        title: 'Transcript live',
        body: 'La transcription est stockée par session. C’est le record : pas d’enregistrement ni de replay.',
      },
      {
        title: 'Fin d’appel',
        body: 'L’agent clôt l’appel proprement.',
      },
      {
        title: 'Réduction de bruit',
        body: 'Annulation de bruit sur les appels téléphoniques.',
      },
      {
        title: 'Hébergement UE',
        body: 'Application hébergée dans l’UE (GCP Belgique, europe-west1). Ce n’est pas une résidence France ou Maroc.',
      },
    ],
    darija: {
      badge: 'Bêta',
      crcNote:
        'En contexte CRC, le darija est en bêta. Nous ne vendons pas un agent CRC darija de grade production.',
    },
    salesforce: {
      productName: 'Intégration Salesforce',
      badge: 'Programme pilote',
      statusPhrase: 'programme pilote',
      scope:
        'Périmètre du pilote : écriture d’une Salesforce Task et d’une synthèse d’appel (write-back), avec BYO SIP (votre trunk).',
      heroClause:
        'L’intégration Salesforce est un programme pilote : Task + synthèse d’appel, BYO SIP — pas Service Cloud Voice, pas Open CTI, pas AppExchange, pas une app certifiée ou native.',
      howStep: {
        title: 'Salesforce Task + synthèse',
        body: 'Programme pilote : write-back d’une Task et de la synthèse d’appel vers votre org, via BYO SIP. Pas Service Cloud Voice, pas Open CTI, pas AppExchange.',
      },
      section: {
        eyebrow: 'Intégration Salesforce',
        title: 'Un pilote de journalisation — pas un contact center Salesforce.',
        subtitle:
          'Objectif du programme pilote : après l’appel, écrire une Task et une synthèse dans votre org Salesforce. Le trunk est le vôtre (BYO SIP). Le périmètre se cale avec chaque CRC.',
        disclaimer:
          'Programme pilote. Intégration Salesforce = Task + synthèse d’appel (write-back) + BYO SIP. Ce n’est pas Service Cloud Voice, pas Open CTI, pas une listing AppExchange, pas une application certifiée ou native. Les écrans ci-dessous sont des maquettes illustratives, pas un org client.',
        items: [
          {
            title: 'Task',
            body: 'Une Task rattachée au Contact / Lead : horodatage, durée, langue, court résumé — pour que le dossier porte la trace de l’appel.',
          },
          {
            title: 'Synthèse d’appel',
            body: 'Un write-back de la synthèse (et, si vous le choisissez, un lien vers la transcription). La transcription live existe déjà par session ; l’écriture Salesforce est le pilote.',
          },
          {
            title: 'BYO SIP',
            body: 'Vous apportez le trunk SIP. Nous ne vendons pas de numéros locaux marocains ou français, ni un standard natif Salesforce.',
          },
        ],
      },
      cardLogTitle: 'Write-back Salesforce',
      cardLogCaption: 'Maquette illustrative — programme pilote, pas un org client.',
      cardLogItems: [
        { label: 'Task', value: 'Prévue au record (pilote)' },
        { label: 'Synthèse', value: 'Write-back en pilote' },
        { label: 'BYO SIP', value: 'Votre trunk, pas nos DID' },
      ],
      faq: {
        q: 'L’intégration Salesforce est-elle native, certifiée, ou sur AppExchange ?',
        a: 'Non. C’est un programme pilote : écriture d’une Task et d’une synthèse d’appel, avec BYO SIP. Pas Service Cloud Voice, pas Open CTI, pas AppExchange, pas une app certifiée ou native.',
      },
      contactHint:
        'Org Salesforce pour un pilote Task + synthèse, et SIP (BYO) — l’intégration n’est pas live',
    },
    soon: {
      handoff: {
        badge: 'Bientôt',
        title: 'Transfert vers un conseiller',
        body: 'Bientôt : escalation vers un agent humain du CRC. Ce n’est pas disponible aujourd’hui. En pilote, l’agent clôt l’appel ; un dossier / callback se traite ensuite.',
      },
      outbound: {
        badge: 'Bientôt',
        title: 'Campagnes sortantes',
        body: 'Bientôt. Hors du programme pilote actuel (enquêtes et rappels de RDV).',
      },
      callbacks: {
        badge: 'Bientôt',
        title: 'Callbacks',
        body: 'Bientôt. Pas une file de rappel live.',
      },
      reminders: {
        badge: 'Programme pilote',
        title: 'Rappels de rendez-vous',
        body: 'Offre du programme pilote (pas live) : confirmer / reporter un RDV, en français d’abord, darija en bêta.',
      },
      surveys: {
        badge: 'Programme pilote',
        title: 'Enquêtes de satisfaction (NPS / CSAT)',
        body: 'Offre du programme pilote (pas live) : un script court, un score, un commentaire optionnel, puis clôture de l’appel.',
      },
      inbound: {
        badge: 'Bientôt',
        title: 'Triage et FAQ entrants',
        body: 'Bientôt sur la feuille de route. L’appel entrant existe déjà ; un CRC FAQ avec base de connaissance n’est pas l’offre pilote.',
      },
      localNumbers: {
        badge: 'Bientôt',
        title: 'Numéros locaux MA / FR',
        body: 'Bientôt. Pas de numéros locaux marocains ou français aujourd’hui. Le pilote s’appuie sur BYO SIP.',
      },
      recording: {
        badge: 'Bientôt',
        title: 'Enregistrement et replay',
        body: 'Pas live. La transcription est le record. Pas d’enregistrement audio ni de replay d’appel.',
      },
    },
  },
  en: {
    labels: {
      soon: 'Coming soon',
      pilot: 'Pilot programme',
      beta: 'Beta',
      illustration: 'Illustration',
    },
    cta: 'Join the paid pilot',
    ctaSecondary: 'See how it works',
    neverLine:
      'We do not claim Service Cloud Voice, Open CTI, AppExchange, a certified or native Salesforce app, GDPR or CNDP certification, or data residency in France or Morocco.',
    liveIntro:
      'YVARS already runs voice conversations in the browser and on inbound phone, in French, English and Moroccan Darija. Live transcript per session, a clean hang-up, noise cancellation on phone calls. The app is hosted in the EU (GCP Belgium).',
    liveItems: [
      {
        title: 'Browser and phone',
        body: 'Voice conversations in the browser and on inbound calls.',
      },
      {
        title: 'French, English, Darija',
        body: 'Three spoken languages. In a CRC, Moroccan Darija is beta — not a production-grade CRC agent.',
      },
      {
        title: 'Live transcript',
        body: 'The transcript is stored per session. That is the record: no recording and no replay.',
      },
      {
        title: 'Clean hang-up',
        body: 'The agent ends the call cleanly.',
      },
      {
        title: 'Noise cancellation',
        body: 'Noise cancellation on phone calls.',
      },
      {
        title: 'EU hosting',
        body: 'App hosted in the EU (GCP Belgium, europe-west1). This is not France or Morocco residency.',
      },
    ],
    darija: {
      badge: 'Beta',
      crcNote:
        'In a CRC context, Darija is beta. We are not selling a production-grade Darija CRC agent.',
    },
    salesforce: {
      productName: 'Salesforce integration',
      badge: 'Pilot programme',
      statusPhrase: 'pilot programme',
      scope:
        'Pilot scope: write a Salesforce Task and a call summary (write-back), with BYO SIP (your trunk).',
      heroClause:
        'Salesforce integration is a pilot programme: Task + call summary, BYO SIP — not Service Cloud Voice, not Open CTI, not AppExchange, not a certified or native app.',
      howStep: {
        title: 'Salesforce Task + summary',
        body: 'Pilot programme: write-back of a Task and the call summary to your org, via BYO SIP. Not Service Cloud Voice, not Open CTI, not AppExchange.',
      },
      section: {
        eyebrow: 'Salesforce integration',
        title: 'A logging pilot — not a Salesforce contact center.',
        subtitle:
          'Pilot goal: after the call, write a Task and a summary into your Salesforce org. The trunk is yours (BYO SIP). Scope is set with each CRC.',
        disclaimer:
          'Pilot programme. Salesforce integration = Task + call-summary write-back + BYO SIP. Not Service Cloud Voice, not Open CTI, not an AppExchange listing, not a certified or native app. Screens below are illustrative mockups, not a customer org.',
        items: [
          {
            title: 'Task',
            body: 'A Task on the Contact / Lead: timestamp, duration, language, short recap — so the record holds the call.',
          },
          {
            title: 'Call summary',
            body: 'Write-back of the summary (and, if you choose, a link to the transcript). The live transcript already exists per session; Salesforce write-back is the pilot.',
          },
          {
            title: 'BYO SIP',
            body: 'You bring the SIP trunk. We do not sell Moroccan or French local numbers, or a native Salesforce PBX.',
          },
        ],
      },
      cardLogTitle: 'Salesforce write-back',
      cardLogCaption: 'Illustrative mockup — pilot programme, not a customer org.',
      cardLogItems: [
        { label: 'Task', value: 'Intended for the record (pilot)' },
        { label: 'Summary', value: 'Write-back in the pilot' },
        { label: 'BYO SIP', value: 'Your trunk, not our DIDs' },
      ],
      faq: {
        q: 'Is the Salesforce integration native, certified, or on AppExchange?',
        a: 'No. It is a pilot programme: writing a Task and a call summary, with BYO SIP. Not Service Cloud Voice, not Open CTI, not AppExchange, not a certified or native app.',
      },
      contactHint:
        'Salesforce org for a Task + summary pilot, and SIP (BYO) — the integration is not live',
    },
    soon: {
      handoff: {
        badge: 'Coming soon',
        title: 'Transfer to an advisor',
        body: 'Coming soon: escalation to a human CRC agent. Not available today. In the pilot, the agent ends the call; a case / callback is handled afterwards.',
      },
      outbound: {
        badge: 'Coming soon',
        title: 'Outbound campaigns',
        body: 'Coming soon. Outside the current pilot (surveys and appointment reminders).',
      },
      callbacks: {
        badge: 'Coming soon',
        title: 'Callbacks',
        body: 'Coming soon. Not a live callback queue.',
      },
      reminders: {
        badge: 'Pilot programme',
        title: 'Appointment reminders',
        body: 'Pilot offer (not live): confirm / reschedule an appointment, French first, Darija in beta.',
      },
      surveys: {
        badge: 'Pilot programme',
        title: 'Satisfaction surveys (NPS / CSAT)',
        body: 'Pilot offer (not live): a short script, a score, an optional comment, then the call ends.',
      },
      inbound: {
        badge: 'Coming soon',
        title: 'Inbound triage and FAQ',
        body: 'Coming soon on the roadmap. Inbound calling already exists; a CRC FAQ with a knowledge base is not the pilot offer.',
      },
      localNumbers: {
        badge: 'Coming soon',
        title: 'Local MA / FR numbers',
        body: 'Coming soon. No Moroccan or French local numbers today. The pilot uses BYO SIP.',
      },
      recording: {
        badge: 'Coming soon',
        title: 'Recording and replay',
        body: 'Not live. The transcript is the record. No audio recording and no call replay.',
      },
    },
  },
  ar: {
    labels: {
      soon: 'قريبًا',
      pilot: 'برنامج تجريبي',
      beta: 'تجريبي',
      illustration: 'توضيح',
    },
    cta: 'الانضمام إلى البرنامج التجريبي',
    ctaSecondary: 'شاهدوا كيف يعمل',
    neverLine:
      'لا ندّعي Service Cloud Voice ولا Open CTI ولا AppExchange ولا تطبيق Salesforce معتمدًا أو أصليًا، ولا شهادة RGPD أو CNDP، ولا إقامة بيانات في فرنسا أو المغرب.',
    liveIntro:
      'يدير YVARS اليوم محادثات صوتية في المتصفح وعلى الهاتف الوارد، بالفرنسية والإنجليزية والدارجة المغربية. تفريغ مباشر لكل جلسة، إنهاء نظيف للمكالمة، وإلغاء ضوضاء على الهاتف. التطبيق مُستضاف في الاتحاد الأوروبي (GCP بلجيكا).',
    liveItems: [
      {
        title: 'المتصفح والهاتف',
        body: 'محادثات صوتية في المتصفح وعلى المكالمات الواردة.',
      },
      {
        title: 'فرنسية، إنجليزية، دارجة',
        body: 'ثلاث لغات محكية. في مراكز العلاقة، الدارجة المغربية تجريبية — ليست وكيل إنتاج.',
      },
      {
        title: 'تفريغ مباشر',
        body: 'يُحفظ التفريغ لكل جلسة. هذا هو السجل: لا تسجيل ولا إعادة تشغيل.',
      },
      {
        title: 'إنهاء المكالمة',
        body: 'ينهى الوكيل المكالمة بشكل نظيف.',
      },
      {
        title: 'إلغاء الضوضاء',
        body: 'إلغاء ضوضاء على المكالمات الهاتفية.',
      },
      {
        title: 'استضافة أوروبية',
        body: 'التطبيق مُستضاف في الاتحاد الأوروبي (GCP بلجيكا، europe-west1). ليست إقامة فرنسا أو المغرب.',
      },
    ],
    darija: {
      badge: 'تجريبي',
      crcNote:
        'في سياق مراكز العلاقة، الدارجة تجريبية. لا نبيع وكيل دارجة بدرجة إنتاج للمركز.',
    },
    salesforce: {
      productName: 'تكامل Salesforce',
      badge: 'برنامج تجريبي',
      statusPhrase: 'برنامج تجريبي',
      scope:
        'نطاق التجريب: كتابة Salesforce Task وملخص مكالمة (write-back)، مع BYO SIP (خطكم).',
      heroClause:
        'تكامل Salesforce برنامج تجريبي: Task + ملخص مكالمة، BYO SIP — ليس Service Cloud Voice ولا Open CTI ولا AppExchange ولا تطبيقًا معتمدًا أو أصليًا.',
      howStep: {
        title: 'Salesforce Task + ملخص',
        body: 'برنامج تجريبي: كتابة Task وملخص المكالمة إلى منظمتكم، عبر BYO SIP. ليس Service Cloud Voice ولا Open CTI ولا AppExchange.',
      },
      section: {
        eyebrow: 'تكامل Salesforce',
        title: 'تجريب لتسجيل الأثر — لا مركز اتصال Salesforce.',
        subtitle:
          'هدف التجريب: بعد المكالمة، كتابة Task وملخص في منظمتكم Salesforce. الخط لكم (BYO SIP). يُضبط النطاق مع كل مركز.',
        disclaimer:
          'برنامج تجريبي. تكامل Salesforce = Task + ملخص مكالمة (write-back) + BYO SIP. ليس Service Cloud Voice ولا Open CTI ولا إدراج AppExchange ولا تطبيقًا معتمدًا أو أصليًا. الشاشات أدناه نماذج توضيحية، وليست بيئة عميل.',
        items: [
          {
            title: 'Task',
            body: 'مهمة على Contact / Lead: وقت، مدة، لغة، خلاصة قصيرة — حتى يحمل السجل أثر المكالمة.',
          },
          {
            title: 'ملخص المكالمة',
            body: 'كتابة الملخص (وربط للتفريغ إن اخترتم). التفريغ المباشر موجود لكل جلسة؛ الكتابة إلى Salesforce هي التجريب.',
          },
          {
            title: 'BYO SIP',
            body: 'تأتون بخط SIP. لا نبيع أرقامًا محلية مغربية أو فرنسية، ولا مقسمًا أصليًا في Salesforce.',
          },
        ],
      },
      cardLogTitle: 'كتابة Salesforce',
      cardLogCaption: 'نموذج توضيحي — برنامج تجريبي، وليس بيئة عميل.',
      cardLogItems: [
        { label: 'Task', value: 'مخصص للسجل (تجريبي)' },
        { label: 'الملخص', value: 'كتابة في التجريب' },
        { label: 'BYO SIP', value: 'خطكم، لا أرقامنا' },
      ],
      faq: {
        q: 'هل تكامل Salesforce أصلي أو معتمد أو على AppExchange؟',
        a: 'لا. برنامج تجريبي: كتابة Task وملخص مكالمة، مع BYO SIP. ليس Service Cloud Voice ولا Open CTI ولا AppExchange ولا تطبيقًا معتمدًا أو أصليًا.',
      },
      contactHint:
        'منظمة Salesforce لتجريب Task + ملخص، وSIP (BYO) — التكامل ليس مباشرًا اليوم',
    },
    soon: {
      handoff: {
        badge: 'قريبًا',
        title: 'تحويل إلى مستشار',
        body: 'قريبًا: تصعيد إلى وكيل بشري في المركز. غير متاح اليوم. في التجريب ينهي الوكيل المكالمة؛ يُعالج ملف / إعادة اتصال بعد ذلك.',
      },
      outbound: {
        badge: 'قريبًا',
        title: 'حملات صادرة',
        body: 'قريبًا. خارج البرنامج التجريبي الحالي (الاستبيانات وتذكير المواعيد).',
      },
      callbacks: {
        badge: 'قريبًا',
        title: 'إعادة اتصال',
        body: 'قريبًا. ليست قائمة إعادة اتصال مباشرة.',
      },
      reminders: {
        badge: 'برنامج تجريبي',
        title: 'تذكير بالمواعيد',
        body: 'عرض البرنامج التجريبي (ليس مباشرًا): تأكيد / تأجيل موعد، الفرنسية أولًا، الدارجة تجريبية.',
      },
      surveys: {
        badge: 'برنامج تجريبي',
        title: 'استبيانات رضا (NPS / CSAT)',
        body: 'عرض البرنامج التجريبي (ليس مباشرًا): سكربت قصير، درجة، تعليق اختياري، ثم إنهاء المكالمة.',
      },
      inbound: {
        badge: 'قريبًا',
        title: 'فرز وأسئلة واردة',
        body: 'قريبًا على الخارطة. المكالمة الواردة موجودة؛ أسئلة مركز بقاعدة معرفة ليست عرض التجريب.',
      },
      localNumbers: {
        badge: 'قريبًا',
        title: 'أرقام محلية المغرب / فرنسا',
        body: 'قريبًا. لا أرقام محلية مغربية أو فرنسية اليوم. التجريب يعتمد BYO SIP.',
      },
      recording: {
        badge: 'قريبًا',
        title: 'تسجيل وإعادة تشغيل',
        body: 'ليس مباشرًا. التفريغ هو السجل. لا تسجيل صوتي ولا إعادة تشغيل للمكالمة.',
      },
    },
  },
} as const;
