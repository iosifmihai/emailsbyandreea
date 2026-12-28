/**
 * The Romanian words: the homepage and the layout around every Romanian page.
 *
 * Same names and shapes as the English modules, so a component reads either
 * without knowing which. Every fact mirrors the English copy: change a claim
 * there first. Links (`to`) stay English addresses; useI18n's `path` swaps in
 * the Romanian one once routeMap.js says it is published.
 *
 * Contact details, the business identity, metric values and client reviews are
 * not repeated here: they are shared by both languages.
 */
export const ro = {
  site: { role: "Specialistă în lifecycle email și SMS" },

  primaryNav: [
    { label: "Acasă", to: "/" },
    { label: "Servicii", to: "/services" },
    { label: "Jurnal", to: "/blog" },
    { label: "Recenzii", to: "/reviews" },
    { label: "Despre", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],

  legalNav: [
    { label: "Politica de confidențialitate", to: "/privacy-policy" },
    { label: "Politica de cookie-uri", to: "/cookie-policy" },
    { label: "Limitarea răspunderii", to: "/disclaimer" },
    { label: "Termeni și condiții", to: "/terms-and-conditions" },
  ],

  ui: {
    global: {
      skipLink: "Sari la conținut",
      workWithMe: "Lucrează cu mine",
      allServices: "Toate serviciile",
      emailServices: "Servicii de email",
      home: "Acasă",
      breadcrumb: "Fir de navigare",
      language: "Limba",
    },

    header: {
      brandLabel: "Emails by Andreea, acasă",
      primaryNav: "Principală",
      mobileNav: "Mobil",
      openMenu: "Deschide meniul",
      closeMenu: "Închide meniul",
      showServices: "Arată toate serviciile",
      hideServices: "Ascunde serviciile",
    },

    home: {
      metaTitle: "Email & SMS marketing pentru e-commerce",
      metaDescription:
        "Email și SMS marketing pentru branduri de e-commerce consacrate: strategie, automatizări, livrabilitate și raportare, cu Andreea Păcurar.",
      heroLines: ["Email marketing", "performant", "pentru branduri", "de e-commerce"],
      heroAlt: "Andreea Păcurar, specialistă în lifecycle email și SMS, la biroul ei.",
      scroll: "Derulează",
      metricsLabel: "Până acum",
      marquee: [
        "Lifecycle",
        "Retenție",
        "Livrabilitate",
        "Automatizare",
        "Segmentare",
        "Customer Lifetime Value",
      ],
      meetLines: ["Construiesc", "sistemul de", "retenție, nu doar", "campaniile."],
      meetAlt: "Andreea Păcurar, specialistă în lifecycle email și SMS.",
      meetName: "Andreea Păcurar",
      meetRole: "Specialistă în lifecycle email și SMS",
      platformsLabel: "Platforme certificate",
      platformsNote:
        "Am certificări și lucrez fluent cu platformele pe care brandul tău le folosește deja.",
      servicesLines: ["Soluții de email specializate", "pentru branduri gata", "să își domine nișa."],
      brandsLabel: "Branduri gestionate",
      testimonialsLabel: "Ce spun clienții mei",
      testimonialsLines: ["Branduri care îmi încredințează", "canalul care chiar le aparține."],
      testimonialsLink: "Citește toate recenziile",
      testimonialsChoose: "Alege o recenzie",
      testimonialsPrev: "Recenzia anterioară",
      testimonialsNext: "Recenzia următoare",
      starsOutOf: "din 5 stele",
      newsletterLines: ["Note din", "interiorul inboxului."],
      outcomesLabel: "Ce produce",
      outcomesLines: ["Trei rezultate de care", "răspunde acest canal."],
      strategicLines: ["Importanța strategică", "a email marketingului"],
      chaptersLabel: "Capitole",
      finalLabel: "Următorul pas",
      finalWords: ["Date.", "Strategie.", "Rezultate."],
      planeNew: "Mesaj nou",
      planeTo: "Către",
      planeSubject: "Hai să vorbim despre canalul tău de email",
      planeSend: "Trimite",
    },

    footer: {
      navLabel: "Subsol",
      statement:
        "Sisteme de lifecycle email și SMS pentru branduri de e-commerce consacrate, construite ca retenția să devină cea mai predictibilă sursă de venit din afacere.",
      newsletterLabel: "Abonează-te la newsletter",
      signupCopy: "Noutăți relevante și idei proaspete din e-commerce, de câteva ori pe an.",
      colServices: "Servicii de email",
      colDiscover: "Descoperă",
      colPolicies: "Politici",
      colElsewhere: "Mă găsești și pe",
      discover: [
        { label: "Jurnal", to: "/blog" },
        { label: "Despre mine", to: "/about" },
        { label: "Recenzii", to: "/reviews" },
        { label: "Contact", to: "/contact" },
      ],
    },

    form: {
      name: "Nume",
      namePlaceholder: "Numele tău",
      email: "Email",
      emailPlaceholder: "tu@brand.ro",
      nameMissing: "Te rog să îți scrii numele.",
      emailMissing: "Te rog să îți scrii adresa de email.",
      emailInvalid: "Adresa de email nu pare validă.",
      submit: "Mă abonez",
      sending: "Se trimite…",
      sent: "Ești pe listă, mulțumesc.",
      drafted:
        "Aplicația ta de email ar trebui să se fi deschis cu mesajul pregătit. Mai trebuie doar să îl trimiți.",
      failed: "Mesajul nu a putut fi trimis acum.",
      leaveEmpty: "Lasă acest câmp gol",
      noteBefore: "Datele tale ajung direct la Andreea, la",
      noteAfter: "și nu sunt transmise niciodată altcuiva.",
      draftSubject: "Abonare la newsletter",
      draftBody: "Te rog să mă adaugi la newsletterul Emails by Andreea.",
    },

    cookie: {
      label: "Consimțământ pentru cookie-uri",
      text: "Folosim cookie-uri de analiză și marketing (Google Analytics, Meta Pixel) ca să măsurăm campaniile. Detalii găsești în",
      policy: "Politica de cookie-uri",
      decline: "Refuz",
      accept: "Accept",
    },
  },

  hero: {
    eyebrow: "Sisteme de lifecycle pentru email și SMS",
    sub: "Soluția ta de email marketing pentru succes. Construiesc strategii profitabile care susțin retenția și cresc Customer Lifetime Value.",
    cta: { label: "Lucrează cu mine", to: "/contact" },
    secondary: { label: "Vezi serviciile", to: "/services" },
  },

  // Labels only, in the order of the English metrics, which hold the values.
  metrics: [
    { label: "Conturi gestionate" },
    { label: "Newslettere trimise" },
    { label: "Campanii realizate" },
  ],

  meetMe: {
    label: "Să facem cunoștință",
    bio: [
      "Sunt Andreea, specialistă în email marketing, și construiesc sisteme performante pentru branduri de e-commerce consacrate.",
      "Cu peste 4 ani de experiență practică, fac legătura între storytellingul creativ și strategia bazată pe date. Abordarea mea e simplă: tratez emailul ca pe o sursă principală de profit și mă asigur că fiecare campanie și fiecare automatizare reflectă caracterul premium al brandului tău.",
    ],
    cta: { label: "Află mai multe", to: "/about" },
  },

  servicesIntro: {
    label: "Descoperă serviciile mele",
    copy: "Construiesc sisteme de automatizare personalizate, cu omul pe primul loc, care leagă storytellingul creativ de o creștere măsurabilă a veniturilor.",
    cta: { label: "Descoperă serviciile de email", to: "/services" },
  },

  services: [
    {
      slug: "audit",
      name: "Audit",
      summary:
        "O analiză completă a livrabilității, a flow-urilor, a segmentării și a conținutului, care arată exact unde pierzi venituri.",
    },
    {
      slug: "strategy",
      name: "Strategie",
      summary:
        "Un plan la nivel de management care ghidează ecosistemul tău de retenție în următoarele 6-12 luni, legat direct de KPI-urile afacerii tale.",
    },
    {
      slug: "account-setup",
      name: "Configurare cont",
      summary:
        "Arhitectura tehnică a platformei tale de email, configurată pentru livrabilitate maximă și date corecte încă de la prima trimitere.",
    },
    {
      slug: "automation-setup",
      name: "Configurare automatizări",
      summary:
        "Flow-uri gândite ca un sistem pentru tot ciclul de viață al clientului: Welcome, Abandoned Cart, Post-Purchase și Winback, construite ca să consolideze retenția în timp.",
    },
    {
      slug: "flow-optimization",
      name: "Optimizare flow-uri",
      summary:
        "Refac secvențele active, de la timing și filtre logice la textele pentru clienții cu intenție mare de cumpărare, ca să crească Revenue Per Recipient și rata de conversie.",
    },
    {
      slug: "newsletters",
      name: "Newslettere",
      summary:
        "Motorul editorial: calendar, segmentare, texte, testare și verificare pentru 4-8 trimiteri cu impact mare pe lună.",
    },
    {
      slug: "pop-up-implementation",
      name: "Configurare pop-up-uri",
      summary:
        "Captare bazată pe comportament, gândită să treacă de nivelul de bază de 3-8% spre 10-15% și conectată direct la flow-urile de onboarding.",
    },
    {
      slug: "sms-marketing",
      name: "SMS marketing",
      summary:
        "Un canal SMS conform cu regulile și care aduce venituri, coordonat cu emailul, adesea cu ~10-20% din veniturile totale din lifecycle.",
    },
    {
      slug: "reporting",
      name: "Raportare",
      summary:
        "Rapoarte pe baza cărora poți lua decizii despre venituri, creștere și sănătatea contului. Fiecare ciclu se încheie cu un plan clar pe 90 de zile.",
    },
  ],

  newsletter: {
    label: "Abonează-te la newsletter",
    copy: "Explorează evoluția comunicării digitale printr-o selecție de noutăți relevante și idei proaspete din e-commerce.",
  },

  outcomes: [
    {
      n: "01",
      title: "Creșterea veniturilor și a CLTV",
      copy: "Legi direct performanța emailurilor de creșterea vânzărilor și de un Customer Lifetime Value mai mare.",
    },
    {
      n: "02",
      title: "Clienți mai loiali",
      copy: "Trimiți conținut relevant, care aduce cumpărări repetate și o implicare măsurabilă a publicului.",
    },
    {
      n: "03",
      title: "Automatizare strategică",
      copy: "Implementezi flow-uri și segmentare bazate pe date, cu rapoarte care îți arată randamentul investiției (ROI).",
    },
  ],

  strategic: {
    label: "Pe termen lung",
    intro:
      "Pe piața DTC aglomerată, un email marketing performant nu este un canal secundar. Este o sursă principală de profit, care îți aparține și de care depind rezistența brandului și potențialul lui de creștere. Planific, construiesc și optimizez acest canal, astfel încât brandul tău să se bazeze mai puțin pe platformele de publicitate, care sunt imprevizibile.",
    // Same ids as the English chapters: they are anchors, not prose.
    chapters: [
      {
        id: "predictability",
        n: "01",
        title: "Venituri predictibile, sub controlul tău",
        copy: "Spre deosebire de reclamele plătite, care fluctuează, o bază de date de email este un activ valoros, aflat complet sub controlul brandului. O abordare strategică, bazată pe date, ajută la transformarea acestui activ într-o sursă de venit mai stabilă și mai eficientă din punct de vedere al costurilor.",
        points: [
          {
            title: "Valorificarea clienților existenți",
            copy: "Sistemele de retenție construite cu precizie cresc eficiența bazei de clienți pe care o ai deja. Generează venituri cu marjă mare, la un cost de achiziție minim, și întăresc direct profitabilitatea.",
          },
          {
            title: "Protecție față de schimbările pieței",
            copy: "Cu flow-uri optimizate avansat și segmentare detaliată, brandurile pot depinde mai puțin de costurile tot mai mari ale reclamelor. Ai un canal care îți aparține, indiferent ce se întâmplă cu algoritmii platformelor sau cu bugetele de publicitate.",
          },
        ],
      },
      {
        id: "clv",
        n: "02",
        title: "Un Customer Lifetime Value mai mare",
        copy: "Retenția clienților este motorul principal al unei creșteri sustenabile, pe termen lung. O abordare strategică, gândită ca sistem, transformă simplele tranzacții în loialitate de durată și în venituri recurente predictibile.",
        points: [
          {
            title: "Arhitectură avansată de retenție",
            copy: "Sistemele de comunicare automatizată se concentrează pe relația de după cumpărare, pe mesaje de loialitate personalizate și pe cicluri de recomandă optimizate, ca să crească sistematic suma totală cheltuită de fiecare client.",
          },
          {
            title: "O strategie cu omul pe primul loc",
            copy: "Fiecare punct de contact este gândit să fie relevant și util din prima. Așa se construiește o încredere măsurabilă, pierzi mai puțini clienți, iar cei care au cumpărat o singură dată devin susținători valoroși ai brandului.",
          },
        ],
      },
      {
        id: "inbox",
        n: "03",
        title: "Emailuri care ajung în inbox",
        copy: "Un email strategic este eficient doar dacă ajunge în inboxul principal. Gestionarea profesionistă a livrabilității ajută la protejarea reputației digitale a brandului și susține impactul campaniilor.",
        points: [
          {
            title: "Protejarea reputației de expeditor",
            copy: "Configurările tehnice avansate și regulile stricte de igienă a listei protejează sănătatea domeniului. Astfel susțin o plasare mai bună în inbox la toți marii furnizori de email.",
          },
          {
            title: "Încredere care se poate măsura",
            copy: "Livrarea constantă în inbox este baza unui engagement ridicat. Cu o strategie de livrabilitate bine pusă la punct, brandurile văd cum ajung campaniile la destinatari și pot rezolva problemele din timp.",
          },
        ],
      },
    ],
  },

  finalCta: {
    copy: "Hai să vorbim despre cum integrezi un sistem de email performant în ecosistemul brandului tău, pentru venituri sustenabile.",
    cta: { label: "Contactează-mă", to: "/contact" },
  },
};
