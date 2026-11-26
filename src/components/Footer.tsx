import Image from "next/image";
import { ASSETS, APK_DOWNLOAD_URL, APK_INFO, WEB_APP_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer
      role="contentinfo"
      className="mt-auto rounded-2xl border border-slate-200/90 bg-white/95 px-5 py-5 shadow-sm sm:px-6"
    >
      <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
        <div className="space-y-1">
          <p className="text-sm font-extrabold text-navy-900">
            Escola de Saúde Pública do Estado do Maranhão — ESP/MA
          </p>
          <p className="text-xs text-slate-500">
            Secretaria de Estado da Saúde (SES-MA) — Governo do Maranhão
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-semibold text-espma-blue">
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-navy-900 hover:underline"
            >
              Versão Web oficial
            </a>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <a
              href={APK_DOWNLOAD_URL}
              download
              className="transition-colors hover:text-navy-900 hover:underline"
            >
              Download Android ({APK_INFO.version})
            </a>
          </div>
        </div>

        <Image
          src={ASSETS.footerLogos}
          alt="Marcas institucionais da ESP/MA, Secretaria de Estado da Saúde e Governo do Maranhão"
          width={3572}
          height={600}
          className="h-9 w-auto max-w-full object-contain sm:h-11"
        />
      </div>
    </footer>
  );
}
