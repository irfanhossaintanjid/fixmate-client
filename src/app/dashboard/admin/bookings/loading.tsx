export default function AdminBookingsLoading() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-7" aria-label="Loading bookings">
      <header className="space-y-2">
        <div className="h-6 w-40 animate-pulse rounded-full bg-muted" />
        <div className="h-9 w-52 animate-pulse rounded-lg bg-muted" />
        <div className="h-4 w-full max-w-xl animate-pulse rounded bg-muted" />
      </header>
      <section aria-label="Loading booking summary" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => <div key={item} className="h-24 animate-pulse rounded-xl bg-card ring-1 ring-border" />)}
      </section>
      <div className="h-[34rem] animate-pulse rounded-2xl bg-card ring-1 ring-border" />
    </main>
  );
}
