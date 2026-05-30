import type { Metadata } from "next";
import Link from "next/link";
import Card from "../_components/Card";

export const metadata: Metadata = {
  title: "Capolavoro 2026 | Beta80",
  description:
    "Introduzione a Beta80 e descrizione dell'esperienza aziendale tra workshop, teamwork e obiettivi formativi.",
  openGraph: {
    title: "Capolavoro 2026 | Beta80",
    description:
      "Introduzione a Beta80 e descrizione dell'esperienza aziendale tra workshop, teamwork e obiettivi formativi.",
    images: [{ url: "/og.svg" }],
  },
};

export default function Beta80Page() {
  return (
    <div className="px-5 pb-16 pt-12">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0066cc]">
            Beta80
          </p>
          <h1 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            Presentazione azienda e visita sul campo
          </h1>
          <p className="max-w-3xl text-base leading-7 text-[#374151]">
            Beta80 e un'azienda informatica attiva in diversi settori: sviluppo
            software, consulenza IT, servizi cloud e soluzioni per la logistica.
            La visita ha permesso di osservare l'organizzazione interna e il
            modo in cui i team affrontano problemi tecnici reali.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Card
            title="Introduzione a Beta80"
            description="Azienda informatica con competenze su software, consulenza IT, cloud e logistica digitale, orientata a servizi affidabili e scalabili."
            icon={<span className="text-sm font-semibold">B</span>}
          />
          <Card
            title="Esperienza sul campo"
            description="Visita di 4-6 ore (9:00-13:00) con 3-4 classi partecipanti, per osservare processi, ruoli e strumenti utilizzati nei progetti IT."
            icon={<span className="text-sm font-semibold">O</span>}
          />
          <Card
            title="Attivita svolte"
            description="Workshop pratico su problem solving, teamwork e analisi di casi reali, con simulazioni e confronto tra approcci diversi."
            icon={<span className="text-sm font-semibold">A</span>}
          />
          <Card
            title="Obiettivi formativi"
            description="Sviluppare metodologie professionali, pensiero critico e abilita di lavoro di gruppo, con attenzione alla comunicazione tecnica."
            icon={<span className="text-sm font-semibold">R</span>}
          />
        </div>
        <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6 text-sm text-blue-900">
          <p className="font-semibold">Passo successivo</p>
          <p className="mt-2">
            Vai al caso studio per vedere come il problema e stato scomposto in
            ipotesi e verifiche.
          </p>
          <Link
            href="/caso-studio"
            className="mt-4 inline-flex rounded-full bg-[#0066cc] px-4 py-2 text-xs font-semibold text-white"
          >
            Apri il caso studio
          </Link>
        </div>
      </section>
    </div>
  );
}
