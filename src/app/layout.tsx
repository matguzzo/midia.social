import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "midialogia.social",
  description: "midia(logia) social é a rede social dos estudantes, egressos e projetos do curso em comunicação social - midialogia da UNICAMP. um arquivo vivo de quem cursa ou já passou pelo curso nos últimos 22 anos.",
  openGraph: {
    title: "midialogia.social",
    description: "midia(logia) social é a rede social dos estudantes, egressos e projetos do curso em comunicação social - midialogia da UNICAMP. um arquivo vivo de quem cursa ou já passou pelo curso nos últimos 22 anos.",
    url: "https://midialogia.social",
    siteName: "midialogia.social",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "midialogia.social",
    description: "midia(logia) social é a rede social dos estudantes, egressos e projetos do curso em comunicação social - midialogia da UNICAMP.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        {/* Google Fonts — Nokia pixel aesthetic */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Share+Tech+Mono&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-nokia-bg text-nokia-text antialiased">
        {children}
      </body>
    </html>
  );
}
