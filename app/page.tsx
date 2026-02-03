import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="text-xl font-bold tracking-tight text-slate-900">
            Integritas BI
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="#voor-mkb"
              className="text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              Voor MKB
            </Link>
            <Link
              href="#functionaliteit"
              className="text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              Functionaliteit
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Naar dashboard
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-slate-200 bg-white px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Betrouwbare inzichten voor het Nederlandse MKB
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Integritas BI helpt ondernemers met duidelijke rapportages en dashboards.
            Eén overzicht van je cijfers, altijd actueel.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="rounded-full bg-slate-900 px-6 py-3 text-base font-medium text-white hover:bg-slate-800"
            >
              Dashboard openen
            </Link>
            <Link
              href="#functionaliteit"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
            >
              Meer informatie
            </Link>
          </div>
        </div>
      </section>

      {/* Voor MKB */}
      <section id="voor-mkb" className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-slate-900">
            Ontworpen voor het MKB
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">
            We richten ons op het midden- en kleinbedrijf in Nederland. Geen
            ingewikkelde installaties—direct aan de slag in de browser.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Eenvoudig</h3>
              <p className="mt-2 text-slate-600">
                Geen IT-afdeling nodig. Log in en bekijk je rapportages en KPI&apos;s.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Actueel</h3>
              <p className="mt-2 text-slate-600">
                Data wordt automatisch bijgewerkt, zodat je altijd op de laatste
                cijfers stuurt.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Betrouwbaar</h3>
              <p className="mt-2 text-slate-600">
                Eén bron van waarheid voor je bedrijfscijfers, met duidelijke
                herkomst.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Functionaliteit */}
      <section id="functionaliteit" className="border-t border-slate-200 bg-white px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-slate-900">
            Functionaliteit
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">
            Dashboards, rapportages en export—alles wat je nodig hebt voor
            dagelijkse sturing.
          </p>
          <ul className="mx-auto mt-12 max-w-2xl space-y-4 text-slate-700">
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-slate-900" />
              Dashboards met KPI&apos;s en grafieken
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-slate-900" />
              Rapportages op maat
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-slate-900" />
              Export naar Excel en PDF
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-slate-900" />
              Veilig en conform Nederlandse eisen
            </li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-200 bg-slate-900 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Start vandaag met inzicht in je cijfers
          </h2>
          <p className="mt-4 text-slate-300">
            Ga direct naar het dashboard en bekijk je rapportages.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-base font-medium text-slate-900 hover:bg-slate-100"
          >
            Naar dashboard
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm text-slate-500">© Integritas BI</span>
          <div className="flex gap-6">
            <Link href="/dashboard" className="text-sm text-slate-600 hover:text-slate-900">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
