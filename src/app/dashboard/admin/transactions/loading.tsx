export default function AdminTransactionsLoading() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-7" aria-label="Loading transactions">
      <header className="space-y-2">
        <div className="h-6 w-40 animate-pulse rounded-full bg-muted" />
        <div className="h-9 w-52 animate-pulse rounded-lg bg-muted" />
        <div className="h-4 w-full max-w-xl animate-pulse rounded bg-muted" />
      </header>
      <section aria-label="Loading revenue summary" className="grid gap-4 sm:grid-cols-2">
        {[0, 1].map((item) => <div key={item} className="h-[140px] animate-pulse rounded-2xl bg-card ring-1 ring-border" />)}
      </section>
      <section aria-label="Loading transaction table" className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
        <div className="h-14 animate-pulse border-b border-border bg-muted/30" />
        <div className="hidden space-y-3 p-5 md:block">
          {[0, 1, 2, 3, 4].map((item) => <div key={item} className="h-14 animate-pulse rounded-lg bg-muted/50" />)}
        </div>
        <div className="grid gap-3 p-3 md:hidden">
          {[0, 1, 2].map((item) => <div key={item} className="h-48 animate-pulse rounded-xl bg-muted/50" />)}
        </div>
      </section>
    </main>
  );
}
