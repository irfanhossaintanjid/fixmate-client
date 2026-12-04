import { Check, UserRound, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/about/SectionHeading";

const audiences = [
  {
    title: "For customers",
    description:
      "A simple way to find a repair service and keep up with the work you requested.",
    icon: UserRound,
    items: [
      "Browse available, admin-approved services.",
      "Send the technician your issue and preferred date.",
      "Follow booking progress and pay after completion.",
    ],
  },
  {
    title: "For technicians",
    description:
      "Practical tools to list your repair services and manage customer requests.",
    icon: Wrench,
    items: [
      "Submit service listings for admin review.",
      "Accept or reject incoming repair requests.",
      "Update job progress and set the final amount.",
    ],
  },
];

export function AboutAudience() {
  return (
    <section className="bg-[#F2F0FA] px-5 py-16 dark:bg-[#211B35] sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Who FixMate Is For"
          title="A clearer experience for everyone involved"
          description="Customers and technicians each get a focused place to handle their part of the repair journey."
        />
        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:mt-12">
          {audiences.map((audience) => {
            const Icon = audience.icon;
            return (
              <article
                key={audience.title}
                className="h-full rounded-2xl border border-border bg-card p-6 shadow-sm shadow-[#211A4D]/[0.04] sm:p-8"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-foreground">
                  {audience.title}
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
                  {audience.description}
                </p>
                <ul className="mt-5 space-y-3 border-t border-border pt-5">
                  {audience.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-foreground/85">
                      <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
