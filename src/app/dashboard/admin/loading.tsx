export default function AdminDashboardLoading() {
  return (
    <main
      className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-7"
      aria-label="Loading admin overview"
    >
      <header className="space-y-2">
        <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
        <div className="h-9 w-56 animate-pulse rounded-lg bg-muted" />
        <div className="h-4 w-full max-w-xl animate-pulse rounded bg-muted" />
      </header>
      <section
        aria-label="Loading statistics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-36 animate-pulse rounded-2xl bg-card ring-1 ring-border"
          />
        ))}
      </section>
      <section aria-label="Loading dashboard charts" className="grid gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
        <div className="h-[340px] animate-pulse rounded-2xl bg-card ring-1 ring-border" />
        <div className="h-[340px] animate-pulse rounded-2xl bg-card ring-1 ring-border" />
      </section>
      <div aria-label="Loading pending services" className="h-[280px] animate-pulse rounded-2xl bg-card ring-1 ring-border" />
    </main>
  );
}
