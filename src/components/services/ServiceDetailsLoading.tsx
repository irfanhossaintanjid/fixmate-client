export function ServiceDetailsLoading() {
  return (
    <section aria-label="Loading service details" className="min-h-[70vh] bg-background px-5 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 h-11 w-40 animate-pulse rounded-lg bg-secondary" />
        <div className="grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-[1.05fr_.95fr]">
          <div className="aspect-[4/3] animate-pulse bg-secondary lg:aspect-auto lg:min-h-[540px]" />
          <div className="space-y-5 p-6 sm:p-8 lg:p-10">
            <div className="h-7 w-2/3 animate-pulse rounded bg-secondary" />
            <div className="h-12 animate-pulse rounded bg-secondary" />
            <div className="h-24 animate-pulse rounded-2xl bg-secondary" />
            <div className="grid grid-cols-2 gap-3"><div className="h-16 animate-pulse rounded-xl bg-secondary" /><div className="h-16 animate-pulse rounded-xl bg-secondary" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
