import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  ClipboardList,
  CreditCard,
  Search,
  Wrench,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const journey = [
  { label: "Find an approved service", icon: Search },
  { label: "Send your repair request", icon: ClipboardList },
  { label: "Follow the repair progress", icon: Activity },
  { label: "Pay after the job is complete", icon: CreditCard },
];

export function HowItWorksHero() {
  return (
    <section className="bg-background px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-10 lg:pb-20 lg:pt-16">
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#18112B] via-[#312E81] to-[#5145CD] shadow-xl shadow-[#18112B]/15 lg:grid-cols-[1.1fr_0.9fr]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-[#A5B4FC]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 left-1/3 size-80 rounded-full bg-[#6366F1]/20 blur-3xl"
        />

        <div className="relative flex flex-col items-start px-6 py-10 sm:px-10 sm:py-14 lg:justify-center lg:px-14 lg:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#E0E7FF]">
            <Wrench className="size-3.5" aria-hidden="true" />
            How FixMate Works
          </span>
          <h1 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.045em] text-white sm:text-4xl lg:text-[3.25rem]">
            A clear path from repair request to a working device.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
            Find an admin-approved service, tell the technician what needs attention,
            and follow each update in your dashboard. Payment comes after the repair
            is complete.
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/services"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "h-11 gap-2 rounded-xl bg-white px-5 font-semibold text-[#312E81] hover:bg-[#F2F0FA] hover:text-[#312E81]",
              })}
            >
              Browse Services
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/sign-up"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "h-11 rounded-xl border-white/30 bg-white/5 px-5 text-white hover:border-white/60 hover:bg-white/10 hover:text-white",
              })}
            >
              Join as a Technician
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-indigo-100/90">
            <span className="inline-flex items-center gap-2">
              <Check className="size-3.5 text-[#A5B4FC]" aria-hidden="true" />
              Clear repair updates
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="size-3.5 text-[#A5B4FC]" aria-hidden="true" />
              Pay after completion
            </span>
          </div>
        </div>

        <div className="relative flex items-center px-6 pb-8 sm:px-10 sm:pb-10 lg:px-8 lg:py-12 lg:pr-12">
          <div className="w-full rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C7D2FE]">
              Your repair journey
            </p>
            <ol className="mt-5 space-y-1">
              {journey.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={step.label} className="relative flex items-center gap-3 py-2.5">
                    {index < journey.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-[-32px] left-[17px] top-[18px] w-px bg-white/20"
                      />
                    ) : null}
                    <span className="relative grid size-9 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/10 text-[#C7D2FE]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-medium text-white sm:text-[15px]">
                      {step.label}
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-indigo-200">
                      0{index + 1}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
