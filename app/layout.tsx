import type { Metadata } from "next";
import "./globals.css";
import Footer from "./_components/Footer";
import NavBar from "./_components/NavBar";

export const metadata: Metadata = {
  title: "Capolavoro - Problem Solving Aziendale",
  description:
    "Documentazione di un'esperienza di problem solving aziendale con focus su analisi, metodo e risultati.",
  metadataBase: new URL(
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000"
  ),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] font-sans">
        <NavBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
