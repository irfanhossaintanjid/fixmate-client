import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarClock, Fan, Laptop, MapPin, Refrigerator, Smartphone, Tv, WashingMachine, Wrench, Zap, type LucideIcon } from "lucide-react";
import { RepairBooking } from "@/components/services/RepairBooking";
import { formatCurrency } from "@/lib/dashboard/format";
import type { Service } from "@/types/service";

const categoryIcons: Record<string, LucideIcon> = {
  Smartphone,
  "Laptop & PC": Laptop,
  AC: Fan,
  Refrigerator,
  TV: Tv,
  "Washing Machine": WashingMachine,
  Electrical: Zap,
};

export function ServiceDetails({ service }: { service: Service }) {
  const CategoryIcon = categoryIcons[service.category] ?? Wrench;

  return (
    <section className="min-h-[70vh] bg-background px-5 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-6xl">
        <Link href="/services" className="mb-6 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-muted-foreground transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to services
        </Link>

        <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="grid lg:grid-cols-[1.05fr_.95fr]">
            <div className="relative aspect-[4/3] min-h-64 overflow-hidden bg-secondary lg:aspect-auto lg:min-h-[540px]">
              {service.image ? (
                <Image src={service.image} alt={`${service.title} service`} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-[#EEECFF] via-[#F2F0FA] to-[#E4E7FF] text-primary dark:from-[#312E45] dark:via-[#26213A] dark:to-[#403953]">
                  <span className="grid size-28 place-items-center rounded-[2rem] border border-white/70 bg-white/60 shadow-xl dark:border-white/10 dark:bg-white/5">
                    <CategoryIcon className="size-14 stroke-[1.25]" aria-hidden="true" />
                  </span>
                </div>
              )}
              <span className="absolute left-5 top-5 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#312E81] shadow-sm dark:border-white/10 dark:bg-[#18112B]/85 dark:text-[#C4BFFF]">
                {service.category}
              </span>
            </div>

            <div className="flex flex-col p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground">{service.serviceMode}</span>
                <span className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">Approved service</span>
              </div>

              <h1 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">{service.title}</h1>
              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-muted-foreground">{service.description}</p>

              <div className="mt-7 rounded-2xl border border-border bg-background p-4 sm:p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Starting from</p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-foreground">{formatCurrency(service.basePrice)}</p>
                <p className="mt-1 text-xs text-muted-foreground">The technician confirms the final amount when the repair is completed.</p>
              </div>

              <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                <InfoItem icon={Wrench} label="Service area" value={service.serviceArea} />
                <InfoItem icon={CalendarClock} label="Estimated duration" value={service.estimatedDuration || "Not specified"} />
                <InfoItem icon={CategoryIcon} label="Device category" value={service.category} />
                <InfoItem icon={MapPin} label="Service mode" value={service.serviceMode} />
              </dl>

              <div className="mt-auto pt-7">
                <div className="mb-4 rounded-xl bg-secondary/60 p-4">
                  <p className="text-xs font-medium text-muted-foreground">Provided by</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">{service.technicianName}</p>
                </div>
                <RepairBooking service={service} />
                <Link href="/services" className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  Browse more services
                </Link>
                <p className="mt-3 text-center text-xs text-muted-foreground">Payment is due only after the repair is completed.</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function InfoItem({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-border p-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><Icon className="size-4" aria-hidden="true" /></span>
      <div className="min-w-0">
        <dt className="text-[11px] text-muted-foreground">{label}</dt>
        <dd className="mt-0.5 break-words text-sm font-medium text-foreground">{value}</dd>
      </div>
    </div>
  );
}
