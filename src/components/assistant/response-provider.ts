import { allowActions, type AssistantActionId } from "@/components/assistant/actions";
import type { Locale } from "@/i18n/routing";

export type LocalIntent = "projects" | "about" | "contact" | "whatsapp" | "evaluate" | "solutions" | "company" | "fallback";

export type AssistantTurn = {
  text: string;
  actions: AssistantActionId[];
  intent?: LocalIntent;
};

export type AssistantResponseProvider = (input: string, context: { locale: Locale }) => Promise<AssistantTurn>;

const replies: Record<Locale, Record<LocalIntent, { text: string; actions: AssistantActionId[] }>> = {
  es: {
    projects: {
      text: "Los proyectos realizados están en el catálogo de casos de éxito. Ahí se pueden ver instalaciones en viviendas, comercios, industria y comunidades de Costa Rica.",
      actions: ["projects"],
    },
    about: {
      text: "Bioenergy es una empresa costarricense creada en 2017. Diseña, instala y da seguimiento a sistemas solares en las siete provincias, con más de ocho años de experiencia y más de 200 proyectos.",
      actions: ["about"],
    },
    contact: {
      text: "Podés escribir a steven@bioenergysol.com, llamar al +506 6460-5411 o usar la página de contacto. La oficina está en Ciudad Quesada, San Carlos, Costa Rica.",
      actions: ["contact", "whatsapp"],
    },
    whatsapp: {
      text: "El WhatsApp de Bioenergy es +506 6460-5411.",
      actions: ["whatsapp"],
    },
    evaluate: {
      text: "Puedo abrir una guía para anotar el tipo de propiedad, la ubicación, el recibo y la forma de contacto. No calcula ahorros ni precios, y no envía los datos.",
      actions: ["evaluate"],
    },
    solutions: {
      text: "Bioenergy trabaja con sistemas conectados a la red, sistemas híbridos, bombeo solar y almacenamiento en baterías de litio. El diseño depende del sitio y del consumo. Esta respuesta no es una recomendación técnica ni un precio.",
      actions: ["projects", "evaluate"],
    },
    company: {
      text: "Bioenergy ha desarrollado más de 200 proyectos en Costa Rica y trabaja en las siete provincias. El equipo diseña, instala y acompaña cada sistema.",
      actions: ["about", "projects"],
    },
    fallback: {
      text: "Puedo orientarte con la información publicada de Bioenergy: proyectos, la empresa, contacto o la guía para describir un proyecto. Esta respuesta está preparada de forma local y no es inteligencia artificial.",
      actions: ["projects", "contact", "evaluate"],
    },
  },
  en: {
    projects: {
      text: "Completed projects are in the success-stories catalog. It includes installations for homes, businesses, industry, and communities in Costa Rica.",
      actions: ["projects"],
    },
    about: {
      text: "Bioenergy is a Costa Rican company created in 2017. It designs, installs, and supports solar systems in all seven provinces, with more than eight years of experience and more than 200 projects.",
      actions: ["about"],
    },
    contact: {
      text: "You can write to steven@bioenergysol.com, call +506 6460-5411, or use the contact page. The office is in Ciudad Quesada, San Carlos, Costa Rica.",
      actions: ["contact", "whatsapp"],
    },
    whatsapp: {
      text: "Bioenergy WhatsApp is +506 6460-5411.",
      actions: ["whatsapp"],
    },
    evaluate: {
      text: "I can open a guide to note the property type, location, electricity bill, and preferred contact method. It does not calculate savings or prices, and it does not send the data.",
      actions: ["evaluate"],
    },
    solutions: {
      text: "Bioenergy works with grid-tied systems, hybrid systems, solar pumping, and lithium battery storage. The design depends on the site and on consumption. This reply is not a technical recommendation or a price.",
      actions: ["projects", "evaluate"],
    },
    company: {
      text: "Bioenergy has developed more than 200 projects in Costa Rica and works in all seven provinces. The team designs, installs, and supports each system.",
      actions: ["about", "projects"],
    },
    fallback: {
      text: "I can help with published Bioenergy information: projects, the company, contact, or the guide to describe a project. This reply is prepared locally and is not artificial intelligence.",
      actions: ["projects", "contact", "evaluate"],
    },
  },
};

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function intentFor(input: string): LocalIntent {
  const text = normalize(input);
  if (/\bwhats?\s?app\b/.test(text)) return "whatsapp";
  if (/(evalu|cotiz|quote|assess)/.test(text)) return "evaluate";
  if (/(proyecto|casos de exito|catalogo|instalacion|portfolio|completed project|success stor)/.test(text)) return "projects";
  if (/(contacto|correo|email|telefono|phone|llamar|ubicacion|direccion|quesada|where are|how can i contact|contact)/.test(text)) return "contact";
  if (/(nosotros|empresa|historia|equipo|about|who are|team|history)/.test(text)) return "about";
  if (/(solucion|solution|servicio|service|hibrid|hybrid|bater|almacen|storage|bombeo|pumping|grid-tied|grid tied)/.test(text)) return "solutions";
  if (/(experiencia|provincia|cobertura|2017|cuantos|how many|years)/.test(text)) return "company";
  return "fallback";
}

export function localTurn(intent: LocalIntent, locale: Locale): AssistantTurn {
  const reply = replies[locale][intent];
  return { text: reply.text, actions: allowActions(reply.actions), intent };
}

// Replace this function with a server request that returns `{ text, actions }`.
// Keep action ids on the allowlist in actions.ts. Do not accept raw URLs.
export const respond: AssistantResponseProvider = async (input, context) => {
  const locale = context.locale === "en" ? "en" : "es";
  await new Promise((resolve) => {
    window.setTimeout(resolve, 280);
  });
  return localTurn(intentFor(input), locale);
};
