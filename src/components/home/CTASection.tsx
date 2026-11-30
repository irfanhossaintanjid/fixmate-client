
import Link from "next/link";
import { ArrowRight, BadgeCheck, ListChecks, Wrench } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="bg-background px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#18112B] via-[#312E81] to-[#5145CD] px-6 py-10 text-white shadow-[0_24px_60px_-20px_rgba(49,46,129,0.45)] sm:rounded-3xl sm:px-10 sm:py-12 lg:px-14 lg:py-14">

          {/* Background Effects */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 -z-10 size-[26rem] rounded-full bg-[#A5B4FC]/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 left-1/3 -z-10 size-[22rem] rounded-full bg-[#6366F1]/25 blur-[100px]"
          />

          {/* Decorative Circle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-1/2 hidden size-72 -translate-y-1/2 rounded-full border border-white/[0.07] lg:block"
          >
            <div className="absolute inset-8 rounded-full border border-white/[0.08]" />
            <div className="absolute inset-16 rounded-full border border-white/[0.08]" />
            <Wrench className="absolute right-20 top-20 size-16 rotate-[-35deg] text-white/[0.07]" />
          </div>

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

            {/* Content */}
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A5B4FC]/20 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#C4BFFF] backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-[#A5B4FC]" />
                Get Started Today
              </span>

              <h2 className="mt-5 max-w-xl text-3xl font-bold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-[2.75rem]">
                Your Device Deserves
                <span className="mt-1 block bg-gradient-to-r from-[#C4BFFF] via-[#E0E7FF] to-white bg-clip-text text-transparent">
                  Expert Care.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100/85 sm:text-base">
                Find a trusted technician, follow your repair progress, and
                pay online only after the job is completed.
              </p>

              {/* CTA Button */}
              <Link
                href="/services"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "group mt-6 h-12 gap-3 rounded-xl border border-white/20 bg-gradient-to-r from-[#818CF8] via-[#6366F1] to-[#5145CD] px-6 font-semibold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:from-[#9398FF] hover:via-[#7375F5] hover:to-[#6256DD] hover:shadow-xl hover:shadow-indigo-950/30 focus-visible:ring-2 focus-visible:ring-[#C4BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#312E81]",
                })}
              >
                Find a Technician
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="relative flex flex-wrap gap-x-6 gap-y-4 border-t border-white/15 pt-6 text-[11px] font-medium text-indigo-100/90 sm:gap-x-8 lg:max-w-[260px] lg:flex-col lg:gap-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <span className="inline-flex items-center gap-2.5">
                <BadgeCheck className="size-5 shrink-0 text-[#A5B4FC]" aria-hidden="true" />
                No payment before completion
              </span>

              <span className="inline-flex items-center gap-2.5">
                <ListChecks className="size-5 shrink-0 text-[#A5B4FC]" aria-hidden="true" />
                Follow every repair status
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
