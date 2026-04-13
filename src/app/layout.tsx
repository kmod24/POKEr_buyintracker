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
  title: "how much you in for",
  description: "how much you in for",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} min-h-dvh bg-cover bg-center bg-no-repeat bg-fixed antialiased`}
      style={{ backgroundImage: "url(/images/pokergreen.jpg)" }}
    >
      <body className="flex min-h-dvh w-full flex-col bg-transparent">
        {children}
      </body>
    </html>
  );
}
