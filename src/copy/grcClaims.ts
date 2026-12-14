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
 *   - CRM write-back, Salesforce or in-house (pilot):
 *       Salesforce: Task + call-summary via REST API
 *       In-house CRM: generic connector — signed outbound webhooks and/or
 *       client REST API; client can trigger calls via a YVARS REST API
 *   - Production-grade Darija for call centers (CRC Darija = bêta)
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
      pilot: 'Programme pilote',
      beta: 'Bêta',
      illustration: 'Illustration',
    },
    cta: 'Rejoindre le programme pilote',
    ctaSecondary: 'Voir le fonctionnement',
    neverLine:
      'Nous ne revendiquons pas Service Cloud Voice, Open CTI, AppExchange, une app Salesforce certifiée ou native, des connecteurs préconstruits vers d’autres CRM nommés (Dynamics, Zendesk, HubSpot, SAP, etc.), un déploiement on-premise, une certification RGPD ou CNDP, ni une résidence des données en France ou au Maroc.',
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
    crm: {
      productName: 'votre CRM (Salesforce ou CRM interne)',
      badge: 'Programme pilote',
      statusPhrase: 'programme pilote',
      heroClause:
        'L’intégration à votre CRM (Salesforce ou CRM interne) est un programme pilote. Salesforce, en exemple nommé : write-back d’une Task et de la synthèse d’appel via l’API REST. CRM maison : connecteur générique (webhooks HMAC, API REST). Pas Service Cloud Voice, pas Open CTI, pas AppExchange, pas de connecteurs préconstruits Dynamics / Zendesk / HubSpot / SAP, pas de déploiement on-premise.',
      howStep: {
        title: 'Journalisation dans votre CRM',
        body: 'Programme pilote : YVARS se branche sur votre CRM — Salesforce ou un CRM interne. Salesforce (exemple) : Task + synthèse via REST. CRM maison : webhooks sortants signés HMAC et/ou API REST du client ; le client peut déclencher des appels via une API REST YVARS. Payload JSON, retries.',
      },
      section: {
        eyebrow: 'Intégrations CRM',
        title: 'Votre CRM — Salesforce, ou l’outil interne du CRC.',
        subtitle:
          'Les banques et centres d’appels marocains tournent souvent un CRM maison. Le pilote s’adapte : Salesforce comme exemple nommé, ou un connecteur générique vers votre API. Pas un contact center Salesforce, pas une suite de connecteurs du marché.',
        disclaimer:
          'Programme pilote. Deux voies : Salesforce (Task + synthèse via REST) ou CRM interne (webhooks HMAC / API REST). Nous n’avons pas de connecteurs préconstruits Dynamics, Zendesk, HubSpot, SAP ou autres CRM nommés. Pas de déploiement on-premise. Pas Service Cloud Voice, Open CTI, AppExchange, ni app Salesforce certifiée ou native. Les cartes ci-dessous sont illustratives, pas un org client.',
      },
      salesforce: {
        title: 'Salesforce',
        body: 'Write-back d’une Task et de la synthèse d’appel via l’API REST Salesforce. Salesforce est un exemple nommé, pas le seul CRM visé.',
        items: [
          {
            title: 'Task + synthèse',
            body: 'Après l’appel, une Task rattachée au Contact / Lead et un write-back de la synthèse. La transcription live existe déjà par session ; l’écriture Salesforce est le pilote.',
          },
          {
            title: 'API REST',
            body: 'Périmètre du pilote : API REST. Pas Service Cloud Voice, pas Open CTI, pas AppExchange, pas une application certifiée ou native.',
          },
        ],
      },
      inhouse: {
        title: 'CRM interne',
        body: 'Connecteur générique pour un CRM maison. YVARS pousse le résultat d’appel ; le client peut aussi déclencher des appels.',
        items: [
          {
            title: 'Webhooks sortants',
            body: 'Payload JSON : synthèse de transcription, score NPS/CSAT, tags, flag de suivi. Webhooks signés HMAC, avec retries.',
          },
          {
            title: 'API REST',
            body: 'YVARS peut appeler l’API REST du client. Le client peut déclencher des appels via une API REST YVARS. Pas de connecteur nommé hors Salesforce, pas d’on-premise.',
          },
        ],
      },
      faq: {
        q: 'Vous ne vous intégrez qu’à Salesforce ?',
        a: 'Non. Le programme pilote vise votre CRM : Salesforce (exemple nommé) ou un CRM interne. Salesforce : Task + synthèse via REST. CRM maison : webhooks HMAC et/ou API REST, payload JSON, retries ; le client peut déclencher des appels via une API REST YVARS. Pas de connecteurs préconstruits Dynamics, Zendesk, HubSpot, SAP, etc. Pas de déploiement on-premise.',
      },
      faqSalesforce: {
        q: 'L’intégration Salesforce est-elle native, certifiée, ou sur AppExchange ?',
        a: 'Non. C’est un programme pilote : écriture d’une Task et d’une synthèse d’appel via l’API REST. Pas Service Cloud Voice, pas Open CTI, pas AppExchange, pas une app certifiée ou native. Salesforce est un exemple, à côté du CRM interne.',
      },
      contactHint:
        'Votre CRM : Salesforce (Task + synthèse) ou CRM interne (webhooks / API) — l’intégration est un programme pilote, pas live',
      cardLogTitle: 'Write-back CRM',
      cardLogCaption: 'Maquette illustrative — programme pilote, pas un org client.',
      cardLogItems: [
        { label: 'Salesforce', value: 'Task + synthèse via REST (exemple, pilote)' },
        { label: 'CRM interne', value: 'Webhooks HMAC / API REST (pilote)' },
      ],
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
      'We do not claim Service Cloud Voice, Open CTI, AppExchange, a certified or native Salesforce app, pre-built connectors for other named CRMs (Dynamics, Zendesk, HubSpot, SAP, etc.), on-premise deployment, GDPR or CNDP certification, or data residency in France or Morocco.',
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
    crm: {
      productName: 'your CRM (Salesforce or in-house)',
      badge: 'Pilot programme',
      statusPhrase: 'pilot programme',
      heroClause:
        'Integration with your CRM (Salesforce or in-house) is a pilot programme. Salesforce, as a named example: Task + call-summary write-back via the REST API. In-house CRM: a generic connector (HMAC-signed webhooks, REST API). Not Service Cloud Voice, not Open CTI, not AppExchange, no pre-built Dynamics / Zendesk / HubSpot / SAP connectors, no on-premise deployment.',
      howStep: {
        title: 'Logging into your CRM',
        body: 'Pilot programme: YVARS connects to your CRM — Salesforce or an in-house system. Salesforce (example): Task + summary via REST. In-house CRM: HMAC-signed outbound webhooks and/or the client’s REST API; the client can trigger calls via a YVARS REST API. JSON payload, retries.',
      },
      section: {
        eyebrow: 'CRM integrations',
        title: 'Your CRM — Salesforce, or the CRC’s own system.',
        subtitle:
          'Banks and Moroccan call centers often run a home-made CRM. The pilot fits: Salesforce as a named example, or a generic connector to your API. Not a Salesforce contact center, not a catalogue of market connectors.',
        disclaimer:
          'Pilot programme. Two paths: Salesforce (Task + summary via REST) or in-house CRM (HMAC webhooks / REST API). No pre-built connectors for Dynamics, Zendesk, HubSpot, SAP or other named CRMs. No on-premise deployment. Not Service Cloud Voice, Open CTI, AppExchange, or a certified/native Salesforce app. Cards below are illustrative, not a customer org.',
      },
      salesforce: {
        title: 'Salesforce',
        body: 'Write-back of a Task and the call summary via the Salesforce REST API. Salesforce is a named example, not the only CRM in scope.',
        items: [
          {
            title: 'Task + summary',
            body: 'After the call, a Task on the Contact / Lead and a summary write-back. The live transcript already exists per session; Salesforce write-back is the pilot.',
          },
          {
            title: 'REST API',
            body: 'Pilot scope: REST API. Not Service Cloud Voice, not Open CTI, not AppExchange, not a certified or native app.',
          },
        ],
      },
      inhouse: {
        title: 'In-house CRM',
        body: 'A generic connector for a home-made CRM. YVARS pushes the call result; the client can also trigger calls.',
        items: [
          {
            title: 'Outbound webhooks',
            body: 'JSON payload: transcript summary, NPS/CSAT score, tags, follow-up flag. HMAC-signed webhooks, with retries.',
          },
          {
            title: 'REST API',
            body: 'YVARS can call the client’s REST API. The client can trigger calls via a YVARS REST API. No named connector outside Salesforce, no on-premise.',
          },
        ],
      },
      faq: {
        q: 'Do you only integrate with Salesforce?',
        a: 'No. The pilot programme targets your CRM: Salesforce (named example) or an in-house CRM. Salesforce: Task + summary via REST. In-house: HMAC-signed webhooks and/or REST API, JSON payload, retries; the client can trigger calls via a YVARS REST API. No pre-built connectors for Dynamics, Zendesk, HubSpot, SAP, etc. No on-premise deployment.',
      },
      faqSalesforce: {
        q: 'Is the Salesforce integration native, certified, or on AppExchange?',
        a: 'No. It is a pilot programme: writing a Task and a call summary via the REST API. Not Service Cloud Voice, not Open CTI, not AppExchange, not a certified or native app. Salesforce is an example, alongside in-house CRM.',
      },
      contactHint:
        'Your CRM: Salesforce (Task + summary) or in-house (webhooks / API) — the integration is a pilot programme, not live',
      cardLogTitle: 'CRM write-back',
      cardLogCaption: 'Illustrative mockup — pilot programme, not a customer org.',
      cardLogItems: [
        { label: 'Salesforce', value: 'Task + summary via REST (example, pilot)' },
        { label: 'In-house CRM', value: 'HMAC webhooks / REST API (pilot)' },
      ],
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
      soon: 'قريب',
      pilot: 'برنامج pilote',
      beta: 'Bêta',
      illustration: 'مثال',
    },
    cta: 'دخلو فالبرنامج pilote',
    ctaSecondary: 'شوفو كيفاش كايخدم',
    neverLine:
      'ما كندعيوش Service Cloud Voice، ولا Open CTI، ولا AppExchange، ولا تطبيق Salesforce معتمد ولا native، ولا connecteurs جاهزين لـ CRM خرين مسماين (Dynamics، Zendesk، HubSpot، SAP، إلخ)، ولا نشر on-premise، ولا شهادة RGPD ولا CNDP، ولا إقامة البيانات فالمغرب ولا فرنسا.',
    liveIntro:
      'دابا YVARS كيهضر مع الكليان فالمتصفح وفالتيليفون الداخل، بالفرنسية والإنجليزية والدارجة المغربية. transcript live لكل session، كيسالي المكالمة مزيان، وفيه إلغاء الضوضاء فالتيليفون. التطبيق مستضاف فالاتحاد الأوروبي (GCP بلجيكا).',
    liveItems: [
      {
        title: 'المتصفح والتيليفون',
        body: 'محادثات صوتية فالمتصفح وفالمكالمات الداخلة.',
      },
      {
        title: 'فرنسية، إنجليزية، دارجة',
        body: 'تلاتة داللغات كيتهدرو. فالمراكز، الدارجة المغربية Bêta — ماشي وكيل production.',
      },
      {
        title: 'transcript live',
        body: 'الـ transcript كيتسجل لكل session. هادشي هو السجل: ما كاينش تسجيل صوتي ولا replay.',
      },
      {
        title: 'ساليان المكالمة',
        body: 'الوكيل كيسالي المكالمة مزيان ونقي.',
      },
      {
        title: 'إلغاء الضوضاء',
        body: 'إلغاء الضوضاء فالمكالمات ديال التيليفون.',
      },
      {
        title: 'استضافة أوروبية',
        body: 'التطبيق مستضاف فالاتحاد الأوروبي (GCP بلجيكا، europe-west1). هادشي ماشي إقامة البيانات فالمغرب ولا فرنسا.',
      },
    ],
    darija: {
      badge: 'Bêta',
      crcNote:
        'فالمراكز، الدارجة Bêta. ما كنبيعوش وكيل دارجة بدرجة production للـ CRC.',
    },
    crm: {
      productName: 'CRM ديالكم (Salesforce ولا CRM داخلي)',
      badge: 'برنامج pilote',
      statusPhrase: 'برنامج pilote',
      heroClause:
        'التكامل مع CRM ديالكم (Salesforce ولا CRM داخلي) برنامج pilote. Salesforce، كمثال مسمّى: write-back ديال Task وملخص المكالمة عبر REST API. CRM داخلي: connecteur عام (webhooks HMAC، REST API). ماشي Service Cloud Voice، ماشي Open CTI، ماشي AppExchange، ما كاينش connecteurs جاهزين لـ Dynamics / Zendesk / HubSpot / SAP، وما كاينش نشر on-premise.',
      howStep: {
        title: 'التسجيل فـ CRM ديالكم',
        body: 'برنامج pilote: YVARS كيتّصل بـ CRM ديالكم — Salesforce ولا CRM داخلي. Salesforce (مثال): Task + ملخص عبر REST. CRM داخلي: webhooks خارجة موقعة HMAC و/ولا REST API ديال العميل؛ العميل يقدر يطلق المكالمات عبر REST API ديال YVARS. payload JSON و retries.',
      },
      section: {
        eyebrow: 'تكاملات CRM',
        title: 'CRM ديالكم — Salesforce، ولا الأداة الداخلية ديال المركز.',
        subtitle:
          'البنوك ومراكز الاتصال فالمغرب غالباً كيشغّلو CRM منزلِي. البرنامج pilote كيتأقلم: Salesforce كمثال مسمّى، ولا connecteur عام لـ API ديالكم. ماشي contact center ديال Salesforce، وماشي كتالوج ديال connecteurs السوق.',
        disclaimer:
          'برنامج pilote. جوج مسارات: Salesforce (Task + ملخص عبر REST) ولا CRM داخلي (webhooks HMAC / REST API). ما كاينش connecteurs جاهزين لـ Dynamics، Zendesk، HubSpot، SAP ولا CRM خرين مسماين. ما كاينش نشر on-premise. ماشي Service Cloud Voice، Open CTI، AppExchange، ولا تطبيق Salesforce معتمد ولا native. البطاقات لتحت غير مثال، ماشي org ديال عميل.',
      },
      salesforce: {
        title: 'Salesforce',
        body: 'write-back ديال Task وملخص المكالمة عبر Salesforce REST API. Salesforce مثال مسمّى، ماشي الوحيد CRM اللي كنستهدفو.',
        items: [
          {
            title: 'Task + ملخص',
            body: 'من بعد المكالمة، Task على Contact / Lead و write-back ديال الملخص. الـ transcript live كاين لكل session؛ الكتابة لـ Salesforce هي البرنامج pilote.',
          },
          {
            title: 'REST API',
            body: 'نطاق البرنامج pilote: REST API. ماشي Service Cloud Voice، ماشي Open CTI، ماشي AppExchange، ماشي تطبيق معتمد ولا native.',
          },
        ],
      },
      inhouse: {
        title: 'CRM داخلي',
        body: 'connecteur عام لـ CRM منزلِي. YVARS كيدفع نتيجة المكالمة؛ والعميل يقدر حتى يطلق المكالمات.',
        items: [
          {
            title: 'Webhooks خارجة',
            body: 'payload JSON: ملخص الـ transcript، نقطة NPS/CSAT، tags، flag ديال المتابعة. Webhooks موقعة HMAC، مع retries.',
          },
          {
            title: 'REST API',
            body: 'YVARS يقدر ينادي REST API ديال العميل. العميل يقدر يطلق المكالمات عبر REST API ديال YVARS. ما كاينش connecteur مسمّى برا Salesforce، وما كاينش on-premise.',
          },
        ],
      },
      faq: {
        q: 'واش كاتربطو غير مع Salesforce؟',
        a: 'لا. البرنامج pilote كيستهدف CRM ديالكم: Salesforce (مثال مسمّى) ولا CRM داخلي. Salesforce: Task + ملخص عبر REST. الداخلي: webhooks HMAC و/ولا REST API، payload JSON، retries؛ العميل يقدر يطلق المكالمات عبر REST API ديال YVARS. ما كاينش connecteurs جاهزين لـ Dynamics، Zendesk، HubSpot، SAP، إلخ. ما كاينش نشر on-premise.',
      },
      faqSalesforce: {
        q: 'واش التكامل Salesforce native، معتمد، ولا على AppExchange؟',
        a: 'لا. هادشي برنامج pilote: كنكتبو Task وملخص المكالمة عبر REST API. ماشي Service Cloud Voice، ماشي Open CTI، ماشي AppExchange، ماشي تطبيق معتمد ولا native. Salesforce مثال، حدا CRM الداخلي.',
      },
      contactHint:
        'CRM ديالكم: Salesforce (Task + ملخص) ولا داخلي (webhooks / API) — التكامل برنامج pilote، ماشي live',
      cardLogTitle: 'write-back CRM',
      cardLogCaption: 'ماكيت توضيحية — برنامج pilote، ماشي org ديال عميل.',
      cardLogItems: [
        { label: 'Salesforce', value: 'Task + ملخص عبر REST (مثال، pilote)' },
        { label: 'CRM داخلي', value: 'Webhooks HMAC / REST API (pilote)' },
      ],
    },
    soon: {
      handoff: {
        badge: 'قريب',
        title: 'تحويل عند مستشار',
        body: 'قريب: التصعيد عند وكيل بشري فالمركز. ما كاينش دابا. فالبرنامج pilote الوكيل كيسالي المكالمة؛ الملف / الـ callback كيتّعالج من بعد.',
      },
      outbound: {
        badge: 'قريب',
        title: 'حملات خارجة',
        body: 'قريب. برا البرنامج pilote الحالي (الاستبيانات وتذكير المواعيد).',
      },
      callbacks: {
        badge: 'قريب',
        title: 'Callbacks',
        body: 'قريب. ماشي طابور ديال إعادة الاتصال live.',
      },
      reminders: {
        badge: 'برنامج pilote',
        title: 'تذكير بالمواعيد',
        body: 'عرض البرنامج pilote (ماشي live): تأكيد / تأجيل موعد، الفرنسية اللولة، الدارجة Bêta.',
      },
      surveys: {
        badge: 'برنامج pilote',
        title: 'استبيانات الرضا (NPS / CSAT)',
        body: 'عرض البرنامج pilote (ماشي live): سكربت قصير، نقطة، تعليق اختياري، ومن بعد ساليان المكالمة.',
      },
      inbound: {
        badge: 'قريب',
        title: 'فرز وأسئلة داخلة',
        body: 'قريب فالـ roadmap. المكالمة الداخلة كاينة؛ FAQ ديال المركز بقاعدة معرفة ماشي هو عرض البرنامج pilote.',
      },
      localNumbers: {
        badge: 'قريب',
        title: 'أرقام محلية المغرب / فرنسا',
        body: 'قريب. ما كاينش أرقام محلية مغربية ولا فرنسية دابا. البرنامج pilote كيعتمد على BYO SIP.',
      },
      recording: {
        badge: 'قريب',
        title: 'تسجيل و replay',
        body: 'ماشي live. الـ transcript هو السجل. ما كاينش تسجيل صوتي ولا replay ديال المكالمة.',
      },
    },
  },
} as const;
