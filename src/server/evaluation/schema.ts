const provinces = ["San José", "Alajuela", "Cartago", "Heredia", "Guanacaste", "Puntarenas", "Limón"] as const;
const properties = ["residential", "commercial", "industrial", "agricultural", "other"] as const;
const bills = ["under30", "mid", "high", "higher", "top", "unknown"] as const;
const objectives = ["cost", "independence", "backup", "storage", "guidance"] as const;
const methods = ["whatsapp", "email"] as const;

const propertyLabels = {
  residential: "Residencial",
  commercial: "Comercial",
  industrial: "Industrial",
  agricultural: "Agrícola",
  other: "Otro",
} as const;

const billLabels = {
  under30: "Menos de ₡30 000",
  mid: "₡30 000 – ₡80 000",
  high: "₡80 000 – ₡200 000",
  higher: "₡200 000 – ₡500 000",
  top: "Más de ₡500 000",
  unknown: "No lo sabe",
} as const;

const objectiveLabels = {
  cost: "Reducir el costo eléctrico",
  independence: "Independencia energética",
  backup: "Respaldo durante cortes de energía",
  storage: "Almacenamiento de energía",
  guidance: "Orientación técnica general",
} as const;

export type EvaluationSubmission = {
  locale: "es" | "en";
  idempotencyKey: string;
  name: string;
  property: (typeof properties)[number];
  province: (typeof provinces)[number];
  canton: string;
  address: string;
  bill: (typeof bills)[number];
  objective: (typeof objectives)[number];
  notes: string;
  method: (typeof methods)[number];
  contact: string;
  propertyLabel: string;
  billLabel: string;
  objectiveLabel: string;
  methodLabel: string;
  whatsappNumber: string;
};

function oneOf<T extends string>(list: readonly T[], value: unknown): value is T {
  return typeof value === "string" && (list as readonly string[]).includes(value);
}

function text(value: unknown, limit: number) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .replace(/[^\S\n]+/g, " ")
    .slice(0, limit);
}

function hasLetter(value: string) {
  return /\p{L}/u.test(value);
}

function emailOk(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 120;
}

function phoneDigits(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length === 8) digits = `506${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? digits : "";
}

export function parseEvaluation(value: unknown): EvaluationSubmission | "honeypot" | null {
  if (!value || typeof value !== "object") return null;
  const body = value as Record<string, unknown>;
  if (typeof body.website === "string" && body.website.trim()) return "honeypot";
  if (body.consent !== true) return null;
  if (body.locale !== "es" && body.locale !== "en") return null;
  if (typeof body.idempotencyKey !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.idempotencyKey)) return null;
  if (!oneOf(properties, body.property)) return null;
  if (!oneOf(provinces, body.province)) return null;
  if (!oneOf(bills, body.bill)) return null;
  if (!oneOf(objectives, body.objective)) return null;
  if (!oneOf(methods, body.method)) return null;

  const name = text(body.name, 80);
  const canton = text(body.canton, 80);
  const address = text(body.address, 180);
  const notes = text(body.notes, 500);
  const contact = text(body.contact, 120);
  if (name.length < 2 || !hasLetter(name)) return null;
  if (canton.length < 2 || !hasLetter(canton)) return null;
  if (address.length < 5 || !hasLetter(address)) return null;
  if (body.method === "email" && !emailOk(contact)) return null;
  if (body.method === "whatsapp" && contact.replace(/\D/g, "").length < 8) return null;

  const property = body.property;
  const bill = body.bill;
  const objective = body.objective;
  const method = body.method;
  return {
    locale: body.locale,
    idempotencyKey: body.idempotencyKey.toLowerCase(),
    name,
    property,
    province: body.province,
    canton,
    address,
    bill,
    objective,
    notes,
    method,
    contact,
    propertyLabel: propertyLabels[property],
    billLabel: billLabels[bill],
    objectiveLabel: objectiveLabels[objective],
    methodLabel: method === "whatsapp" ? "WhatsApp" : "Correo electrónico",
    whatsappNumber: method === "whatsapp" ? phoneDigits(contact) : "",
  };
}
