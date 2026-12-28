/**
 * Page copy, taken from emailsbyandreea.com. Where copy has been lightly
 * edited it is only for hierarchy and scannability — no claim, figure or
 * meaning has been changed, and nothing has been added that the source
 * does not support.
 */

/* ============================================================== home === */

export const hero = {
  eyebrow: "E-mail & SMS lifecycle systems",
  headline: "High-Performance Email Marketing for E-commerce Brands",
  sub: "Your email marketing solution to success. Building profitable strategies that drive retention and boost Customer Lifetime Value.",
  cta: { label: "Work With Me", to: "/contact" },
  secondary: { label: "See the services", to: "/services" },
};

export const meetMe = {
  label: "Meet me",
  heading: "I architect the retention system, not just the campaigns.",
  bio: [
    "I'm Andreea, an E-mail Marketing Specialist dedicated to architecting high-performance systems for established e-commerce brands.",
    "With over 4 years of hands-on experience, I bridge the gap between creative storytelling and data-driven strategy. My approach is simple: I treat your email ecosystem as a primary profit driver, ensuring every campaign and automation reflects the premium nature of your brand.",
  ],
  cta: { label: "Find Out More", to: "/about" },
  portrait: {
    src: "/assets/brand/portrait-home.png",
    alt: "Andreea Păcurar, e-mail and SMS lifecycle specialist, standing at a desk with a laptop.",
  },
};

export const servicesIntro = {
  label: "Discover My Services",
  heading: "Specialized email solutions for brands ready to dominate their niche.",
  copy: "I build custom, human-first automation systems that bridge the gap between creative storytelling and measurable revenue lift.",
  cta: { label: "Discover My Email Services", to: "/services" },
};

export const newsletter = {
  label: "Subscribe to my newsletter",
  heading: "Notes from inside the inbox.",
  copy: "Explore the evolution of digital communication through a curation of noteworthy news and fresh e-commerce insights.",
  note: "Your details go straight to Andreea and are never shared.",
};

export const outcomes = [
  {
    n: "01",
    title: "Revenue & CLTV Growth",
    copy: "Directly attribute email performance to increased sales and higher Customer Lifetime Value.",
  },
  {
    n: "02",
    title: "Deepened Customer Loyalty",
    copy: "Deliver targeted content that drives repeat purchases and measurable audience engagement.",
  },
  {
    n: "03",
    title: "Strategic Automation",
    copy: "Implement data-driven flows and segmentation, with reporting that shows your Return on Investment (ROI).",
  },
];

export const strategic = {
  label: "The long view",
  heading: "The Strategic Importance of Email Marketing",
  intro:
    "In the crowded DTC landscape, high-performance email marketing is not a secondary channel; it is a primary, owned profit driver that dictates brand resilience and scaling potential. I plan, build, and optimize this channel so your brand relies less on volatile ad platforms.",
  chapters: [
    {
      id: "predictability",
      n: "01",
      title: "Revenue Predictability and Control",
      copy: "Unlike volatile paid media, an email database is a high-value asset under total brand control. Strategic, data-driven frameworks help turn this asset into a steadier, more cost-effective source of revenue.",
      points: [
        {
          title: "Maximizing Organic Value",
          copy: "Precision-engineered retention systems elevate the efficiency of the existing customer base. This generates high-margin revenue at a minimal Customer Acquisition Cost, directly strengthening overall profitability.",
        },
        {
          title: "Insulation from External Market Volatility",
          copy: "By implementing advanced flow optimizations and granular segmentation, brands can reduce their reliance on rising ad costs. This architecture gives you a channel you own, whatever happens to platform algorithms or ad budgets.",
        },
      ],
    },
    {
      id: "clv",
      n: "02",
      title: "Deepening Customer Lifetime Value",
      copy: "Customer retention is the primary engine for sustainable, long-term growth. A strategic, system-oriented approach transforms transactional interactions into enduring brand loyalty and predictable recurring revenue.",
      points: [
        {
          title: "Advanced Retention Architecture",
          copy: "The implementation of automated communication systems focuses on post-purchase engagement, personalized loyalty triggers, and optimized re-ordering cycles to systematically increase cumulative customer spend.",
        },
        {
          title: "Human-First Strategic Connection",
          copy: "Every touchpoint is engineered to provide immediate relevance and value. This framework builds measurable trust, minimizes churn, and converts one-time buyers into high-value brand advocates.",
        },
      ],
    },
    {
      id: "inbox",
      n: "03",
      title: "Achieving Flawless Inbox Placement",
      copy: "A strategic email is only effective if it reaches the primary inbox. Professional deliverability management helps protect the brand's digital reputation and supports overall campaign impact.",
      points: [
        {
          title: "Securing Sender Reputation",
          copy: "Advanced technical frameworks and strict hygiene protocols are implemented to safeguard domain health. This supports better inbox placement across all major email service providers.",
        },
        {
          title: "Building Measurable Trust",
          copy: "Consistent inbox delivery is the foundation of high engagement. With a refined deliverability strategy, brands can see how their campaigns are landing and act on problems early.",
        },
      ],
    },
  ],
};

