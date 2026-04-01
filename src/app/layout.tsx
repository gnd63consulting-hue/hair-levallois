import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Hair Levallois | Salon de Coiffure Premium",
  description: "Hair Levallois - Votre salon de coiffure premium à Levallois-Perret. Coupe, couleur, soins et bridal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${instrumentSerif.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}