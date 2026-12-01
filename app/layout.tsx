import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jhon & Jeidy se Casan | 26 de Diciembre 2026 — Cali, Colombia",
  description:
    "Con la bendición de Dios y el amor de nuestras familias, Jhon y Jeidy te invitan a compartir el día más importante de sus vidas. Ceremonia religiosa en la Parroquia Santa Lucía, Cali.",
  keywords: ["matrimonio", "boda", "Jhon", "Jeidy", "Cali", "Colombia", "invitación digital"],
  openGraph: {
    title: "Jhon & Jeidy se Casan 💍",
    description: "Dos almas, un corazón y una promesa para toda la vida.",
    type: "website",
    locale: "es_CO",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-CO">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Great+Vibes&family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#C9A96E" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
