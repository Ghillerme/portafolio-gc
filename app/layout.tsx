import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GC — Estudio",
  description: "Portafolio de arquitectura, arte y tatuaje simbólico.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
