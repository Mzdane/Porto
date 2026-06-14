// MODEL — single source of truth for all site content.
// Views (index.html, projects/project.html, docs/doc.html) hold no content;
// ViewModels read from here and render.

window.PortfolioModel = {

  profile: {
    alias: 'Mzdane',
    name: 'Zidane',
    fullName: 'Muhammad Zidane Pusoko',
    role: 'Builder',
    email: 'muhzidanep15@gmail.com',
    year: 2026,
    openTo: 'Open to Backend, Full-Stack, and new roles in building applications.',
    socials: [
      { id: 'github',    label: 'GitHub',    href: 'https://github.com/Mzdane' },
      { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/mz.danee/' },
      { id: 'linkedin',  label: 'LinkedIn',  href: 'https://id.linkedin.com/in/muhammadzidanep' },
    ],
  },

  nav: [
    { id: 'project', label: 'Project', href: 'project.html' },
    { id: 'experience', label: 'Experience', href: 'experience.html' },
    { id: 'education', label: 'Education', href: 'education.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' },
  ],

  projectIntro: 'Each project opens in a new tab as a scrollable case study. Some clients are anonymized under NDA.',

  projects: [
    {
      id: 'interconnect',
      headerTitle: 'Customer Churn Prediction',
      headerTag: 'Data Science',
      listTitle: 'Customer Churn Prediction — Interconnect Telecom',
      listBlurb: 'Machine-learning model protecting the revenue base of a telecom provider. AUC-ROC 0.956.',
      listTag: 'Data Science · Python · CatBoost',
      footer: 'Data Science · Python · CatBoost · Scikit-Learn — Mzdane',
      hero: {
        kicker: 'Interconnect Telecom — Strategy Initiative',
        title: 'Protecting the Revenue Base: ML-Driven Customer Churn Prediction & Mitigation',
        sub: 'Muhammad Zidane Pusoko — Senior Data Science Consultant',
        chips: ['Python', 'CatBoost', 'Gradient Boosting', 'Scikit-Learn'],
        metrics: [
          { value: '0.956', label: 'AUC-ROC' },
          { value: '0.891', label: 'F1-Score' },
          { value: '26.5%', label: 'Churn Addressed' },
        ],
      },
      sections: [
        {
          type: 'text',
          kicker: 'The Problem',
          title: '26.5% of customers were walking away',
          body: '1,869 of 7,043 customers had already churned — and acquiring a new customer costs up to 5× more than retaining one. Retention promos were being broadcast blindly, burning marketing budget on loyal customers who never needed an incentive. Interconnect needed to know <em class="font-serif">who</em> was about to leave, before they pressed the cancel button.',
        },
        {
          type: 'flow',
          kicker: 'The Approach',
          title: 'An end-to-end pipeline, benchmarked five ways',
          boxes: [
            { label: '4 Data Silos', tech: '7,043 customer profiles' },
            { label: 'Cleaning & Feature Engineering', tech: 'Tenure, contract type' },
            { label: '5-Model Benchmark', tech: 'F1 · AUC-ROC' },
            { label: 'CatBoost Classifier', tech: 'AUC-ROC 0.956' },
            { label: 'Targeted Retention', tech: 'CRM integration' },
          ],
          items: [
            'Consolidated contract, internet, phone, and demographic data into a single customer view.',
            'EDA surfaced the two key churn drivers: short tenure and month-to-month contracts.',
            'Benchmarked Logistic Regression, Decision Tree, Random Forest, Gradient Boosting, and CatBoost on an independent test split.',
          ],
        },
        {
          type: 'gallery',
          kicker: 'The Results',
          title: 'CatBoost won decisively — 95% of retention spend now lands on target',
          body: 'CatBoost reached <strong>AUC-ROC 0.9563</strong> and <strong>F1 0.8912</strong> — given any churner and any loyal customer, the model tells them apart 95.6% of the time. Promos shifted from mass blasts to precise, automated offers for high-risk accounts only.',
          images: [
            { src: 'interconnect/slide-02.png', caption: 'Executive Summary', alt: 'Deck slide: executive summary with key performance indicators' },
            { src: 'interconnect/slide-09.png', caption: 'Model Comparison', alt: 'Deck slide: comparison of five models across F1, AUC-ROC, and training time' },
          ],
        },
        {
          type: 'numbered',
          kicker: 'From Model to Strategy',
          title: 'Four retention moves, driven by the model',
          items: [
            { title: 'Contract migration', body: '15% incentive moving month-to-month users onto 1–2 year contracts.' },
            { title: 'CRM churn alarms', body: 'the prediction API auto-triggers promo codes when risk signals appear.' },
            { title: 'Value bundling', body: 'pairing high internet bills with free cyber-protection trials.' },
            { title: 'Auto-payment rewards', body: 'loyalty points for enabling automatic billing.' },
          ],
          note: 'Every 1% drop in churn secures hundreds of thousands of dollars in annual operating spend. The model is approved for deployment into the production CRM.',
        },
      ],
    },
    {
      id: 'vr-elearning',
      headerTitle: 'VR-Based E-Learning System',
      headerTag: 'Under NDA',
      listTitle: 'VR-Based E-Learning System',
      listBlurb: 'Nationwide training platform pairing immersive VR modules with a web LMS.',
      listTag: 'Backend · Under NDA',
      footer: 'Backend · Laravel · MySQL · Unity — Under NDA — Mzdane',
      hero: {
        kicker: 'Government Institution — National Training',
        title: 'VR-Based E-Learning System',
        ndaImage: { src: '../PORTO%20PDF/03-case-study-vr-elearning-polri.png', badge: "NDA — can't show this one, huft :'(" },
        body: 'A nationwide interactive training platform pairing immersive VR simulation modules with a web-based LMS for operational personnel.',
      },
      sections: [
        {
          type: 'flow',
          kicker: 'System Flow',
          title: 'From training content to reporting',
          boxes: [
            { label: 'Training Content', tech: 'Materials & Scenarios' },
            { label: 'VR Simulation Module', tech: 'Unity · C#' },
            { label: 'Sync API', tech: 'REST · JSON' },
            { label: 'Web LMS', tech: 'Laravel · MySQL' },
            { label: 'Reporting', tech: 'Dashboard & Scores' },
          ],
          note: 'Trainees run immersive scenarios in VR; results sync through the API into the LMS, where progress and scores roll up into unit-level reports.',
        },
        {
          type: 'list',
          kicker: 'What I Did',
          title: 'My contributions',
          items: [
            'Developed the web LMS modules: training materials, participants, and progress management.',
            'Built the REST API bridging the VR application and the web platform, syncing scores and progress.',
            'Implemented the reporting dashboard for training results per work unit.',
            'Bug fixing and technical support through UAT until institutional handover.',
          ],
          chips: ['Laravel', 'MySQL', 'REST API', 'Unity · C#'],
        },
      ],
    },
    {
      id: 'mis',
      headerTitle: 'Enterprise MIS',
      headerTag: 'Under NDA',
      listTitle: 'Enterprise Management Information System',
      listBlurb: 'Internal platform standardizing data governance and cross-department reporting.',
      listTag: 'Backend · Under NDA',
      footer: 'Backend · PostgreSQL · REST API — Under NDA — Mzdane',
      hero: {
        kicker: 'Central Government Agency — Internal Operations',
        title: 'Enterprise Management Information System',
        ndaImage: { src: '../PORTO%20PDF/05-case-study-management-information-system.png', badge: "NDA — can't show this one, huft :'(" },
        body: 'An internal enterprise platform standardizing data governance, accelerating cross-department workflows, and centralizing reporting.',
      },
      sections: [
        {
          type: 'flow',
          kicker: 'System Flow',
          title: 'From department input to audit',
          boxes: [
            { label: 'Cross-Department Input', tech: 'Forms & Validation' },
            { label: 'Backend Services', tech: 'API · RBAC' },
            { label: 'Central Database', tech: 'PostgreSQL' },
            { label: 'Dashboard & Monitoring', tech: 'Web App' },
            { label: 'Export & Audit', tech: 'Periodic Reports' },
          ],
          note: 'Department submissions flow through validated forms into role-guarded services, landing in a central database that feeds dashboards and audit-ready exports.',
        },
        {
          type: 'list',
          kicker: 'What I Did',
          title: 'My contributions',
          items: [
            'Built the cross-department dashboard and reporting modules.',
            'Implemented role-based access control (RBAC) mapped to the organizational structure.',
            'Designed the database schema and optimized queries for high-volume reports.',
            'Developed form validation and multi-level approval flows.',
          ],
          chips: ['PostgreSQL', 'REST API', 'RBAC', 'Web App'],
        },
      ],
    },
    {
      id: 'sme-pos',
      headerTitle: 'SME POS',
      headerTag: 'Under NDA',
      listTitle: 'SME POS — Hybrid Point-of-Sale for UMKM',
      listBlurb: 'Offline-first kasir platform with cloud sync, multi-payment integration, and a hybrid V2.0 upgrade path for Indonesian small businesses.',
      listTag: 'Backend · Under NDA',
      footer: 'Backend · Laravel · SQLite · REST API — Under NDA — Mzdane',
      hero: {
        kicker: 'TeknoKreasi — UMKM Solutions',
        title: 'SME POS: Hybrid Point-of-Sale for Indonesian Small Businesses',
        ndaImage: { src: '../PORTO%20PDF/Sme%20Pos%20Project/1.jpeg', badge: "NDA — can't show this one, huft :'(" },
        body: 'An offline-first POS platform for Indonesian SMEs — built to run without internet, sync to the cloud on demand, and integrate multiple payment channels automatically.',
      },
      sections: [
        {
          type: 'flow',
          kicker: 'System Architecture',
          title: 'Offline-first, cloud-ready',
          boxes: [
            { label: 'Transaction Input', tech: 'POS Desktop / Mobile' },
            { label: 'Local Storage', tech: 'SQLite · Offline-First' },
            { label: 'Sync Engine', tech: 'REST API · Delta Sync' },
            { label: 'Cloud Server', tech: 'Auto Backup · Monitoring' },
            { label: 'Dashboard & Reports', tech: 'Mobile · Web' },
          ],
          note: 'All transactions persist locally first — no internet required. The sync engine pushes deltas to the cloud when connectivity is available, keeping the desktop, mobile dashboard, and backup store consistent.',
        },
        {
          type: 'list',
          kicker: 'What I Did',
          title: 'My contributions',
          items: [
            'Built the offline-first sync engine handling delta reconciliation between local SQLite and cloud storage.',
            'Integrated multiple payment channels — Tunai, QRIS, Bank Transfer, and Debit/Credit — with automatic status callbacks.',
            'Designed the transaction and inventory database schema optimized for high-write, low-latency local operations.',
            'Developed the device licensing and activation system enforcing the two-device active limit per lifetime license.',
            'Built REST APIs consumed by the mobile dashboard for real-time sales monitoring and employee management.',
          ],
          chips: ['Laravel', 'SQLite', 'REST API', 'QRIS', 'Cloud Sync'],
        },
      ],
    },
  ],

  experience: {
    intro: 'I build digital systems for the government and public sector. from VR-based learning platforms and enterprise information systems to machine-learning models that drive business decisions. Comfortable working under strict compliance standards, formal documentation, and institutional handovers.',
    groups: [
      {
        title: 'Languages & Frameworks',
        column: 'left',
        items: [
          'Python (Scikit-Learn, CatBoost, Pandas)',
          'PHP (Laravel), JavaScript (Vue.js)',
          'C# (Unity) for VR simulation modules',
          'HTML, CSS (Tailwind), REST API',
        ],
      },
      {
        title: 'Data & Machine Learning',
        column: 'right',
        items: [
          'End-to-end data pipelines & feature engineering',
          'Model benchmarking & evaluation (F1, AUC-ROC)',
          'Dashboards & reporting (Power BI, Excel)',
          'Translating model output into business strategy',
        ],
      },
      {
        title: 'Databases & Tools',
        column: 'right',
        items: [
          'MySQL, PostgreSQL',
          'Git, Postman, Docker',
          'Jira & Trello for sprint collaboration',
        ],
      },
    ],
    note: 'Used to collaborating across roles — with project managers, designers, and institutional stakeholders — in agile cycles.',
  },

  education: [
    {
      id: 'transcript',
      period: '2021 — 2025',
      title: 'Budi Bakti School of Management',
      detail: 'Bachelor of Management (S1), Marketing Management concentration — Bogor',
      highlight: { lead: 'GPA 3.79', tail: ' / 4.00' },
      linkLabel: 'View transcript',
      doc: {
        kicker: 'Budi Bakti School of Management — Bogor',
        title: 'Academic Transcript',
        sub: 'Provisional transcript — Bachelor of Management (S1), GPA 3.79',
        images: [
          { src: 'transcript-1.png', alt: 'Provisional academic transcript of Muhammad Zidane Pusoko, Budi Bakti School of Management, GPA 3.79' },
        ],
      },
    },
    {
      id: 'toefl',
      period: '2026',
      title: 'TOEFL',
      detail: 'English proficiency — <span class="font-serif italic">Score 647</span>',
      linkLabel: 'View certificate',
      doc: {
        kicker: 'English Proficiency — 2026',
        title: 'TOEFL Certificate',
        sub: 'Score 647',
        images: [
          { src: 'toefl-1.png', alt: 'TOEFL certificate of Muhammad Zidane Pusoko with a score of 647' },
        ],
      },
    },
    {
      id: 'powerbi',
      period: '2026',
      title: 'Power BI Training',
      detail: 'Business intelligence & dashboarding training — certificate of participation',
      linkLabel: 'View certificate',
      doc: {
        kicker: 'Training — April 2026',
        title: 'Power BI Training Certificate',
        sub: 'Certificate No. 0006/TC/IV-2/2026',
        images: [
          { src: 'powerbi-1.png', alt: 'Power BI training certificate awarded to Muhammad Zidane Pusoko, April 2026' },
        ],
      },
    },
    {
      id: 'tripleten',
      period: '2024',
      title: 'Data Scientist Bootcamp',
      detail: 'TripleTen — 9-month program: Python, SQL, statistics, supervised & unsupervised ML, time series, NLP, computer vision',
      linkLabel: 'View certificate',
      doc: {
        kicker: 'TripleTen — August 2024',
        title: 'Data Scientist Bootcamp Certificate',
        sub: 'Certificate № 202402DSIND000096 — 9-month program',
        images: [
          { src: 'tripleten-1.png', alt: 'TripleTen Data Scientist Bootcamp certificate of completion awarded to Muhammad Zidane Pusoko' },
          { src: 'tripleten-2.png', alt: 'TripleTen curriculum page listing the bootcamp modules from basic Python through machine learning and computer vision' },
        ],
      },
    },
    {
      id: 'data-entry',
      period: '2024',
      title: 'Data Entry with Microsoft Excel',
      detail: 'Karier.mu, verified by Prakerja — 15 hours, score 95, graded <span class="italic">Sangat Baik</span>',
      linkLabel: 'View certificate',
      doc: {
        kicker: 'Karier.mu — Verified by Prakerja — 2024',
        title: 'Data Entry with Microsoft Excel',
        sub: '15 hours — score 95 — graded Sangat Baik',
        images: [
          { src: 'data-entry-1.png', alt: 'Karier.mu certificate of completion for Data Entry with Microsoft Excel, awarded to Muhammad Zidane P with a score of 95' },
          { src: 'data-entry-2.png', alt: 'Second page of the certificate listing the SKKNI competency units covered by the program' },
        ],
      },
    },
  ],

  contact: {
    title: "Let's<br>Work Together",
  },
};
