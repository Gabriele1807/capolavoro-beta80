import type { Metadata } from "next";
import Accordion from "../_components/Accordion";

export const metadata: Metadata = {
  title: "Capolavoro 2026 | Caso studio",
  description:
    "Analisi interattiva del problema di rete con sezioni espandibili, cause e soluzioni proposte.",
  openGraph: {
    title: "Capolavoro 2026 | Caso studio",
    description:
      "Analisi interattiva del problema di rete con sezioni espandibili, cause e soluzioni proposte.",
    images: [{ url: "/og.svg" }],
  },
};

const analysisItems = [
  {
    title: "1. Dati certi",
    icon: "01",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Server esterno presso azienda terza.</li>
        <li>Reti separate per docenti e studenti.</li>
        <li>Rete studenti funzionante senza anomalie.</li>
        <li>Problemi concentrati sulla rete docenti.</li>
      </ul>
    ),
  },
  {
    title: "2. Punti bui",
    icon: "02",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Configurazione esatta delle reti interne.</li>
        <li>Stato e carico del server esterno.</li>
        <li>Eventuale perdita pacchetti intermittente.</li>
      </ul>
    ),
  },
  {
    title: "3. Possibili cause",
    icon: "03",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Perdita pacchetti sulla rete docenti.</li>
        <li>Latenza o congestione verso il server esterno.</li>
        <li>Problemi di sincronizzazione del database.</li>
        <li>Congestione interna sulla rete docenti.</li>
      </ul>
    ),
  },
  {
    title: "4. Ragionamenti",
    icon: "04",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Confronto diretto tra rete docenti e studenti.</li>
        <li>Esclusione di problemi lato studenti.</li>
        <li>Focalizzazione su infrastruttura docenti e server.</li>
      </ul>
    ),
  },
  {
    title: "5. Soluzione proposta",
    icon: "05",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Analisi traffico rete docenti con strumenti mirati.</li>
        <li>Verifica della connessione e dei log del server esterno.</li>
        <li>Ottimizzazione della sincronizzazione del database.</li>
      </ul>
    ),
  },
];

export default function CasoStudioPage() {
  return (
    <div className="px-5 pb-16 pt-12">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0066cc]">
            Caso studio
          </p>
          <h1 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            Analisi interattiva del problema di rete
          </h1>
          <p className="max-w-3xl text-base leading-7 text-slate-600">
            Il sistema di registro elettronico mostra presenze e assenze che
            cambiano stato dopo pochi minuti. Parallelamente, la rete docenti
            risulta lenta, mentre la rete studenti e stabile. Il server e
            ospitato esternamente presso un'azienda terza.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Sintomi
              </p>
              <p className="mt-2 text-sm text-slate-700">
                Anomalie di stato nel registro, lentezza rete docenti.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Contesto
              </p>
              <p className="mt-2 text-sm text-slate-700">
                Server esterno, reti separate, studenti senza problemi.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Obiettivo
              </p>
              <p className="mt-2 text-sm text-slate-700">
                Isolare la causa e proporre interventi prioritari.
              </p>
            </div>
          </div>
        </div>
        <Accordion items={analysisItems} />
      </section>
    </div>
  );
}
