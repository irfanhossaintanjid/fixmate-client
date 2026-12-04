import type { Metadata } from "next";
import { AboutAudience } from "@/components/about/AboutAudience";
import { AboutCTA } from "@/components/about/AboutCTA";
import { AboutHero } from "@/components/about/AboutHero";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export const metadata: Metadata = {
  title: "About FixMate | Repair Support, Made Clearer",
  description:
    "Get to know FixMate, a repair service platform connecting customers and technicians with clear service listings, repair updates, and payment after completion.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutAudience />
      <WhyChooseUs />
      <AboutCTA />
    </>
  );
}
