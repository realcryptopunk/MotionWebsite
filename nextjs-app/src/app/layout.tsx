import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SwingPro AI - Master Your Golf Swing",
  description:
    "Professional swing analysis powered by 3D AI, LiDAR, and Computer Vision. Get instant feedback and personalized drills to improve your game.",
  keywords: ["golf", "swing analysis", "AI", "golf training", "swing coach"],
  openGraph: {
    title: "SwingPro AI - Master Your Golf Swing",
    description:
      "Professional swing analysis powered by 3D AI, LiDAR, and Computer Vision.",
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
