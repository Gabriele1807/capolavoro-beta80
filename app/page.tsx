import type { Metadata } from "next";
import Link from "next/link";
import Card from "./_components/Card";
import HeroSection from "./_components/HeroSection";

export const metadata: Metadata = {
  title: "Capolavoro 2026 | Home",
  description:
    "Problem solving in ambito IT: esperienza Beta80, caso studio e metodologia applicata.",
  openGraph: {
    title: "Capolavoro 2026 | Home",
    description:
      "Problem solving in ambito IT: esperienza Beta80, caso studio e metodologia applicata.",
    images: [{ url: "/og.svg" }],
  },
};

export default function Home() {
  return (
    <div className="px-5 pb-16 pt-10">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <HeroSection />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Esperienza",
              description:
                "La visita in azienda e l'inquadramento del contesto operativo.",
              href: "/beta80",
              icon: "B",
            },
            {
              title: "Caso studio",
              description:
                "Analisi strutturata del problema di rete e del registro.",
              href: "/caso-studio",
              icon: "C",
            },
            {
              title: "Metodo",
              description:
                "Framework di problem solving replicabile in altri scenari.",
              href: "/metodologia",
              icon: "M",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="h-full"
            >
              <Card
                title={card.title}
                description={card.description}
                icon={<span className="text-sm font-semibold">{card.icon}</span>}
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
