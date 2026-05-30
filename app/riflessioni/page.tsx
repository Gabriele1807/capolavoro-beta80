import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Capolavoro 2026 | Riflessioni",
  description:
    "Competenze sviluppate, collegamenti disciplinari e valore dell'esperienza aziendale.",
  openGraph: {
    title: "Capolavoro 2026 | Riflessioni",
    description:
      "Competenze sviluppate, collegamenti disciplinari e valore dell'esperienza aziendale.",
    images: [{ url: "/og.svg" }],
  },
};

const competenze = [
  {
    title: "Analisi tecnica",
    detail:
      "Capacita di interpretare log, metriche di rete e indicatori di servizio.",
  },
  {
    title: "Teamwork",
    detail:
      "Collaborazione strutturata con ruoli chiari e obiettivi condivisi.",
  },
  {
    title: "Comunicazione",
    detail:
      "Presentazione di risultati tecnici con linguaggio accessibile e preciso.",
  },
];

export default function RiflessioniPage() {
  return (
    <div className="px-5 pb-16 pt-12">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0066cc]">
            Riflessioni
          </p>
          <h1 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            Competenze e conclusioni
          </h1>
          <p className="max-w-3xl text-base leading-7 text-[#374151]">
            L'esperienza ha evidenziato l'importanza di un metodo strutturato e
            della collaborazione per affrontare problemi IT complessi.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {competenze.map((competenza) => (
            <div
              key={competenza.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                {competenza.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#374151]">
                {competenza.detail}
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Connessioni e valore</h2>
          <p className="mt-3 text-sm leading-7 text-[#374151]">
            Le attivita svolte hanno creato collegamenti diretti con discipline
            come reti, sistemi e database, rendendo piu concreto il legame tra
            teoria e pratica. L'esperienza aziendale ha rafforzato la
            consapevolezza del percorso professionale e l'importanza di operare
            con metodo e precisione.
          </p>
          <p className="mt-3 text-sm leading-7 text-[#374151]">
            La visione di un contesto reale di lavoro ha mostrato quanto sia
            decisiva la comunicazione tecnica per guidare decisioni e
            collaborazioni efficaci.
          </p>
        </div>
      </section>
    </div>
  );
}