export const finalCta = {
  heading: "Data. Strategy. Results.",
  copy: "Let's discuss how to integrate high-performance email architecture into your brand's ecosystem to drive sustainable revenue.",
  cta: { label: "Contact Me", to: "/contact" },
};

/* ========================================================== services === */

export const servicesPage = {
  metaTitle: "Ecommerce Email & SMS Services",
  metaDescription:
    "Email and SMS services for e-commerce: audit, strategy, setup, automation, flow optimization, newsletters, pop-ups, SMS and reporting.",
  heading: "Email Marketing Services",
  intro:
    "Email and SMS give you a direct line to customers who have chosen to hear from you. I architect system-first lifecycle programs that bring together intelligent audience segmentation, precise attribution, and automation, all designed around Customer Lifetime Value.",
  positioning: {
    heading: "Revenue-Accelerating E-mail & SMS for Established E-commerce",
    copy: "I partner with established, fast-growing e-commerce brands to build lifecycle channels on a scalable, data-driven architecture. You receive the strategy, the technical setup, and clear reporting on what email and SMS contribute to your revenue.",
    points: [
      {
        title: "Full-Spectrum Channel Management",
        copy: "I provide end-to-end oversight of your email ecosystem, from initial account takeover and database hygiene to advanced segmentation and automation optimization. Every element, including newsletter strategy, pop-up conversion design, and rigorous testing cadences, is engineered to drive performance.",
      },
      {
        title: "Integrated SMS Strategy",
        copy: "To complement your email efforts, I architect SMS lifecycle strategies that ensure timely, compliant conversions and a seamless multi-channel customer experience.",
      },
    ],
  },
  pillarsIntro: {
    heading: "The Four Pillars of Profitable Communication",
    copy: "My services are structured across four critical areas, ensuring comprehensive management from data integrity to revenue attribution.",
  },
  // English only: the page it leads to has no Romanian version.
  specialist: {
    label: "Using Klaviyo? See the Klaviyo audit",
    to: "/services/klaviyo-audit",
  },
  faqs: [
    {
      q: "What is email marketing?",
      a: "Email marketing is the digital strategy of sending commercial messages to groups of people via email. For e-commerce, it involves using a subscriber list to nurture relationships, drive sales through promotions, and increase repeat purchases using targeted segmentation and automation.",
    },
    {
      q: "Why is email marketing critical for my business?",
      a: "Email marketing is the most direct channel to your customers, typically offering the highest ROI of any digital marketing strategy. It allows you to own your audience, increase Customer Lifetime Value (CLV), and generate predictable revenue without relying on algorithm changes or rising ad costs.",
    },
    {
      q: "Which email platforms do you work with?",
      a: "I specialize in a wide range of top-tier platforms to suit diverse e-commerce needs, including Klaviyo, Mailchimp, theMarketer, Omnisend, AWeber, Beehiiv, HubSpot, and Sendy. My expertise ensures that regardless of your current platform, I can optimize its capabilities for maximum e-commerce revenue, specializing in advanced integrations and strategic migrations.",
    },
    {
      q: "What is the difference between Campaigns and Flows?",
      a: "Flows are automated emails triggered by specific customer actions (e.g., abandoning a cart, making a purchase) that generate revenue 24/7 in the background. Campaigns are one-time, manual broadcasts (newsletters) sent to specific segments for promotions, product launches, or brand storytelling.",
    },
    {
      q: "Do you handle design and copywriting?",
      a: "Yes. My services are comprehensive. I provide strategic copywriting designed to convert and mobile-responsive design implementation that aligns strictly with your brand guidelines.",
    },
    {
      q: "How do you measure success?",
      a: "I focus on revenue-driven metrics: Total Revenue attributed to Email/SMS, percentage of total revenue (targeting 25–40%), Conversion Rates, and Revenue Per Recipient (RPR). I also closely monitor deliverability health to ensure long-term domain reputation.",
    },
    {
      q: "How long does it take to see results?",
      a: "While every business is different, optimizations to automated flows (like Abandoned Cart) often produce immediate revenue lifts within the first 30 days. Full strategic implementation and list warming typically show significant, consistent growth within 3–6 months. These are typical timelines, not a required commitment: the minimum duration for ongoing work is 1 month.",
    },
    {
      q: "How much does an audit cost, and is there a minimum duration?",
      a: "The advanced audit costs €200. There is also a simpler audit, free of charge, which you can apply for through the contact form. If we continue with ongoing work, the minimum duration is 1 month.",
    },
  ],
  closing: {
    heading: "Your next level of growth starts here.",
    copy: "Partner with me and put your customer data to work across email and SMS.",
    cta: { label: "Work With Me", to: "/contact" },
  },
};

