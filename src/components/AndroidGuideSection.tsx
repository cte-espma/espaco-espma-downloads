"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Settings,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import { APK_DOWNLOAD_URL, APK_INFO, WEB_APP_URL } from "@/lib/constants";

interface InstallStep {
  number: string;
  title: string;
  description: string;
  highlight: string;
  icon: LucideIcon;
  badgeStyle: string;
  hoverBorder: string;
}

const INSTALL_STEPS: InstallStep[] = [
  {
    number: "1",
    title: "Baixar o arquivo",
    description:
      "Toque no botão de download e aguarde concluir. Se o navegador pedir confirmação, selecione ",
    highlight: "Fazer o download mesmo assim.",
    icon: Download,
    badgeStyle: "from-[#f49516] to-[#ed6c17]",
    hoverBorder: "hover:border-[#ed6c17]/60",
  },
  {
    number: "2",
    title: "Permitir fontes desconhecidas",
    description:
      "Abra o arquivo pela notificação ou pela pasta Downloads. Se o Android solicitar autorização, ative ",
    highlight: "Permitir desta fonte.",
    icon: Settings,
    badgeStyle: "from-[#e9b03d] to-[#f49516]",
    hoverBorder: "hover:border-[#f49516]/60",
  },
  {
    number: "3",
    title: "Concluir a instalação",
    description:
      "Confirme tocando em Instalar e aguarde alguns segundos. Em seguida, basta abrir o ",
    highlight: "Espaço ESP/MA.",
    icon: CheckCircle2,
    badgeStyle: "from-[#cc851d] to-[#c4a377]",
    hoverBorder: "hover:border-[#cc851d]/60",
  },
];

export function AndroidGuideSection() {
  return (
    <section
      id="instalar-android"
      aria-labelledby="titulo-guia-android"
      className="scroll-mt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[28px] border border-slate-200/90 bg-white/95 p-6 shadow-soft sm:p-8 lg:p-10"
      >
        {/* Cabeçalho da seção */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-spaces-orange">
              Guia rápido Android
            </p>
            <h2
              id="titulo-guia-android"
              className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl"
            >
              Como instalar o aplicativo (.APK)
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              A instalação direta leva menos de um minuto. Em iPhones (iOS) ou
              computadores, utilize a versão Web pelo navegador.
            </p>
          </div>

          <a
            href={APK_DOWNLOAD_URL}
            download
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-espma-blue"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Baixar APK ({APK_INFO.version})</span>
          </a>
        </div>

        {/* 3 Passos de instalação com paleta quente do app */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {INSTALL_STEPS.map((step, index) => {
            const StepIcon = step.icon;
            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/75 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md ${step.hoverBorder}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-sm font-extrabold text-white shadow-sm ${step.badgeStyle}`}
                    >
                      {step.number}
                    </span>
                    <h3 className="text-sm font-bold text-navy-900 sm:text-base">
                      {step.title}
                    </h3>
                  </div>
                  <StepIcon
                    className="h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                </div>

                <p className="text-sm leading-relaxed text-slate-600">
                  {step.description}
                  <strong className="font-semibold text-navy-900">
                    {step.highlight}
                  </strong>
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Aviso institucional de segurança */}
        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#e9b03d]/40 bg-[#fffaf0] p-4 sm:p-5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f9dbaa]/60 text-[#ed6c17]">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="space-y-1.5 text-sm leading-relaxed text-[#78350f]">
            <p className="font-bold text-[#451a03]">
              Por que o Android exibe um aviso de segurança ao baixar?
            </p>
            <p>
              Mensagens como <em>&ldquo;O arquivo pode ser nocivo&rdquo;</em>{" "}
              são exibidas por padrão sempre que um aplicativo é baixado fora da
              Google Play Store. Este pacote é distribuído diretamente no canal
              oficial da Escola de Saúde Pública do Estado do Maranhão (ESP/MA).
              Caso prefira não instalar o arquivo no aparelho, você pode usar a{" "}
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-espma-blue underline decoration-espma-blue/40 underline-offset-2 transition-colors hover:text-navy-900"
              >
                <span>Versão Web oficial</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>{" "}
              diretamente pelo navegador.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
