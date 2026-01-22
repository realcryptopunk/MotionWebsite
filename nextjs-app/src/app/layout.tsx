import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Motion - Master Money Skills. Level Up Your Financial Life.",
  description:
    "A gamified financial education app that teaches money concepts through interactive lessons, quizzes, and courses. Learn budgeting, investing, credit scores, and more with XP, coins, streaks, and achievements.",
  keywords: ["financial education", "money app", "budgeting", "investing", "personal finance", "gamified learning", "financial literacy"],
  openGraph: {
    title: "Motion - Master Money Skills. Level Up Your Financial Life.",
    description:
      "Learn personal finance through play. Interactive lessons, AI coaching, and gamification make mastering money fun.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
