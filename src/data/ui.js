/**
 * The short words the layout itself says: section labels, button text, table
 * headings, the small print between the paragraphs.
 *
 * Longer prose lives in content.js, services.js and legal.js. What is here is
 * everything that used to be typed straight into a component, gathered so the
 * on-site editor can reach it like any other copy.
 */
export const ui = {
  /* --------------------------------------------------- shared chrome ---- */
  global: {
    skipLink: "Skip to content",
    workWithMe: "Work With Me",
    allServices: "All services",
    emailServices: "Email services",
    home: "Home",
    contactMe: "Contact me",
    sendEmail: "Send me an email",
    questions: "Questions",
    breadcrumb: "Breadcrumb",
    language: "Language",
    businessDetails: "Business details",
  },

  /* --------------------------------------------------------- header ----- */
  header: {
    brandLabel: "Emails by Andreea, home",
    primaryNav: "Primary",
    mobileNav: "Mobile",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    showServices: "Show all services",
    hideServices: "Hide services",
  },

  /* ---------------------------------------------------------- home ------ */
  /* The *Lines arrays are headings with authored breaks: one entry per line. */
  home: {
    metaTitle: "Ecommerce Email & SMS Marketing",
    metaDescription:
      "Email and SMS lifecycle marketing for established e-commerce brands: strategy, automation, deliverability and reporting by Andreea Păcurar.",
    heroLines: ["High-Performance", "Email Marketing", "for E-commerce", "Brands"],
    heroAlt: "Andreea Păcurar, e-mail and SMS lifecycle specialist, at her desk.",
    scroll: "Scroll",
    metricsLabel: "Work to date",
    // The vocabulary of the discipline, drawn from the services themselves.
    marquee: [
      "Lifecycle",
      "Retention",
      "Deliverability",
      "Automation",
      "Segmentation",
      "Customer Lifetime Value",
    ],
    brandsLabel: "Brands Managed",
    platformsLabel: "Certified Platforms",
    platformsNote: "Certified and fluent across the stack your brand already runs on.",
    servicesLines: ["Specialized email solutions", "for brands ready to", "dominate their niche."],
    outcomesLabel: "What it produces",
    outcomesLines: ["Three outcomes the channel", "is accountable for."],
    testimonialsLabel: "What my clients say",
    testimonialsLines: ["Trusted with the part of", "marketing brands actually own."],
    testimonialsLink: "Read all the testimonials",
    testimonialsChoose: "Choose a testimonial",
    testimonialsPrev: "Previous testimonial",
    testimonialsNext: "Next testimonial",
    starsOutOf: "out of 5 stars",
    newsletterLines: ["Notes from", "inside the inbox."],
    strategicLines: ["The Strategic Importance", "of Email Marketing"],
    chaptersLabel: "Chapters",
    finalLabel: "Next step",
    finalWords: ["Data.", "Strategy.", "Results."],
    meetLines: ["I architect the", "retention system,", "not just the", "campaigns."],
    meetAlt: "Andreea Păcurar, e-mail and SMS lifecycle specialist.",
    meetName: "Andreea Păcurar",
    meetRole: "E-mail & SMS Lifecycle Specialist",
    planeNew: "New message",
    planeTo: "To",
    planeSubject: "Let's talk about your email channel",
    planeSend: "Send",
  },

  /* --------------------------------------------------------- footer ----- */
  footer: {
    navLabel: "Footer",
    statement:
      "Email and SMS lifecycle systems for established e-commerce brands, built so retention becomes the most predictable line in the business.",
    newsletterLabel: "Subscribe to my newsletter",
    signupCopy: "Noteworthy news and fresh e-commerce insights, a few times a year.",
    colServices: "Email Services",
    colDiscover: "Discover",
    colPolicies: "Policies",
    colElsewhere: "Elsewhere",
    discover: [
      { label: "Journal", to: "/blog" },
      { label: "About Me", to: "/about" },
      { label: "Reviews", to: "/reviews" },
      { label: "Contact Me", to: "/contact" },
    ],
  },

  /* ------------------------------------------------ newsletter form ----- */
  form: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@brand.com",
    nameMissing: "Please add your name.",
    emailMissing: "Please add your email address.",
    emailInvalid: "That doesn't look like a valid email address.",
    submit: "Subscribe",
    sending: "Sending…",
    sent: "You are on the list, thank you.",
    drafted: "Your mail app should have opened with the message ready, press send.",
    failed: "The message couldn't be sent just now.",
    leaveEmpty: "Leave this field empty",
    noteBefore: "Your details go straight to Andreea at",
    noteAfter: "and are never shared.",
    draftSubject: "Newsletter subscription",
    draftBody: "Please add me to the Emails by Andreea newsletter.",
  },

  /* -------------------------------------------------- cookie banner ----- */
  cookie: {
    label: "Cookie consent",
    text: "We use analytics and marketing cookies (Google Analytics, Meta Pixel) to measure our campaigns. See the",
    policy: "Cookie Policy",
    decline: "Decline",
    accept: "Accept",
  },

  /* ------------------------------------------------------- services ----- */
  services: {
    crumb: "Services",
    pillarLabel: "Pillar",
    whoLabel: "Who this is for",
    structureLabel: "Structure",
    coreLabel: "Core services",
    allLabel: "All nine services",
    caseLabel: "The case",
    detailLabel: "In detail",
    scopeLabel: "Scope",
    deliverablesLabel: "Deliverables",
    nextLabel: "Where this leads next",
    answered: "answered", // follows the service's name: "Audit, answered"
    indexFaqTitle: "Email marketing, answered",
  },

  /* ---------------------------------------------------------- about ----- */
  about: {
    howLabel: "How I work",
    credentialsLabel: "Credentials",
    credentialsHeading: "Verified expertise",
    crumb: "About Me",
    storyLines: ["From junior", "to expert."],
    certificateAlt: "{name} awarded to Andreea Păcurar",
    platformsLabel: "Certified and fluent across",
  },

  /* -------------------------------------------------------- reviews ----- */
  /* Words in {braces}, here and below, are filled in by the page. */
  reviews: {
    crumb: "Reviews",
    listLabel: "Client reviews",
    summary: "Rated {value} out of {best} across {count} published reviews.",
    note: "{count} published reviews from brands across the US, UK and EU. Nothing on this page is composed or incentivised, each one was given by a client Andreea worked with directly.",
  },

  /* -------------------------------------------------------- contact ----- */
  contact: {
    crumb: "Contact Me",
    directLabel: "Direct",
    elsewhereLabel: "Elsewhere",
    howLabel: "How this works",
    how: "Your message goes straight to {email}. Andreea replies to the address you give, usually with a question or two about where your email channel is now.",
    aboutLegend: "About you",
    interestsLegend: "What you're interested in",
    messageLegend: "Your message",
    name: "Contact name",
    email: "Your company's email",
    company: "Company",
    website: "Your company's website",
    phone: "Contact phone / WhatsApp",
    message: "Where is your email channel now, and what's getting in the way?",
    consent:
      "I'm happy for Andreea to use these details to reply to my enquiry, as described in the",
    consentPolicy: "Privacy Policy",
    nameMissing: "Please tell me your name.",
    emailMissing: "Please add an email address so I can reply.",
    emailInvalid: "That doesn't look like a valid email address.",
    messageMissing: "Please add a short message.",
    consentMissing: "Please confirm you're happy for me to reply.",
    submit: "Send enquiry",
    sending: "Sending…",
    sent: "Sent, thank you. Your enquiry is in Andreea's inbox and she'll reply to the address you gave.",
    drafted:
      "Your mail app should have opened with everything filled in, press send and it's on its way.",
    failed: "The message couldn't be sent just now.",
    leaveEmpty: "Leave this field empty",
    draftSubject: "Enquiry from",
    draftName: "Name",
    draftCompany: "Company",
    draftWebsite: "Website",
    draftEmail: "Email",
    draftPhone: "Phone / WhatsApp",
    draftInterests: "Services of interest",
  },

  /* ---------------------------------------------------------- legal ----- */
  legal: {
    eyebrow: "Policies",
    tocLabel: "On this page",
    closingTitle: "Still want to talk about email?",
    closingCopy:
      "The policies are the boring part. The interesting part is what your retention channel could be doing.",
    closingCta: "Contact Me",
    contents: "Contents",
    colName: "Name",
    colPurpose: "Purpose",
    colProvider: "Provider",
    colType: "Type",
    colExpires: "Expires",
    questionsNote: "Questions about this policy? Email",
  },

  /* --------------------------------------------------------- journal ---- */
  blog: {
    metaTitle: "Email Marketing Blog for Ecommerce",
    metaDescription:
      "Articles on email and SMS marketing for e-commerce brands: deliverability, retention, automation and the metrics behind them.",
    eyebrow: "Journal",
    heading: "Notes from inside the inbox.",
    lead: "Working notes on retention, deliverability and the systems that make email a predictable revenue line.",
    closingTitle: "Rather talk than read?",
    closingCopy: "Tell me where your email channel is now and what's getting in the way.",
    closingCta: "Contact Me",
    off: "The journal isn't connected to the content platform yet. Once the CMS project id is set, articles published there appear here automatically.",
    offHint: "Set VITE_SANITY_PROJECT_ID in .env and redeploy.",
    allArticles: "All articles",
    loading: "Loading articles…",
    failed: "The articles couldn't be loaded just now. Please try again shortly.",
    empty: "No articles published yet, the first one is coming.",
    postFailed: "This article couldn't be loaded just now.",
    by: "By",
    authorLabel: "About the author",
    // Every fact here is stated on the About page.
    authorBio:
      "I am an email and SMS lifecycle specialist for established e-commerce brands, with over 4 years of hands-on experience. I build human-first email systems for brands across the US, UK, and Europe, and I hold specialized certifications in platform utilization, strategy, and deliverability.",
    authorLink: "More about me",
    relatedServices: "Related services",
    otherArticles: "Other articles",
    fromJournal: "From the journal",
  },

  /* ------------------------------------------------------- not found ---- */
  notFound: {
    metaTitle: "Page not found",
    metaDescription: "That page doesn't exist. Head back to the homepage or pick a service.",
    label: "Undeliverable",
    heading: "This one bounced.",
    copy: "The page you were after doesn't exist. Here's the rest of the site.",
    back: "Back to home",
  },
};
