import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Patties • Famous Burgers | The Original Ultrasmash®",
  description:
    "A 1ª hamburgueria do Brasil especializada em ultra-smashed. Carne prensada bem fininha, borda crocante, ovos 100% livres de gaiolas e nossas Portinhas em São Paulo.",
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  // TEMPORÁRIO (PRÉVIA): liberar indexação no lançamento oficial
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  keywords: [
    "Patties",
    "Patties Burger",
    "Famous Hamburgers",
    "Ultrasmash",
    "Hamburgueria São Paulo",
    "Portinhas Patties",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-white text-[#0B192C] antialiased selection:bg-[#F5B800] selection:text-[#0B192C]">
        {children}
      </body>
    </html>
  );
}