/* ================================================== commercial terms === */

/* Confirmed by the owner. Shown on /services, /services/audit and /contact;
   the FAQs on the two service pages repeat these values. */
export const commercialTerms = {
  label: "Good to know",
  heading: "Prices and conditions, in plain words",
  points: [
    {
      title: "Advanced audit: €200",
      copy: "The full-spectrum audit of your email program, with a detailed account report and a prioritized roadmap.",
    },
    {
      title: "Simpler audit: free",
      copy: "Not ready for the advanced audit? You can apply for a simpler one, free of charge. Choose “Free audit” in the contact form and tell me about your email account.",
    },
    {
      title: "Working together: from 1 month",
      copy: "If we continue with ongoing work, the minimum duration is 1 month.",
    },
  ],
  contact: [
    "The advanced audit costs €200. For the simpler, free one, choose “Free audit” in the form.",
    "For ongoing work, the minimum duration is 1 month.",
  ],
};

/* ============================================================= about === */

export const aboutPage = {
  metaTitle: "About Andreea Păcurar",
  metaDescription:
    "Meet Andreea Păcurar, an email and SMS lifecycle specialist for e-commerce brands with over 4 years of experience and Klaviyo certifications.",
  eyebrow: "About",
  headline: "I am an email and SMS lifecycle specialist for established e-commerce brands.",
  intro:
    "I don't just optimize channels; I architect the entire retention system, transforming it into your most predictable source of revenue. My core mission is to elevate Customer Lifetime Value (CLV) and boost customer retention through high-performance, human-first email systems.",
  secondary:
    "I manage the full program end-to-end: from data-driven strategy and immaculate technical setup to advanced automations, segmentation, disciplined testing, and conversion copywriting. This ensures your email program is built and managed according to the highest industry standards.",
  portrait: {
    src: "/assets/brand/portrait-about-900.webp",
    srcSet:
      "/assets/brand/portrait-about-480.webp 480w, /assets/brand/portrait-about-900.webp 900w",
    alt: "Portrait of Andreea Păcurar, e-mail and SMS lifecycle specialist.",
  },
  philosophy: {
    label: "My philosophy",
    title: "Listener Before Marketer",
    copy: "My philosophy is simple: Listener before Marketer. Long-term success is built on clear strategy, clean data, and dependability, not on temporary hype. I look at your unique margin constraints, your ideal customer, and your business goals first, then I design a system that scales.",
  },
  story: {
    label: "My story",
    title: "From Junior to Expert",
    paragraphs: [
      "My journey into digital marketing began during high school, where I ran my own small business creating and selling personalized gift boxes. It was there I realized that connecting with customers and meeting their needs was the most thrilling part of running a business. This passion for genuine connection, a “human-first” approach, is what drove me to become an E-mail Marketing Strategist.",
      "I believe the email channel needs to be a source of confidence, not stress. That is why I founded “Emails by Andreea”: to build high-performance email systems for ambitious brands, with stability and measurable growth as the goal.",
    ],
  },
  expertise: {
    label: "Proven expertise in global e-commerce",
    copy: "I architect high-performance, human-first email systems for ambitious brands across the US, UK, and Europe. With over 4 years of hands-on experience, I transform complex customer lifecycles into predictable revenue streams for diverse niches. My approach moves beyond simple list management, focusing on building scalable assets that drive measurable results.",
    pillars: [
      {
        n: "01",
        title: "I Am Data-Led",
        copy: "My strategic decisions are always made with the outcome leading the way. I translate raw platform data into clear, actionable business insights, ensuring every move is backed by evidence. I focus on generating stable, reliable growth: emails people actually open, and revenue you can count on.",
      },
      {
        n: "02",
        title: "I Am a Systems Builder",
        copy: "I thrive on taking full ownership of the entire email ecosystem. I am highly proficient across leading e-commerce platforms, including Klaviyo, Mailchimp, HubSpot, Omnisend, and more. I manage custom integrations and advanced data tracking as part of that work.",
      },
      {
        n: "03",
        title: "I Hold Verified Credentials",
        copy: "I am committed to maintaining a high standard of professional competence, which is verified by multiple credentials in the industry. I hold specialized certifications that validate my skills in platform utilization, strategy, and deliverability.",
      },
    ],
  },
  work: {
    label: "What I do",
    heading: "Systems built for sustainable growth",
    paragraphs: [
      "I partner with established and high-growth DTC brands across sophisticated niches such as jewelry, high-end beauty, home décor, and lifestyle. My mandate is simple: to build retention systems that support steady growth and Customer Lifetime Value (CLV), with reporting that shows how your subscriber list contributes to revenue.",
      "In essence, I manage the entire email ecosystem end-to-end. I provide specialized, full-service retention expertise, covering the full spectrum required for systemic performance.",
    ],
    spectrum: [
      {
        title: "Strategic Blueprint",
        copy: "Data-driven strategy, audience architecture, and lifecycle mapping.",
      },
      {
        title: "Advanced Automations",
        copy: "Building and rigorous optimization of high-converting flows.",
      },
      {
        title: "System Integrity",
        copy: "Segmentation, data hygiene, and proactive deliverability care.",
      },
    ],
  },
  values: {
    label: "Why me",
    title: "Built on Data, Trust, and Systems",
    copy: "The approach at “Emails by Andreea” is simple: I look at data, act decisively, and build systems that scale. Success is built on trust and integrity.",
  },
  closing: {
    heading: "Ready to build a revenue engine you can rely on?",
    copy: "Contact me directly and let's talk about where your email channel is now, and where it could be.",
    cta: { label: "Request a Strategy Consultation", to: "/contact" },
  },
};

