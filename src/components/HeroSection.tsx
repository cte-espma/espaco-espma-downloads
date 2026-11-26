"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Globe,
  MonitorSmartphone,
  Smartphone,
} from "lucide-react";
import {
  APK_DOWNLOAD_URL,
  APK_INFO,
  ASSETS,
  WEB_APP_URL,
} from "@/lib/constants";
import { PhoneMockup } from "./PhoneMockup";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export function HeroSection() {
  return (
    <section
      aria-labelledby="titulo-principal"
      className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
    >
      {/* Coluna principal: apresentação e acessos */}
      <div className="flex flex-col gap-6 lg:col-span-7">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="flex items-center gap-4"
        >
          <Image
            src={ASSETS.icon}
            alt="Ícone oficial do Espaço ESP/MA"
            width={512}
            height={512}
            priority
            className="h-14 w-14 shrink-0 rounded-2xl shadow-md ring-1 ring-espma-sky/20 transition-transform duration-200 hover:-rotate-2 hover:scale-105 sm:h-[62px] sm:w-[62px]"
          />
          <div>
            <h1
              id="titulo-principal"
              className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-5xl"
            >
              Espaço{" "}
              <span className="bg-gradient-to-r from-espma-blue to-espma-sky bg-clip-text text-transparent">
                ESP/MA
              </span>
            </h1>
          </div>
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.08}
          className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
        >
          Gerencie reservas de salas e auditórios, acompanhe a agenda
          institucional de eventos e consulte disponibilidades pelo navegador ou
          pelo aplicativo Android.
        </motion.p>

        {/* Central de acesso: Versão Web (primária) + App Android APK (secundária) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.16}
          className="relative overflow-hidden rounded-[26px] border border-slate-200/90 bg-white/95 p-5 shadow-card backdrop-blur-sm sm:p-6"
        >
          {/* Barra superior institucional */}
          <div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy-900 via-espma-blue to-espma-sky-light"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-5">
            {/* Opção 1: Versão Web */}
            <div className="flex flex-col gap-2.5">
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-navy-900 via-espma-blue to-espma-sky px-5 py-4 text-white shadow-cta transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-espma-sky/30 active:translate-y-0 sm:px-6"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-left">
                    <span className="block text-base font-bold leading-tight sm:text-lg">
                      Acessar Versão Web
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-sky-100/90">
                      espacoespma.saude.ma.gov.br
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <p className="flex items-start gap-2 px-1 text-xs leading-relaxed text-slate-500 sm:items-center">
                <MonitorSmartphone
                  className="mt-0.5 h-4 w-4 shrink-0 text-espma-sky sm:mt-0"
                  aria-hidden="true"
                />
                <span>
                  Ideal para computadores, tablets e iPhone (iOS), com acesso
                  imediato pelo navegador e sem instalação.
                </span>
              </p>
            </div>

            {/* Separador limpo */}
            <div className="flex items-center gap-3" aria-hidden="true">
              <div className="h-px flex-1 bg-slate-200/80" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                ou instale no Android
              </span>
              <div className="h-px flex-1 bg-slate-200/80" />
            </div>

            {/* Opção 2: Aplicativo Android (.APK) */}
            <div className="flex flex-col gap-3.5">
              <a
                href={APK_DOWNLOAD_URL}
                download
                className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-espma-blue/20 bg-slate-50/90 px-5 py-3.5 text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-espma-blue/40 hover:bg-sky-50/70 hover:shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-espma-sky/25 active:translate-y-0 sm:px-6"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-espma-blue shadow-sm ring-1 ring-slate-200/80 transition-colors group-hover:bg-espma-blue group-hover:text-white">
                    <Download
                      className="h-5 w-5 transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-left">
                    <span className="block text-sm font-bold text-navy-900 sm:text-base">
                      Baixar App Android (.APK)
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-slate-500">
                      Download direto oficial da ESP/MA
                    </span>
                  </span>
                </span>
                <Smartphone
                  className="hidden h-5 w-5 shrink-0 text-slate-400 transition-colors group-hover:text-espma-blue sm:block"
                  aria-hidden="true"
                />
              </a>

              {/* Metadados técnicos do APK */}
              <div
                className="grid grid-cols-3 gap-2"
                aria-label="Especificações do aplicativo Android"
              >
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-center">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Versão
                  </span>
                  <span className="mt-0.5 block text-xs font-extrabold text-navy-900 sm:text-sm">
                    {APK_INFO.version}
                  </span>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-center">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Tamanho
                  </span>
                  <span className="mt-0.5 block text-xs font-extrabold text-navy-900 sm:text-sm">
                    {APK_INFO.size}
                  </span>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-center">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Requisito
                  </span>
                  <span className="mt-0.5 block text-xs font-extrabold text-navy-900 sm:text-sm">
                    {APK_INFO.requirement}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5 text-xs text-slate-500">
                <span>Primeira vez instalando via APK?</span>
                <a
                  href="#instalar-android"
                  className="inline-flex items-center gap-1 font-bold text-espma-blue transition-colors hover:text-navy-900"
                >
                  <span>Ver passo a passo</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Coluna lateral: mockup interativo */}
      <div className="lg:col-span-5">
        <PhoneMockup />
      </div>
    </section>
  );
}
