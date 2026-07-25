import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PPC — conceito de novo site",
  description: "Protótipo comercial não oficial para a Gráfica PPC.",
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
