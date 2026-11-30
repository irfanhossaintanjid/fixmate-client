
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function AboutCTA() {
  return (
    <section className="bg-background px-5 pb-16 pt-4 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#18112B] via-[#312E81] to-[#5145CD] px-6 py-10 shadow-xl shadow-indigo-950/10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">

        {/* Decorative Background Effects */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-[#A5B4FC]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-[#6366F1]/30 blur-3xl"
        />

        <div className="relative flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">

          {/* Content */}
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
              <Wrench className="size-3.5 text-[#C4BFFF]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E0E7FF]">
                FixMate • Reliable Repair Solutions
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-[42px]">
              Your Device Deserves
              <span className="block bg-gradient-to-r from-[#C4BFFF] via-[#E0E7FF] to-white bg-clip-text text-transparent">
                Expert Care.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100/85 sm:text-base">
              Don&apos;t let a broken device slow you down. Find skilled
              technicians and get reliable repair services with FixMate.
            </p>
          </div>

          {/* CTA Button */}
          <Link
            href="/services"
            className={buttonVariants({
              size: "lg",
              className:
                "group h-12 shrink-0 gap-3 rounded-xl border border-white/30 bg-gradient-to-r from-[#A5B4FC] via-[#818CF8] to-[#6366F1] px-6 font-semibold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:from-[#B8C4FF] hover:via-[#9398FF] hover:to-[#7375F5] hover:shadow-xl hover:shadow-indigo-950/30",
            })}
          >
            Find a Technician
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

        </div>
      </div>
    </section>
  );
}
