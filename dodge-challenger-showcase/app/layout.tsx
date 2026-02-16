import type { Metadata } from "next";
import { Russo_One, Saira } from "next/font/google";
import "./globals.css";

const russoOne = Russo_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-russo-one",
});

const saira = Saira({
  subsets: ["latin"],
  variable: "--font-saira",
});

export const metadata: Metadata = {
  title: "2018 Dodge Challenger SRT Hellcat",
  description: "Domestic. Not Domesticated.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${russoOne.variable} ${saira.variable} antialiased bg-dodge-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
