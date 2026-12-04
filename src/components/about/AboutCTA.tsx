import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function AboutCTA() {
  return (
    <section className="bg-background px-5 pb-16 pt-4 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 overflow-hidden rounded-3xl bg-gradient-to-br from-[#18112B] via-[#312E81] to-[#5145CD] px-6 py-9 shadow-lg shadow-[#18112B]/10 sm:px-10 sm:py-11 lg:flex-row lg:items-center lg:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-[#A5B4FC]/15 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#E0E7FF]">
            <Wrench className="size-3.5" aria-hidden="true" />
            Ready when you are
          </span>
          <h2 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-3xl lg:text-4xl">
            Find the right repair service for your device.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base sm:leading-7">
            Browse approved services, choose the one that fits, and send a repair
            request to its technician. You pay only after the job is complete.
          </p>
        </div>
        <Link
          href="/services"
          className={buttonVariants({
            variant: "outline",
            size: "lg",
            className:
              "relative h-11 shrink-0 gap-2 rounded-xl bg-white px-5 font-semibold text-[#312E81] hover:bg-[#F2F0FA] hover:text-[#312E81]",
          })}
        >
          Browse Services
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
