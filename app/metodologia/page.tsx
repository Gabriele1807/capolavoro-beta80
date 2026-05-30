import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Capolavoro 2026 | Metodologia",
  description:
    "Framework di problem solving IT professionale con step operativi e approccio sistemico.",
  openGraph: {
    title: "Capolavoro 2026 | Metodologia",
    description:
      "Framework di problem solving IT professionale con step operativi e approccio sistemico.",
    images: [{ url: "/og.svg" }],
  },
};

const steps = [
  {
    title: "1. Raccolta dati",
    detail:
      "Raccolta di log, metriche e informazioni di contesto per definire il perimetro dell'analisi.",
  },
  {
    title: "2. Certezze e incertezze",
    detail:
      "Classificazione delle evidenze disponibili e individuazione delle aree ancora non chiarite.",
  },
  {
    title: "3. Formulazione ipotesi",
    detail:
      "Costruzione di ipotesi tecniche verificabili, con priorita basate sull'impatto.",
  },
  {
    title: "4. Analisi delle cause",
    detail:
      "Verifica sistematica delle cause principali e confronto con scenari funzionanti.",
  },
  {
    title: "5. Proposta soluzioni",
    detail:
      "Definizione di azioni correttive e preventive con indicatori di efficacia.",
  },
];

export default function MetodologiaPage() {
  return (
    <div className="px-5 pb-16 pt-12">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0066cc]">
            Metodologia
          </p>
          <h1 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            Framework di problem solving IT professionale
          </h1>
          <p className="max-w-3xl text-base leading-7 text-[#374151]">
            Un metodo strutturato per analizzare problemi complessi in ambito IT,
            trasformando dati tecnici in decisioni operative e verificabili.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                {step.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#374151]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-[#374151] shadow-sm">
          <p className="font-semibold text-slate-900">Approccio sistemico</p>
          <p className="mt-2 leading-6">
            La documentazione e fondamentale per tracciare decisioni, ipotesi e
            risultati. Un approccio sistemico consente di correlare rete,
            applicazioni e infrastrutture, garantendo coerenza nelle verifiche.
          </p>
          <p className="mt-3 leading-6">
            Il framework e applicabile a diversi scenari IT: performance di
            rete, stabilita applicativa, sicurezza, integrazione tra sistemi e
            gestione di servizi cloud.
          </p>
        </div>
      </section>
    </div>
  );
}
