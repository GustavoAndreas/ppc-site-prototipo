import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PPC Copiadora | Gráfica rápida e plotagem em Sorocaba",
  description:
    "Cópias, impressões, gráfica rápida, cartões, banners, apostilas e plotagens em Sorocaba. Conheça os serviços da PPC Copiadora.",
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
