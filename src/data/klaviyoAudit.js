/**
 * The words of /services/klaviyo-audit. English only, with no Romanian pair in
 * routeMap.js. It is the Audit service seen from inside a Klaviyo account, not
 * a tenth service, so it stays out of services.js and of "All nine services".
 *
 * The timing, access and follow-up terms repeat those of /services/audit: change
 * them together. The three certificates come from credentials.js. No Klaviyo
 * partner status is claimed, so do not add one without proof from the owner.
 */
export const klaviyoAuditPage = {
  name: "Klaviyo Audit",
  metaTitle: "Klaviyo Audit for Ecommerce",
  metaDescription:
    "Klaviyo account audit for online stores: settings, data, deliverability, flows, campaigns, forms and metrics, with a clear list of what to fix first.",
  eyebrow: "Klaviyo Audit",
  headline: "Klaviyo Account Audit for E-commerce Brands",
  intro:
    "I go through your whole Klaviyo account, from settings and database to flows, newsletters and metrics. You receive a report on what works, what doesn't, and what to fix first.",

  checks: {
    label: "What I check",
    heading: "Your whole Klaviyo account, area by area",
    items: [
      {
        title: "Account settings",
        copy: "Sender details, sending domain, attribution settings, UTM tracking and Smart Sending: the defaults that affect every message you send.",
      },
      {
        title: "Store integration and data",
        copy: "Whether your store sends the right events to Klaviyo, such as viewed product, started checkout and placed order, and whether flows and reports can rely on them.",
      },
      {
        title: "Database and segments",
        copy: "Lists, consent, inactive and suppressed profiles, and how your segments are defined and used.",
      },
      {
        title: "Deliverability",
        copy: "SPF, DKIM and DMARC authentication, bounce, spam complaint and unsubscribe rates, and how you send to people who have stopped engaging.",
      },
      {
        title: "Flows",
        copy: "Which automations are live and which are missing, from welcome and abandoned cart to post-purchase and winback, plus their triggers, filters, timing and content.",
      },
      {
        title: "Newsletters and campaigns",
        copy: "Sending frequency, audience selection, subject lines, copy, design on mobile, and the A/B tests you have run.",
      },
      {
        title: "Sign-up forms",
        copy: "Pop-ups and embedded forms: when they appear, who sees them, how they convert, and whether new subscribers enter the right flow.",
      },
      {
        title: "Metrics and reporting",
        copy: "Revenue from flows and campaigns, conversion rate, revenue per recipient and list growth, read together with your store's data.",
      },
    ],
  },

  deliverables: {
    label: "Deliverables",
    heading: "What you receive",
    points: [
      "A detailed account report covering the current state of your Klaviyo account, the risks, the opportunities and your baseline KPIs.",
      "A prioritized roadmap that sets effort against impact, so your team knows what to work on first and what can wait.",
      "Recommendations for the flows, tests and technical fixes to work through, with a clear way to measure each change.",
    ],
  },

  fit: {
    label: "Who this is for",
    heading: "For online stores already sending with Klaviyo",
    points: [
      "Your flows are live, but their results have plateaued and you don't know what to change first.",
      "Your campaign performance is declining, or you suspect your emails are landing in spam.",
      "You have taken over an account built by someone else and want to know what is really in it.",
      "Your team can make the changes, but needs an outside view and a clear order of priorities.",
    ],
  },

  process: {
    label: "Timing",
    heading: "Typically 2 to 3 weeks from account access",
    steps: [
      {
        title: "You tell me about your account",
        copy: "Write to me through the contact form with your store's website and what concerns you most about your Klaviyo account.",
      },
      {
        title: "You give me read-only access",
        copy: "I need read-only access to Klaviyo and high-level performance data from your store platform, such as Shopify. The 2 to 3 weeks start once I have both.",
      },
      {
        title: "I analyze the account",
        copy: "I review each area listed above and compare what Klaviyo reports with your store's data.",
      },
      {
        title: "You receive the report and roadmap",
        copy: "Your team can carry out the changes, or we can discuss having me do it.",
      },
    ],
  },

  credentials: {
    label: "Credentials",
    heading: "Three Klaviyo certificates",
    copy: "I have over 4 years of hands-on experience in email marketing and hold Klaviyo certificates in omnichannel strategy, product and deliverability.",
  },

  faqTitle: "Klaviyo audit, answered",
  faqs: [
    {
      q: "What is a Klaviyo audit?",
      a: "It is a review of your entire Klaviyo account: settings, store integration, database, deliverability, flows, campaigns, sign-up forms and metrics. It shows what is holding the account back and in what order to fix it.",
    },
    {
      q: "How is this different from the general email audit?",
      a: "The general Audit page describes how I review an email program on any platform. This page shows what that review covers when your account is in Klaviyo, down to its own settings, events, segments, flows and forms.",
    },
    {
      q: "How long does a Klaviyo audit take?",
      a: "It typically takes 2 to 3 weeks from the moment I receive the necessary access. That leaves time for the data analysis, the technical review and the roadmap.",
    },
    {
      q: "What access do you need to my Klaviyo account?",
      a: "Read-only access to Klaviyo, plus high-level performance data from your e-commerce platform. You can invite me as a user, so you never need to share a password. All data is handled confidentially.",
    },
    {
      q: "Will you change anything in my account during the audit?",
      a: "No. The audit is a diagnosis and read-only access is enough for it. Your flows, campaigns and forms keep running as they are.",
    },
    {
      q: "Can you implement the recommendations afterwards?",
      a: "Yes, as a separate service. The roadmap is our starting point, and the minimum duration for ongoing work is 1 month.",
    },
    {
      q: "How much does an audit cost?",
      a: "My audit prices and conditions are published on the Audit page, including a simpler audit that is free. Tell me about your Klaviyo account through the contact form and I'll confirm which option fits before we start.",
    },
  ],

  // Slugs of the services listed on the page, in order.
  related: ["audit", "flow-optimization", "account-setup"],
  relatedLabel: "Related services",

  closing: {
    title: "Want to know what is happening in your Klaviyo account?",
    copy: "Tell me about your store and what concerns you most. I'll tell you honestly whether an audit is the right first step.",
    cta: { label: "Request a Klaviyo Audit", to: "/contact" },
  },
};
