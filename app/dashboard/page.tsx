import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Dashboard header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="text-xl font-bold tracking-tight text-slate-900">
            Integritas BI
          </Link>
          <nav className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-600">Dashboard</span>
            <Link
              href="/"
              className="text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              Terug naar start
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-slate-600">
          Overzicht van je belangrijkste KPI&apos;s en rapportages.
        </p>

        {/* KPI cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Omzet (maand)</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">—</p>
            <p className="mt-1 text-xs text-slate-500">Nog geen data</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Winstmarge</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">—</p>
            <p className="mt-1 text-xs text-slate-500">Nog geen data</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Klanten</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">—</p>
            <p className="mt-1 text-xs text-slate-500">Nog geen data</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Orders</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">—</p>
            <p className="mt-1 text-xs text-slate-500">Nog geen data</p>
          </div>
        </div>

        {/* Chart placeholder */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Ontwikkeling omzet</h2>
          <div className="mt-6 flex h-64 items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 text-slate-500">
            Grafiek wordt hier getoond wanneer data beschikbaar is.
          </div>
        </div>

        {/* Quick links */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-slate-900">Rapportages</h2>
          <div className="mt-4 flex flex-wrap gap-4">
            <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="font-medium text-slate-900">Maandrapportage</p>
              <p className="text-sm text-slate-500">Nog niet beschikbaar</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="font-medium text-slate-900">Kwartaalrapportage</p>
              <p className="text-sm text-slate-500">Nog niet beschikbaar</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
