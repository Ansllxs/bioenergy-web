import { contact } from "@/data/bioenergy";

const messages = {
  es: "Hola, equipo de Bioenergy. 👋 Los contacto desde su página web. Me gustaría recibir más información sobre sus soluciones energéticas.",
  en: "Hello, Bioenergy team! 👋 I'm contacting you through your website. I would like to receive more information about your energy solutions.",
} as const;

export function whatsappHref(locale: string, context?: string) {
  const language = locale === "en" ? "en" : "es";
  const detail = context?.trim();
  const text = detail ? `${messages[language]}\n\n${detail}` : messages[language];
  return `${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
