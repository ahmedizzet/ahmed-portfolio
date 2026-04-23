import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Terminal } from "lucide-react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ahmed Abdallah | Full-Stack Engineer",
  description: "Portfolio of Ahmed Abdallah - Full-Stack Engineer and Hardware Enthusiast",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased min-h-screen flex flex-col font-sans`}>
        <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <Terminal className="w-6 h-6 text-emerald-500 group-hover:text-blue-500 transition-colors" />
              <span className="font-mono text-xl font-bold tracking-tight text-slate-50 group-hover:text-blue-500 transition-colors">
                &gt; AA_
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-300">
              <Link href="/projects" className="hover:text-blue-500 transition-colors">Catalog</Link>
              <Link href="/#skills" className="hover:text-blue-500 transition-colors">Skills</Link>
              <Link href="/contact" className="hover:text-blue-500 transition-colors">Contact</Link>
              <a href="/cv.pdf" className="btn-primary ml-4" target="_blank" rel="noopener noreferrer">
                Download CV
              </a>
            </div>
          </div>
        </nav>
        
        <main className="flex-1">
          {children}
        </main>

        <footer className="border-t border-slate-800 py-8 text-center text-slate-400 text-sm mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <p>&copy; {new Date().getFullYear()} Ahmed Abdallah. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
