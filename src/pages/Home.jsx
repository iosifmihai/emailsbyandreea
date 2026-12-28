import PaperPlaneScroll from "../components/motion/PaperPlaneScroll";
import Hero from "../components/home/Hero";
import Metrics from "../components/home/Metrics";
import Marquee from "../components/home/Marquee";
import MeetMe from "../components/home/MeetMe";
import Platforms from "../components/home/Platforms";
import Services from "../components/home/Services";
import Brands from "../components/home/Brands";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";
import Outcomes from "../components/home/Outcomes";
import Strategic from "../components/home/Strategic";
import FinalCTA from "../components/home/FinalCTA";
import { useI18n } from "../lib/i18n";
import { Seo, homeSchema } from "../lib/seo";

// The email card rests in the hero; the first scroll folds it into a plane and
// flies it to Meet Me. After that it hops one section per scroll, all the way
// down the page, leaving its dashed trail behind it. Stops alternate across the
// page width so the flight reads as a route rather than a straight drop.
// Module-level so the array identity stays stable across renders.
const PLANE_DROP = "#plane-meet";
const PLANE_ROUTE = [
  "#plane-platforms",
  "#plane-services",
  "#plane-brands",
  "#plane-testimonials",
  "#plane-newsletter",
  "#plane-outcomes",
  "#plane-strategic",
  "#plane-cta",
];

/** The homepage in either language: "/" and "/ro". */
export default function Home() {
  const { copy, path } = useI18n();
  const { home } = copy.ui;

  return (
    <>
      <Seo
        title={home.metaTitle}
        description={home.metaDescription}
        path={path("/")}
        jsonLd={homeSchema}
      />

      {/* Fixed overlay that owns the email → paper-plane journey. It locates
          every stop by selector, so it can live once here regardless of how
          deep in the tree those sections render. */}
      <PaperPlaneScroll
        dropSelector={PLANE_DROP}
        waypointSelectors={PLANE_ROUTE}
        emailSubject={home.planeSubject}
        newLabel={home.planeNew}
        toLabel={home.planeTo}
        sendLabel={home.planeSend}
      />

      <Hero />
      <Metrics />
      <Marquee />
      <MeetMe />
      <Platforms />
      <Services />
      <Brands />
      <Testimonials />
      <Newsletter />
      <Outcomes />
      <Strategic />
      <FinalCTA />
    </>
  );
}
