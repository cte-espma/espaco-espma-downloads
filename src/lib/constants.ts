export const BASE_PATH = "/espaco-espma-downloads";

export const SITE_URL = `https://cte-espma.github.io${BASE_PATH}`;

export const WEB_APP_URL = "https://espacoespma.saude.ma.gov.br/";

export const ESP_PORTAL_URL = "https://esp.saude.ma.gov.br/";

export const CAMPUS_VIRTUAL_URL = "https://escola.saude.ma.gov.br/";

export const SES_PORTAL_URL = "https://saude.ma.gov.br/";

export const INSTITUTIONAL_CONTACT = {
  hours: "Segunda a sexta, das 8h às 17h",
  email: "espma@saude.ma.gov.br",
  addressLine1: "Rua da Estrela, 387 - Centro Histórico",
  addressLine2: "São Luís - MA, CEP: 65010-200",
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Rua da Estrela, 387, Centro Histórico, São Luís - MA, 65010-200",
  )}`,
} as const;

export const APK_DOWNLOAD_URL =
  "https://github.com/cte-espma/espaco-espma-downloads/releases/download/v1.0.0/application-6379975c-32f9-498d-8f32-877ffd97e861.apk";

export const APK_INFO = {
  version: "v1.0.0",
  size: "~103 MB",
  requirement: "Android 8.0+",
  distribution: "APK oficial ESP/MA",
} as const;

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export const ASSETS = {
  icon: withBasePath("/assets/ESP-Eventos_icone.png"),
  logo: withBasePath("/assets/logo.png"),
  preview: withBasePath("/assets/preview.jpg"),
  devices: withBasePath("/assets/pc_celular.png.png"),
  footerLogos: withBasePath("/assets/rodape_branco.png"),
} as const;
