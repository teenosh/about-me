import type { Metadata } from "next";
import { Onest, Unbounded } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
});

const description =
  "Студент Computer Science (AITU). Бэкенд на Java Spring Boot и NestJS, игры на Unity и Unreal Engine.";

export const metadata: Metadata = {
  title: "Болат Бекжан (teenosh)",
  description,
  openGraph: {
    title: "Болат Бекжан (teenosh)",
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${onest.variable} ${unbounded.variable}`}>
      <body className="flex min-h-screen flex-col bg-papaya font-sans text-space antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
