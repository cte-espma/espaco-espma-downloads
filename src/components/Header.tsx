"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ASSETS, WEB_APP_URL } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Multiplataforma", href: "#multiplataforma" },
  { label: "Instalar no Android", href: "#instalar-android" },
] as const;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleViewportChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleViewportChange);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 pt-[3px] backdrop-blur-md transition-shadow duration-300 ${
        isScrolled ? "shadow-[0_12px_30px_-14px_rgba(14,32,66,0.16)]" : ""
      }`}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-6 px-4 sm:h-[78px] sm:px-6">
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Espaço ESP/MA — voltar ao início"
          className="inline-flex shrink-0 items-center rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espma-sky focus-visible:ring-offset-4"
        >
          <Image
            src={ASSETS.logo}
            alt="Logotipo da Escola de Saúde Pública do Estado do Maranhão"
            width={786}
            height={223}
            priority
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Navegação desktop */}
        <div className="hidden items-center gap-8 lg:flex">
          <nav aria-label="Navegação principal">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative text-sm font-semibold text-slate-600 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-espma-sky after:transition-transform after:duration-200 hover:text-navy-900 hover:after:scale-x-100 focus-visible:text-navy-900 focus-visible:outline-none focus-visible:after:scale-x-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-espma-blue hover:shadow-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espma-sky focus-visible:ring-offset-2 active:translate-y-0"
          >
            <span>Acessar Web</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Ações mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-2 text-sm font-bold text-white transition-colors hover:bg-espma-blue sm:inline-flex"
          >
            <span>Acessar Web</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-navy-900 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espma-sky"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full border-b border-slate-200/90 bg-white/95 shadow-soft backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto w-full max-w-[1200px] px-4 pb-6 pt-3 sm:px-6">
              <nav aria-label="Navegação principal">
                <ul className="flex flex-col">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={closeMenu}
                        className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-semibold text-slate-700 transition-colors hover:bg-slate-100/80 hover:text-navy-900"
                      >
                        <span>{link.label}</span>
                        <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-espma-blue"
              >
                <span>Acessar Versão Web</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
