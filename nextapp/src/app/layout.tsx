import type { Metadata } from "next";
import { Bangers, DM_Sans } from "next/font/google";
import "./globals.css";

const bangers = Bangers({
  variable: "--font-bangers",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raajveer Nath",
  description: "Markets, building, butter chicken, and everything in between.",
  openGraph: {
    title: "Raajveer Nath",
    description: "Markets, building, butter chicken, and everything in between.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bangers.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full bg-[#FAFAF0] text-[#0D0D0D] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
