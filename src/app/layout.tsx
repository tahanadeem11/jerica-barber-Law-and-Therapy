import type { Metadata } from "next";
import { Caveat, Cormorant_Garamond, Libre_Caslon_Text, Nunito, Pinyon_Script, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const body = Source_Sans_3({ variable: "--font-body", subsets: ["latin"] });
const heading = Libre_Caslon_Text({ variable: "--font-heading", subsets: ["latin"], weight: ["400", "700"] });
const accent = Pinyon_Script({ variable: "--font-accent", subsets: ["latin"], weight: "400" });
const calmHeading = Cormorant_Garamond({ variable: "--font-calm-heading", subsets: ["latin"], weight: ["500", "600", "700"] });
const calmBody = Nunito({ variable: "--font-calm-body", subsets: ["latin"] });
const calmHand = Caveat({ variable: "--font-calm-hand", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jerica Barber | Law Office and Therapy & Wellness Services",
  description:
    "The Law Office of Jerica Barber and Jerica Barber Therapy & Wellness Services.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${body.variable} ${heading.variable} ${accent.variable} ${calmHeading.variable} ${calmBody.variable} ${calmHand.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
