import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ASSETS, WEB_APP_URL } from "@/lib/constants";

export function Header() {
  return (
    <header
      className="sticky top-3 z-40 rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-md sm:px-6"
      role="banner"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
          <Image
            src={ASSETS.logo}
            alt="Logotipo da Escola de Saúde Pública do Maranhão"
            width={786}
            height={223}
            priority
            className="h-9 w-auto shrink-0 object-contain sm:h-10"
          />

          <div
            className="hidden h-7 w-px shrink-0 bg-slate-200 sm:block"
            aria-hidden="true"
          />

          <div className="hidden min-w-0 flex-col sm:flex">
            <span className="truncate text-sm font-extrabold tracking-tight text-navy-900">
              Escola de Saúde Pública do Maranhão
            </span>
            <span className="truncate text-xs font-medium text-slate-500">
              Secretaria de Estado da Saúde — Governo do Maranhão
            </span>
          </div>
        </div>

        <nav
          aria-label="Navegação principal"
          className="flex shrink-0 items-center gap-2 sm:gap-5"
        >
          <a
            href="#funcionalidades"
            className="hidden text-sm font-semibold text-slate-600 transition-colors hover:text-navy-900 lg:inline-block"
          >
            Funcionalidades
          </a>
          <a
            href="#instalar-android"
            className="hidden text-sm font-semibold text-slate-600 transition-colors hover:text-navy-900 lg:inline-block"
          >
            Instalar no Android
          </a>
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-espma-blue/20 bg-sky-50/80 px-3.5 py-2 text-xs font-bold text-espma-blue transition-all hover:border-espma-blue/35 hover:bg-sky-100/80 sm:text-sm"
          >
            <span>Acessar Web</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
