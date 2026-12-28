import { serviceBySlug } from "../data/services";

/* Words in an article's title, tags or summary that point to a service. */
const TOPICS = {
  audit: /\baudit|\bleak/i,
  strategy: /\bstrateg|\broadmap|\bretention|\blifetime value|\bsegment/i,
  "account-setup": /\bdeliverab|\bspam\b|\bmigrat|\bauthenticat|\bdmarc\b|\bsender\b|\binbox/i,
  "automation-setup": /\bautomat|\bwelcome|\babandon|\bpost-purchase|\bwin-?back|\bflows?\b/i,
  "flow-optimization": /\boptimi[sz]|\bflows?\b|\bconversion/i,
  newsletters: /\bnewsletter|\bcampaign|\bsubject line|\bcopywriting|\bblack friday/i,
  "pop-up-implementation": /\bpop-?ups?\b|\bsign-?up|\blist growth|\bopt-in/i,
  "sms-marketing": /\bsms\b|\btext messag/i,
  reporting: /\breport|\bmetric|\bkpi|\battribution|\banalytics|\bopen rate|\bbenchmark/i,
};

/* Fills the remaining places when an article matches fewer than three. */
const DEFAULTS = ["audit", "strategy", "automation-setup"];

/** Three services for an article, the closest to its subject first. */
export function relatedServicesFor(post) {
  const subject = [post.title, ...(post.tags ?? [])].join(" ");
  const summary = post.excerpt ?? "";

  const matches = Object.entries(TOPICS)
    .map(([slug, words]) => ({
      slug,
      score: (words.test(subject) ? 2 : 0) + (words.test(summary) ? 1 : 0),
    }))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((m) => m.slug);

  return [...new Set([...matches, ...DEFAULTS])].slice(0, 3).map((slug) => serviceBySlug[slug]);
}
