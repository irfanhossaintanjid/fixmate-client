import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="pointer-events-none absolute -left-28 top-12 size-72 rounded-full bg-primary/[0.06] blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-accent/[0.07] blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[min(78svh,780px)] w-full max-w-3xl flex-col items-center justify-center px-4 py-14 text-center sm:px-6 sm:py-20">
        <p className="text-sm font-semibold tracking-[0.24em] text-primary/80">ERROR 404</p>
        <h1 className="mt-3 max-w-2xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
          We couldn’t find that page.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-pretty text-base leading-7 text-muted-foreground">
          The address may be incorrect, or the page may have moved. Let’s get you back to trusted repair services.
        </p>

        <div className="mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            href="/"
            className={buttonVariants({
              className: "min-h-12 flex-1 rounded-xl bg-primary px-5 text-primary-foreground shadow-sm hover:bg-[#4338A8]",
            })}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className={buttonVariants({
              variant: "outline",
              className: "min-h-12 flex-1 rounded-xl border-border bg-card px-5 text-foreground hover:bg-muted",
            })}
          >
            Browse Services
          </Link>
        </div>

        <p className="mt-7 max-w-lg text-xs leading-5 text-muted-foreground">
          Need a repair? Browse available services and find the right technician for the job.
        </p>
      </div>
    </section>
  );
}
