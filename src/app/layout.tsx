import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SEMANTIAR Quiz | Semántica clínica SNOMED CT",
  description:
    "Juego de calibración de semántica clínica: categoría, polaridad, certeza, temporalidad y término SNOMED CT sobre casos reales anotados.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
