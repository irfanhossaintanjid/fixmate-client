import Link from "next/link";
import { ArrowLeft, Laptop, Smartphone, Wrench } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="pointer-events-none absolute -left-28 top-12 size-72 rounded-full bg-primary/[0.06] blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-accent/[0.07] blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-[min(78svh,780px)] w-full max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.07] px-3.5 py-2 text-xs font-semibold tracking-[0.12em] text-primary">
            <Wrench className="size-3.5" aria-hidden="true" />
            <span>FIXMATE</span>
            <span className="h-3 w-px bg-primary/25" aria-hidden="true" />
            <span>PAGE NOT FOUND</span>
          </div>

          <p className="mt-7 text-sm font-semibold tracking-[0.24em] text-primary/80">ERROR 404</p>
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            We couldn’t find that page.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-base leading-7 text-muted-foreground lg:mx-0">
            The address may be incorrect, or the page may have moved. Let’s get you back to trusted repair services.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <Link
              href="/"
              className={buttonVariants({
                className: "min-h-12 rounded-xl bg-primary px-5 text-primary-foreground shadow-sm hover:bg-[#4338A8]",
              })}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              href="/services"
              className={buttonVariants({
                variant: "outline",
                className: "min-h-12 rounded-xl border-border bg-card px-5 text-foreground hover:bg-muted",
              })}
            >
              Browse Services
            </Link>
          </div>

          <p className="mt-7 text-xs leading-5 text-muted-foreground">
            Need a repair? Browse available services and find the right technician for the job.
          </p>
        </div>

        <div className="relative mx-auto grid aspect-square w-full max-w-[25rem] place-items-center sm:max-w-[29rem]" aria-hidden="true">
          <div className="absolute inset-[7%] rounded-[2.5rem] border border-border/80 bg-card/70 shadow-[0_24px_80px_-42px_rgba(49,46,129,0.4)]" />
          <div className="absolute inset-[13%] rounded-[2rem] border border-dashed border-primary/20" />
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--primary)_10%,transparent)_0%,transparent_68%)]" />

          <div className="relative flex flex-col items-center">
            <span className="select-none text-[clamp(6rem,20vw,10rem)] font-black leading-none tracking-[-0.1em] text-primary/[0.12] sm:text-[11rem]">
              404
            </span>
            <div className="-mt-9 flex size-24 items-center justify-center rounded-[1.75rem] border border-primary/15 bg-primary text-primary-foreground shadow-[0_18px_40px_-16px_rgba(81,69,205,0.65)] sm:-mt-12 sm:size-28">
              <Wrench className="size-11 -rotate-12 sm:size-12" strokeWidth={1.8} />
            </div>
          </div>

          <div className="absolute right-[3%] top-[23%] flex items-center gap-3 rounded-2xl border border-border bg-card px-3.5 py-3 shadow-lg sm:right-[1%] sm:px-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Smartphone className="size-5" />
            </span>
            <span className="text-left">
              <span className="block text-xs font-semibold text-foreground">Device repair</span>
              <span className="mt-0.5 block text-[11px] text-muted-foreground">Find a service</span>
            </span>
          </div>

          <div className="absolute bottom-[18%] left-[1%] flex items-center gap-3 rounded-2xl border border-border bg-card px-3.5 py-3 shadow-lg sm:left-0 sm:px-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Laptop className="size-5" />
            </span>
            <span className="text-left">
              <span className="block text-xs font-semibold text-foreground">FixMate</span>
              <span className="mt-0.5 block text-[11px] text-muted-foreground">Repairs made simpler</span>
            </span>
          </div>

          <span className="absolute left-[20%] top-[17%] size-2 rounded-full bg-accent/70" />
          <span className="absolute bottom-[17%] right-[20%] size-2.5 rounded-full bg-primary/50" />
          <span className="absolute right-[17%] top-[54%] size-1.5 rounded-full bg-primary/35" />
        </div>
      </div>
    </section>
  );
}
