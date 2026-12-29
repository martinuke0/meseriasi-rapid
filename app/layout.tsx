import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meseriași Rapid | Instalații, reparații, curățenie în orașele mari",
  description: "Găsește rapid meseriași verificați în București, Cluj, Timișoara. Cerere mare, ofertă mică de forță de muncă calificată.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}