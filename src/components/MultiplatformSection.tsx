"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { ArrowUpRight, Laptop, Smartphone } from "lucide-react";
import { ASSETS, WEB_APP_URL } from "@/lib/constants";

export function MultiplatformSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 240,
    damping: 22,
  });
  const translateX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 240,
    damping: 24,
  });
  const translateY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-6, 6]), {
    stiffness: 240,
    damping: 24,
  });

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section aria-labelledby="titulo-multiplataforma" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden rounded-[28px] border border-slate-200/90 bg-white/95 shadow-soft"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Palco visual limpo e interativo (notebook + celular) */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative flex cursor-default items-center justify-center overflow-hidden bg-gradient-to-br from-[#f3f8fe] via-[#f9fcff] to-[#eef5fc] px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:border-r lg:border-slate-200/75"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex aspect-[680/450] w-full max-w-[540px] items-center justify-center"
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  x: translateX,
                  y: translateY,
                  transformPerspective: 1100,
                }}
                whileHover={{ scale: 1.045 }}
                transition={{
                  scale: { type: "spring", stiffness: 280, damping: 20 },
                }}
                className="flex h-full w-full items-center justify-center will-change-transform"
              >
                <Image
                  src={ASSETS.devices}
                  alt="Espaço ESP/MA em funcionamento simultâneo no computador pela versão Web e no smartphone pelo aplicativo"
                  width={1080}
                  height={1080}
                  className="pointer-events-none h-auto w-[152%] max-w-none shrink-0 select-none"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Texto institucional e síntese das plataformas */}
          <div className="flex flex-col justify-center gap-5 p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-espma-sky">
                Experiência multiplataforma
              </p>
              <h2
                id="titulo-multiplataforma"
                className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl"
              >
                No computador da unidade ou na palma da mão
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Solicite uma reserva no navegador do trabalho e acompanhe
                confirmações ou eventos pelo celular. A mesma conta institucional
                mantém suas informações sincronizadas em qualquer tela.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/75 p-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-espma-blue shadow-sm ring-1 ring-slate-200/80">
                  <Laptop className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">
                    Versão Web no navegador
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    Compatível com computadores, tablets e iPhone (iOS), sempre
                    atualizada e sem precisar instalar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/75 p-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-espma-sky shadow-sm ring-1 ring-slate-200/80">
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">
                    Aplicativo Android dedicado
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    Acesso prático pela tela inicial do aparelho para consultar
                    ocupações e eventos no dia a dia.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-espma-blue transition-colors hover:text-navy-900"
              >
                <span>Abrir Espaço ESP/MA na Web</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
