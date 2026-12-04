import Link from "next/link";
import { ArrowLeftRight, ArrowRight, BadgeCheck, ClipboardCheck, CreditCard, UsersRound, Wrench } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const platformFeatures = [
  { label: "Admin-reviewed service listings", icon: BadgeCheck },
  { label: "Repair requests with clear status updates", icon: ClipboardCheck },
  { label: "Payment after the repair is complete", icon: CreditCard },
];

export function AboutHero() {
  return (
    <section className="bg-background px-5 pb-14 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:px-10 lg:pb-20 lg:pt-16">
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#18112B] via-[#312E81] to-[#5145CD] shadow-xl shadow-[#18112B]/15 lg:grid-cols-[1.05fr_0.95fr]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-[#A5B4FC]/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 left-1/3 size-80 rounded-full bg-[#6366F1]/20 blur-3xl" />

        <div className="relative flex flex-col items-start px-6 py-10 sm:px-10 sm:py-14 lg:justify-center lg:px-14 lg:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#E0E7FF]">
            <Wrench className="size-3.5" aria-hidden="true" />
            About FixMate
          </span>
          <h1 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.045em] text-white sm:text-4xl lg:text-[3.25rem]">
            Repair support, made clearer.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
            FixMate brings customers and repair technicians together in one place.
            Browse approved services, manage a repair request, and follow the job
            through to completion.
          </p>
          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/services"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "h-11 gap-2 rounded-xl bg-white px-5 font-semibold text-[#312E81] hover:bg-[#F2F0FA] hover:text-[#312E81]",
              })}
            >
              Browse Services
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/how-it-works#how-it-works"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "h-11 rounded-xl border-white/30 bg-white/5 px-5 text-white hover:border-white/60 hover:bg-white/10 hover:text-white",
              })}
            >
              How It Works
            </Link>
          </div>
        </div>

        <div className="relative flex items-center px-6 pb-8 sm:px-10 sm:pb-10 lg:px-8 lg:py-12 lg:pr-12">
          <div className="w-full rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C7D2FE]">
              One platform, two sides of repair
            </p>
            <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
              <div className="rounded-xl border border-white/15 bg-white/10 p-3 text-center sm:p-4">
                <span className="mx-auto grid size-10 place-items-center rounded-xl bg-white/10 text-[#C7D2FE]">
                  <UsersRound className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm font-semibold text-white">Customers</p>
                <p className="mt-1 text-xs leading-5 text-indigo-100/80">Find and request a repair</p>
              </div>
              <ArrowLeftRight className="size-5 text-[#A5B4FC]" aria-hidden="true" />
              <div className="rounded-xl border border-white/15 bg-white/10 p-3 text-center sm:p-4">
                <span className="mx-auto grid size-10 place-items-center rounded-xl bg-white/10 text-[#C7D2FE]">
                  <Wrench className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm font-semibold text-white">Technicians</p>
                <p className="mt-1 text-xs leading-5 text-indigo-100/80">Manage services and jobs</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2 border-t border-white/15 pt-4">
              {platformFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.label} className="flex items-center gap-2.5 text-xs leading-5 text-indigo-100 sm:text-sm">
                    <Icon className="size-4 shrink-0 text-[#A5B4FC]" aria-hidden="true" />
                    {feature.label}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
