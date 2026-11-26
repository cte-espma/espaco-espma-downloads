"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { ASSETS } from "@/lib/constants";

export function PhoneMockup() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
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
    <motion.aside
      aria-label="Visualização da interface do Espaço ESP/MA"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex items-center justify-center py-4 lg:py-2"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Brilho ambiente sutil */}
      <div
        className="pointer-events-none absolute -z-10 h-[440px] w-[300px] rounded-full opacity-80 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(2, 132, 199, 0.20), transparent 60%), radial-gradient(circle at 75% 75%, rgba(244, 149, 22, 0.14), transparent 55%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1000,
        }}
        className="relative"
      >
        {/* Moldura do smartphone */}
        <div className="relative w-[244px] rounded-[42px] bg-[#0f172a] p-2.5 shadow-phone ring-4 ring-slate-800/90 sm:w-[272px]">
          {/* Detalhe sutil de brilho lateral */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[42px] ring-1 ring-inset ring-white/15"
            aria-hidden="true"
          />

          {/* Ilha superior (câmera e sensor) */}
          <div
            className="absolute left-1/2 top-[18px] z-10 flex h-[18px] w-[76px] -translate-x-1/2 items-center justify-center gap-1.5 rounded-full bg-[#020617]"
            aria-hidden="true"
          >
            <span className="h-[7px] w-[7px] rounded-full bg-slate-800" />
            <span className="h-[3px] w-[20px] rounded-full bg-slate-900" />
          </div>

          {/* Tela real do app */}
          <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[33px] bg-white ring-1 ring-black/10">
            <Image
              src={ASSETS.preview}
              alt="Tela inicial do aplicativo Espaço ESP/MA exibindo resumo de eventos e gráfico de ocupação das salas"
              width={522}
              height={1279}
              priority
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Cartão flutuante discreto com ícone do app */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-4 bottom-5 z-20 flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-card backdrop-blur-md sm:-right-7"
        >
          <Image
            src={ASSETS.icon}
            alt="Ícone do Espaço ESP/MA"
            width={512}
            height={512}
            className="h-9 w-9 rounded-xl object-cover shadow-sm"
          />
          <div className="leading-tight">
            <p className="text-xs font-extrabold text-navy-900">
              Espaço ESP/MA
            </p>
            <p className="text-[11px] font-semibold text-emerald-600">
              Web e Android
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.aside>
  );
}
