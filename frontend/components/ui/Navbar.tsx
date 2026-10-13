"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export function Navbar() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      document.documentElement.classList.contains("dark") ||
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* logo e marca */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 overflow-hidden rounded-full border border-brand-ocre shadow-sm">
            <Image
              src="/logo.png"
              alt="ArteStudio Logo"
              fill
              sizes="48px"
              className="object-cover group-hover:scale-105 transition-transform duration-200"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-foreground">
              Arte<span className="text-brand-teal">Studio</span>
            </span>
            <span className="text-[10px] tracking-widest uppercase text-muted font-medium">
              Oficinas de Criação
            </span>
          </div>
        </Link>

        {/* links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-brand-teal transition-colors">
            Início
          </Link>
          <Link
            href="/courses"
            className="hover:text-brand-teal transition-colors"
          >
            Cursos & Oficinas
          </Link>
          <Link
            href="/admin"
            className="hover:text-brand-teal transition-colors"
          >
            Área Restrita
          </Link>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label="Alternar entre tema claro e escuro"
            className="p-2.5 rounded-lg border border-border bg-card-bg text-foreground hover:border-brand-teal transition-all shadow-sm cursor-pointer"
          >
            {isDark ? (
              <Sun
                size={20}
                className="text-brand-amarelo transition-transform hover:rotate-45"
              />
            ) : (
              <Moon
                size={20}
                className="text-brand-teal transition-transform hover:-rotate-12"
              />
            )}
          </button>

          <Link
            href="/courses"
            className="bg-brand-teal hover:bg-brand-teal/90 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all hidden sm:inline-block"
          >
            Explorar Oficinas
          </Link>
        </div>
      </div>
    </header>
  );
}