/* =========================================================== reviews === */

export const reviewsPage = {
  metaTitle: "Email Marketing Client Reviews",
  metaDescription:
    "Client reviews of Andreea Păcurar's email marketing work, covering automation, flow optimization, strategy and reporting.",
  eyebrow: "Reviews",
  heading: "Trusted by ambitious e-commerce brands.",
  intro:
    "Every review below comes from a brand I have worked with directly. Nothing here is composed, incentivised or edited.",
  closing: {
    heading: "Your brand could be the next one here.",
    copy: "Tell me where your email channel is now and what is getting in the way. I'll tell you honestly whether I can help.",
    cta: { label: "Work With Me", to: "/contact" },
  },
};

/* =========================================================== contact === */

export const contactPage = {
  metaTitle: "Contact Andreea Păcurar",
  metaDescription:
    "Contact Andreea Păcurar about email and SMS marketing for your online store. Share where your channel is now and what is in the way.",
  eyebrow: "Contact",
  heading: "Ready to Build a Primary Profit Driver?",
  intro: "Let's discuss how my expertise can transform your email channel.",
  interests: [
    "Audit",
    "Account Setup",
    "Strategy",
    "Automation Setup",
    "Flow Optimization",
    "Newsletters",
    "Pop-Up Implementation",
    "SMS Marketing",
    "Reporting",
    // Last on purpose: saved edits are keyed by position in this list.
    "Free audit",
  ],
};
