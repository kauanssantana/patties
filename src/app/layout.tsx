import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Patties – Famous Hamburgers | The Original Ultrasmash®",
  description:
    "A 1ª hamburgueria do Brasil especializada em ultra-smashed. Carne prensada bem fininha, borda crocante, ovos 100% livres de gaiolas e nossas Portinhas em São Paulo.",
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
