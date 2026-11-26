import Image from "next/image";
import { Clock, ExternalLink, Mail, MapPin } from "lucide-react";
import {
  ASSETS,
  CAMPUS_VIRTUAL_URL,
  ESP_PORTAL_URL,
  INSTITUTIONAL_CONTACT,
  SES_PORTAL_URL,
} from "@/lib/constants";

const QUICK_LINKS = [
  { label: "Portal Oficial ESP/MA", href: ESP_PORTAL_URL },
  { label: "Campus Virtual (Moodle)", href: CAMPUS_VIRTUAL_URL },
  { label: "Secretaria de Estado da Saúde (SES-MA)", href: SES_PORTAL_URL },
] as const;

function FooterHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 id={id} className="text-xs font-bold uppercase tracking-[0.14em] text-white">
        {children}
      </h2>
      <span className="mt-2.5 block h-0.5 w-8 rounded-full bg-espma-sky-light" aria-hidden="true" />
    </div>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="mt-auto bg-navy-900 text-slate-300">
      <div className="institutional-stripe h-1" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12">
        {/* Coluna 1 — Identidade institucional */}
        <div className="flex flex-col items-start gap-5 lg:col-span-5">
          <Image
            src={ASSETS.footerLogos}
            alt="Marcas institucionais da ESP/MA, Secretaria de Estado da Saúde e Governo do Maranhão"
            width={7094}
            height={1009}
            className="h-11 w-auto max-w-full object-contain sm:h-12"
          />

          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Plataforma oficial para gestão automatizada de espaços, agendamento de salas e
            acompanhamento de eventos da Escola de Saúde Pública do Estado do Maranhão.
          </p>
        </div>

        {/* Coluna 2 — Acesso rápido */}
        <nav aria-labelledby="rodape-acesso-rapido" className="lg:col-span-3">
          <FooterHeading id="rodape-acesso-rapido">Acesso rápido</FooterHeading>

          <ul className="mt-5 space-y-3">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
                >
                  <span
                    className="mt-2.5 h-px w-2.5 shrink-0 bg-espma-sky-light/70 transition-all duration-200 group-hover:w-4 group-hover:bg-espma-sky-light"
                    aria-hidden="true"
                  />
                  <span className="group-hover:underline group-hover:decoration-white/30 group-hover:underline-offset-4">
                    {link.label}
                  </span>
                  <ExternalLink
                    className="mt-1 h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-60"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Coluna 3 — Atendimento e localização */}
        <div className="lg:col-span-4">
          <FooterHeading id="rodape-atendimento">Atendimento</FooterHeading>

          <ul className="mt-5 space-y-4" aria-labelledby="rodape-atendimento">
            <li className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-espma-sky-light ring-1 ring-white/10">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Horário de atendimento
                </p>
                <p className="mt-0.5 text-sm text-slate-200">{INSTITUTIONAL_CONTACT.hours}</p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-espma-sky-light ring-1 ring-white/10">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  E-mail institucional
                </p>
                <a
                  href={`mailto:${INSTITUTIONAL_CONTACT.email}`}
                  className="mt-0.5 inline-block text-sm text-slate-200 transition-colors hover:text-espma-sky-light hover:underline hover:underline-offset-4"
                >
                  {INSTITUTIONAL_CONTACT.email}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-espma-sky-light ring-1 ring-white/10">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Endereço
                </p>
                <a
                  href={INSTITUTIONAL_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block text-sm leading-relaxed text-slate-200 transition-colors hover:text-espma-sky-light"
                >
                  {INSTITUTIONAL_CONTACT.addressLine1}
                  <br />
                  {INSTITUTIONAL_CONTACT.addressLine2}
                  <span className="sr-only"> (abre o mapa em nova aba)</span>
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Barra inferior de copyright */}
      <div className="border-t border-white/10 bg-navy-950">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 px-4 py-5 text-xs text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} Escola de Saúde Pública do Estado do Maranhão (ESP/MA) — Todos os
            direitos reservados.
          </p>
          <p className="font-medium text-slate-300">
            Coordenação de Tecnologias Educacionais (CTE)
          </p>
        </div>
      </div>
    </footer>
  );
}
