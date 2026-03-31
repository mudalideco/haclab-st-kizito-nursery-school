import type { Metadata } from "next";
import { Fredoka, DM_Sans, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "St. Kizito Nursery School — Where Little Hearts Grow Big | Namugongo, Kampala",
  description: "Established nursery school in Namugongo, Kampala offering quality early childhood education with faith-based values, holistic curriculum, and a safe nurturing environment for children ages 2-6.",
  keywords: ["nursery school", "Namugongo", "Kampala", "early childhood education", "St. Kizito", "Uganda"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${dmSans.variable} ${nunito.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">{children}</body>
    </html>
  );
}
