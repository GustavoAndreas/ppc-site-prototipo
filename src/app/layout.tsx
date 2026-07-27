import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PPC Copiadora | Gráfica rápida, plotagem e impressão em Sorocaba",
  description:
    "Gráfica rápida, plotagem, cópias, encadernações, materiais corporativos, promocionais e impressão UV em Sorocaba. Solicite seu orçamento.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
