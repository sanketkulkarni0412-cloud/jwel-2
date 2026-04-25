import type { Metadata } from "next";
import { Playfair_Display, Manrope, Cinzel } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aura & Gilded",
  description: "Aura & Gilded - Premium E-commerce Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${manrope.variable} ${cinzel.variable} h-full antialiased light`}
    >
      <body className="min-h-full flex flex-col bg-surface text-on-surface selection:bg-primary-container/30">
        {children}
      </body>
    </html>
  );
}
