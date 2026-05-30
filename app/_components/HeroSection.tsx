import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
      <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0066cc]">
            Capolavoro 2026
          </p>
          <h1 className="text-3xl font-semibold leading-tight text-slate-900 md:text-4xl">
            Problem Solving in ambito IT
          </h1>
          <p className="text-base leading-7 text-[#374151]">
            Un percorso che racconta l'esperienza Beta80 e il metodo usato per
            analizzare criticita di rete e servizi digitali.
          </p>
          <Link
            href="/caso-studio"
            className="inline-flex w-fit rounded-full bg-[#0066cc] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#004a99]"
          >
            Esplora il progetto
          </Link>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-200">
            Focus
          </p>
          <div className="mt-4 grid gap-4 text-sm">
            <div>
              <p className="font-semibold">Azienda</p>
              <p className="text-slate-300">Beta80 Group</p>
            </div>
            <div>
              <p className="font-semibold">Tema</p>
              <p className="text-slate-300">
                Stabilita registro elettronico e rete docenti
              </p>
            </div>
            <div>
              <p className="font-semibold">Obiettivo</p>
              <p className="text-slate-300">
                Individuare cause, impatti e azioni operative
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
