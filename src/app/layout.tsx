import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PitBot - Seu Copiloto Inteligente no Mundo da Fórmula 1",
  description: "Acompanhe pilotos, equipes, circuitos e curiosidades com a ajuda de uma IA treinada para entender tudo sobre a F1 — de estatísticas históricas a bastidores da temporada atual.",
  keywords: "F1, Fórmula 1, Claude 3.7, AI, Chatbot, Pilotos, Corridas, PitBot, Pit Stop",
  authors: [{ name: "PitBot Team" }],
  openGraph: {
    title: "PitBot - Seu Copiloto Inteligente no Mundo da Fórmula 1",
    description: "Chat com IA especializada em F1 usando Claude 3.7 Sonnet",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black`}
      >
        {children}
      </body>
    </html>
  );
}
