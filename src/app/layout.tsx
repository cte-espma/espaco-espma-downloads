import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ASSETS, SITE_URL } from "@/lib/constants";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0e2042",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Espaço ESP/MA — Plataforma Web e Aplicativo Android",
  description:
    "Acesse a versão Web oficial ou baixe o aplicativo Android da Escola de Saúde Pública do Estado do Maranhão (ESP/MA) para reserva de salas, agenda de eventos e acompanhamento de solicitações.",
  icons: {
    icon: ASSETS.icon,
    apple: ASSETS.icon,
  },
  openGraph: {
    title: "Espaço ESP/MA — Plataforma Web e Aplicativo Android",
    description:
      "Portal institucional da Escola de Saúde Pública do Maranhão para reserva de espaços, consulta de eventos e gestão de solicitações.",
    type: "website",
    url: `${SITE_URL}/`,
    images: [
      {
        url: `${SITE_URL}/assets/preview.jpg`,
        width: 522,
        height: 1279,
        alt: "Interface do aplicativo Espaço ESP/MA",
      },
    ],
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={plusJakarta.variable} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen font-sans antialiased selection:bg-espma-sky/20 selection:text-navy-900"
      >
        <div
          className="institutional-stripe fixed inset-x-0 top-0 z-50 h-[3px]"
          aria-hidden="true"
        />
        {children}
      </body>
    </html>
  );
}
