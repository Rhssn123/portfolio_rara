import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar-s";
import Footer from "@/components/Footer-s";
import DepthGauge from "@/components/motion/DepthGauge";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "Raudina Hibati Sani | Portfolio",
  description:
    "Portfolio Raudina Hibati Sani, lulusan Sistem Informasi yang membangun aplikasi web yang rapi dan paham sisi bisnisnya.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={jakarta.variable}>
      <body className="overflow-x-clip bg-sea-sky font-sans text-sea-ink antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
