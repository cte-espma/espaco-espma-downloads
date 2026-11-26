"use client";

import { motion } from "framer-motion";
import {
  Building2,
  CalendarDays,
  ClipboardCheck,
  Clock,
  type LucideIcon,
} from "lucide-react";

interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
}

const FEATURES: FeatureItem[] = [
  {
    title: "Reserva de Salas e Auditórios",
    description:
      "Solicite salas de aula, laboratórios e auditórios definindo data, horário, finalidade e estrutura necessária.",
    icon: Building2,
    iconBg: "bg-blue-50 ring-blue-100",
    iconColor: "text-espma-blue",
  },
  {
    title: "Agenda Institucional de Eventos",
    description:
      "Acompanhe a programação oficial de cursos, seminários, oficinas e encontros promovidos pela ESP/MA.",
    icon: CalendarDays,
    iconBg: "bg-sky-50 ring-sky-100",
    iconColor: "text-espma-sky",
  },
  {
    title: "Disponibilidade em Tempo Real",
    description:
      "Verifique instantaneamente quais espaços estão livres ou ocupados antes de planejar sua atividade.",
    icon: Clock,
    iconBg: "bg-amber-50 ring-amber-100",
    iconColor: "text-spaces-orange",
  },
  {
    title: "Acompanhamento de Solicitações",
    description:
      "Consulte aprovações, atualizações e o histórico completo das suas reservas em um único ambiente.",
    icon: ClipboardCheck,
    iconBg: "bg-emerald-50 ring-emerald-100",
    iconColor: "text-emerald-600",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="funcionalidades"
      aria-labelledby="titulo-funcionalidades"
      className="scroll-mt-24 space-y-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl space-y-2"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-espma-sky">
          Funcionalidades
        </p>
        <h2
          id="titulo-funcionalidades"
          className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl"
        >
          Gestão integrada dos espaços da ESP/MA
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
          Os mesmos recursos disponíveis tanto na plataforma Web quanto no
          aplicativo Android.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-slate-300/90 hover:shadow-soft"
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${feature.iconBg} ${feature.iconColor}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-bold leading-snug text-navy-900">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
