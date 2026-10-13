import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ArteStudio | Oficinas de Criação",
  description: "Plataforma de gestão e oficinas de arte",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />

        <main className="flex-1">{children}</main>

        <footer className="border-t border-border py-6 text-center text-sm text-muted">
          <p>
            © {new Date().getFullYear()} ArteStudio. Todos os direitos
            reservados.
          </p>
        </footer>
      </body>
    </html>
  );
}
