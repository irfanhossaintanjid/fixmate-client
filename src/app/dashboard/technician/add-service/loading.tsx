export default function AddServiceLoading() {
  return (
    <main
      className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-7"
      aria-label="Loading service form"
    >
      <header className="space-y-4">
        <div className="h-4 w-44 animate-pulse rounded bg-muted" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="h-8 w-60 animate-pulse rounded-lg bg-muted" />
            <div className="h-4 w-full max-w-xl animate-pulse rounded bg-muted" />
          </div>
          <div className="h-11 w-44 animate-pulse rounded-xl bg-muted" />
        </div>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">
        <div className="space-y-5">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-44 animate-pulse rounded-2xl bg-card ring-1 ring-border" />
          ))}
          <div className="flex justify-end gap-3">
            <div className="h-11 w-28 animate-pulse rounded-xl bg-muted" />
            <div className="h-11 w-36 animate-pulse rounded-xl bg-muted" />
          </div>
        </div>
        <aside className="space-y-5">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-40 animate-pulse rounded-2xl bg-card ring-1 ring-border" />
          ))}
        </aside>
      </div>
    </main>
  );
}
