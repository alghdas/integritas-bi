"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LayoutGrid,
  Copy,
  Clock,
  Database,
  BarChart3,
  FileSearch,
  Wrench,
  GraduationCap,
  CheckCircle2,
  Mail,
  Send,
  FileSpreadsheet,
} from "lucide-react";

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  return (
    <div className="min-h-screen font-sans text-[#1a1a1a] antialiased">
      {/* ─── Header ─── */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-[#0078d4] transition hover:text-[#106ebe]"
          >
            Integritas BI
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="#herkenbaar"
              className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:block"
            >
              Het probleem
            </Link>
            <Link
              href="#oplossing"
              className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:block"
            >
              De oplossing
            </Link>
            <Link
              href="#werkwijze"
              className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:block"
            >
              Werkwijze
            </Link>
            <Link
              href="#pakketten"
              className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:block"
            >
              Pakketten
            </Link>
            <Link
              href="#contact"
              className="rounded-full bg-[#0078d4] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#106ebe]"
            >
              Gratis Quickscan
            </Link>
          </nav>
        </div>
      </header>

      {/* ─── 1. HERO ─── */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
                Van handmatige Excel-lijstjes naar een geautomatiseerd Power BI
                Dashboard.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                Wij helpen het Nederlandse MKB met datagedreven beslissingen via
                Microsoft Fabric &amp; Power BI.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0078d4] px-6 py-3.5 text-base font-medium text-white shadow-sm transition hover:bg-[#106ebe]"
                >
                  Vraag een gratis Quickscan aan
                  <Send className="h-4 w-4" />
                </Link>
                <Link
                  href="#werkwijze"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-transparent px-6 py-3.5 text-base font-medium text-slate-700 transition hover:border-[#0078d4] hover:bg-slate-50 hover:text-[#0078d4]"
                >
                  Bekijk onze werkwijze
                </Link>
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="flex h-72 w-full max-w-md items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-[#f8fafc] text-slate-400 lg:h-80">
                <div className="text-center">
                  <BarChart3 className="mx-auto h-16 w-16 text-slate-300" />
                  <p className="mt-3 text-sm font-medium">
                    Dashboard screenshot
                  </p>
                  <p className="mt-1 text-xs">Placeholder</p>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 h-24 w-24 rounded-xl bg-[#ffb900]/20" aria-hidden />
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. THE PROBLEM (Pain Points) ─── */}
      <section
        id="herkenbaar"
        className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
            Herkenbaar?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-600">
            Veel MKB&apos;ers worstelen met dezelfde uitdagingen. Wij lossen ze op.
          </p>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ffb900]/15 text-[#0078d4]">
                <LayoutGrid className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                Versnipperde data
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Data staat overal: in Excel, je boekhoudpakket, je CRM. Geen
                centraal beeld, geen betrouwbaar overzicht.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ffb900]/15 text-[#0078d4]">
                <Copy className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                Foutgevoelig
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Handmatig kopiëren en plakken leidt tot fouten in de cijfers.
                Verkeerde beslissingen liggen op de loer.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ffb900]/15 text-[#0078d4]">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                Tijdrovend
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Uren bezig met het maken van rapportages in plaats van
                analyseren en sturen. Dat kan slimmer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. THE SOLUTION (Tech Stack) ─── */}
      <section
        id="oplossing"
        className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#ffb900]/15 px-4 py-1.5 text-sm font-medium text-[#0078d4]">
              Robuust en toekomstbestendig
            </span>
            <h2 className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl">
              Een modern datafundament met Microsoft Fabric en Power BI
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Wij bouwen een modern datafundament met Microsoft Fabric en
              visualiseren dit helder in Power BI. Geen losse Excel-bestanden
              meer—één betrouwbare bron, real-time inzicht, overal veilig
              beschikbaar.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3">
                <Database className="h-5 w-5 text-[#0078d4]" />
                <span className="font-medium text-slate-700">
                  Microsoft Fabric
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3">
                <BarChart3 className="h-5 w-5 text-[#0078d4]" />
                <span className="font-medium text-slate-700">Power BI</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span>Real-time inzicht, overal veilig beschikbaar</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3B. CASE STUDY ─── */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-block rounded-full bg-[#ffb900]/15 px-4 py-1.5 text-sm font-medium text-[#0078d4]">
                Praktijkvoorbeeld
              </span>
              <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                Praktijkvoorbeeld: Groothandel Jansen
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Een typisch MKB-bedrijf dat van handmatig Excel-werk naar
                geautomatiseerde sturing is gegaan.
              </p>
              <dl className="mt-8 space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-[#0078d4]">
                    De uitdaging
                  </dt>
                  <dd className="mt-2 text-slate-700">
                    Wekelijks 4 uur kwijt aan het handmatig samenvoegen van 3
                    Excel-sheets voor voorraadbeheer.
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-[#0078d4]">
                    De oplossing
                  </dt>
                  <dd className="mt-2 text-slate-700">
                    Een geautomatiseerd Power BI dashboard dat direct verbinding
                    maakt met het ERP-systeem.
                  </dd>
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 shadow-sm">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                    Het resultaat
                  </dt>
                  <dd className="mt-2 text-slate-800">
                    Real-time inzicht in marges en voorraad. Fouten gereduceerd
                    tot 0. Tijdwinst: 16 uur per maand.
                  </dd>
                </div>
              </dl>
            </div>
            <div className="relative">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Van Excel naar Dashboard
                </h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ffb900]/15 text-[#0078d4]">
                        <FileSpreadsheet className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Voor
                        </p>
                        <p className="text-sm font-medium text-slate-900">
                          Handmatig Excel
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-xs text-slate-600">
                      Meerdere bestanden, kopiëren &amp; plakken, foutgevoelig.
                    </p>
                  </div>
                  <div className="flex flex-col justify-between rounded-xl border border-[#0078d4]/30 bg-[#0078d4]/5 p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0078d4] text-white">
                        <BarChart3 className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#0078d4]">
                          Na
                        </p>
                        <p className="text-sm font-medium text-slate-900">
                          Power BI Dashboard
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-xs text-slate-700">
                      Eén centraal dashboard, real-time gekoppeld aan het
                      ERP-systeem.
                    </p>
                  </div>
                </div>
                <p className="mt-6 text-xs text-slate-500">
                  Visual ter illustratie. In de praktijk vullen we dit met jouw
                  eigen KPI&apos;s, marges en voorraaddata.
                </p>
              </div>
              <div
                className="pointer-events-none absolute -right-4 -bottom-4 h-24 w-24 rounded-2xl bg-[#ffb900]/20"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. HOW WE WORK (Process) ─── */}
      <section
        id="werkwijze"
        className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
            In 3 stappen naar inzicht
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-600">
            Geen verrassingen—een helder traject van start tot borging.
          </p>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            <div className="relative rounded-2xl border border-slate-200 bg-white p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0078d4] text-white">
                <FileSearch className="h-6 w-6" />
              </div>
              <span className="mt-6 inline-block text-sm font-semibold uppercase tracking-wider text-[#0078d4]">
                Stap 1
              </span>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">
                De Quickscan
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                We duiken in je data en processen. Waar staan je bronnen? Wat
                wil je meten? Je krijgt inzicht in je datakwaliteit en een
                concreet advies.
              </p>
            </div>
            <div className="relative rounded-2xl border border-slate-200 bg-white p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0078d4] text-white">
                <Wrench className="h-6 w-6" />
              </div>
              <span className="mt-6 inline-block text-sm font-semibold uppercase tracking-wider text-[#0078d4]">
                Stap 2
              </span>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">
                De Bouw
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Data engineering in Microsoft Fabric en een dashboard op maat in
                Power BI. Van ruwe data naar heldere KPI&apos;s en grafieken die
                jij dagelijks gebruikt.
              </p>
            </div>
            <div className="relative rounded-2xl border border-slate-200 bg-white p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0078d4] text-white">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="mt-6 inline-block text-sm font-semibold uppercase tracking-wider text-[#0078d4]">
                Stap 3
              </span>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">
                Borging &amp; Training
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Wij zorgen dat het blijft werken en dat jij en je team het
                snappen. Documentatie, training en optioneel doorlopend beheer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. PACKAGES / PRICING ─── */}
      <section
        id="pakketten"
        className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
            Onze Pakketten
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-600">
            Transparante pakketten, afgestemd op de behoefte van het MKB.
          </p>
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border-2 border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">
                De Quickscan
              </h3>
              <p className="mt-2 text-sm font-medium text-[#0078d4]">
                Vaste prijs · lage drempel
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                Inzicht in je datakwaliteit en een roadmap. Ideaal om te starten
                zonder grote investering. Na de Quickscan weet je precies wat er
                mogelijk is.
              </p>
              <Link
                href="#contact"
                className="mt-6 inline-block text-sm font-semibold text-[#0078d4] hover:underline"
              >
                Quickscan aanvragen →
              </Link>
            </div>
            <div className="rounded-2xl border-2 border-[#0078d4] bg-white p-8 shadow-md ring-2 ring-[#0078d4]/20">
              <div className="inline-block rounded-full bg-[#ffb900]/20 px-3 py-1 text-xs font-semibold text-slate-700">
                Populair
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">
                Dashboard Project
              </h3>
              <p className="mt-2 text-sm font-medium text-[#0078d4]">
                Op maat
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                Van ruwe data naar je eerste dashboard. Inclusief data-pijplijn in
                Fabric en een Power BI rapport op maat. Eenmalig project.
              </p>
              <Link
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0078d4] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#106ebe]"
              >
                Bespreek je project
              </Link>
            </div>
            <div className="rounded-2xl border-2 border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">
                Managed BI
              </h3>
              <p className="mt-2 text-sm font-medium text-[#0078d4]">
                Maandelijks
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                Continu onderhoud, updates en support. Wij houden je data en
                dashboards actueel en betrouwbaar, zodat jij je kunt richten op
                je bedrijf.
              </p>
              <Link
                href="#contact"
                className="mt-6 inline-block text-sm font-semibold text-[#0078d4] hover:underline"
              >
                Meer info →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. CONTACT / CTA ─── */}
      <section
        id="contact"
        className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                Vraag een gratis Quickscan aan
              </h2>
              <p className="mt-4 max-w-lg text-lg text-slate-600">
                Geen verplichtingen. We nemen contact met je op om je situatie te
                bespreken en te kijken of we je kunnen helpen.
              </p>
              <div className="mt-8 flex items-center gap-3 text-slate-700">
                <Mail className="h-5 w-5 text-[#0078d4]" />
                <a
                  href="mailto:info@integritas-bi.com"
                  className="font-medium hover:text-[#0078d4] hover:underline"
                >
                  info@integritas-bi.com
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <form
                className="space-y-6"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setSubmitMessage(null);
                  setIsSubmitting(true);

                  try {
                    const form = e.currentTarget;
                    const formData = new FormData(form);

                    const response = await fetch(
                      "https://formspree.io/f/mbdadzwo",
                      {
                        method: "POST",
                        headers: {
                          Accept: "application/json",
                        },
                        body: formData,
                      }
                    );

                    if (response.ok) {
                      form.reset();
                      setSubmitMessage(
                        "Bedankt voor je aanvraag! We nemen zo snel mogelijk contact met je op."
                      );
                    } else {
                      setSubmitMessage(
                        "Er ging iets mis bij het versturen. Probeer het later opnieuw of mail naar info@integritas-bi.com."
                      );
                    }
                  } catch (error) {
                    setSubmitMessage(
                      "Er ging iets mis bij het versturen. Controleer je verbinding of mail naar info@integritas-bi.com."
                    );
                  } finally {
                    setIsSubmitting(false);
                  }
                }}
              >
                <input
                  type="hidden"
                  name="_subject"
                  value="Nieuwe Quickscan Aanvraag!"
                />
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Naam
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Jan Jansen"
                    className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-[#0078d4] focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700"
                  >
                    E-mailadres
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="jan@bedrijf.nl"
                    className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-[#0078d4] focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Bedrijfsnaam
                  </label>
                  <input
                    id="company"
                    type="text"
                    name="company"
                    placeholder="Mijn BV"
                    className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-[#0078d4] focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Waar kunnen we je mee helpen?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Beschrijf kort je situatie en wat je wilt bereiken."
                    className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-[#0078d4] focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0078d4] px-8 py-3.5 font-semibold text-white shadow-sm transition hover:bg-[#106ebe] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  <span>{isSubmitting ? "Versturen..." : "Verstuur aanvraag"}</span>
                  <Send className="h-4 w-4" />
                </button>
                {submitMessage && (
                  <p className="text-sm text-slate-600">{submitMessage}</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-slate-200 bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm text-slate-500">© Integritas BI</span>
          <div className="flex gap-6">
            <Link
              href="#herkenbaar"
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Het probleem
            </Link>
            <Link
              href="#oplossing"
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              De oplossing
            </Link>
            <Link
              href="#werkwijze"
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Werkwijze
            </Link>
            <Link
              href="#pakketten"
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Pakketten
            </Link>
            <a
              href="mailto:info@integritas-bi.com"
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
