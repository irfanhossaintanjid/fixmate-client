import type { Metadata } from "next";
import { AboutCTA } from "@/components/about/AboutCTA";
import { AboutFAQ } from "@/components/about/AboutFAQ";
import { HowItWorksSteps } from "@/components/about/HowItWorksSteps";
import { HowItWorksHero } from "@/components/about/HowItWorksHero";
import { RoleGuide } from "@/components/about/RoleGuide";
import { StatusTimeline } from "@/components/about/StatusTimeline";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import {
  customerGuidance,
  technicianGuidance,
} from "@/constants/about-content";

export const metadata: Metadata = {
  title: "How FixMate Works | Find, Track & Complete a Repair",
  description:
    "Learn how to find an approved repair service, submit a request, follow its progress, and pay after the work is complete.",
};

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksHero />
      <HowItWorksSteps
        id="how-it-works"
        eyebrow="Transparent Process"
        title="Four simple steps to get it fixed"
        description="Start with an approved service and stay informed until your repair is complete."
      />
      <StatusTimeline />
      <RoleGuide
        id="customers"
        eyebrow="For Customers"
        title="A straightforward experience for customers"
        description="Find the right service, share the repair details, and manage your request from one place."
        items={customerGuidance}
      />
      <RoleGuide
        id="technicians"
        eyebrow="For Technicians"
        title="Tools to manage your repair work"
        description="Publish services for review, handle incoming requests, and update customers as work progresses."
        items={technicianGuidance}
        tone="muted"
      />
      <WhyChooseUs />
      <AboutFAQ />
      <AboutCTA />
    </>
  );
}
