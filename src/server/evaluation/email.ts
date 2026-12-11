import type { EvaluationSubmission } from "./schema";

const SUBJECT = "Nueva solicitud de evaluación solar — Bioenergy";

export type EvaluationMail = {
  from: string;
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function publicOrigin() {
  const configured = process.env.SITE_URL?.trim() || "https://www.bioenergysol.com";
  try {
    return new URL(configured).origin;
  } catch {
    return "https://www.bioenergysol.com";
  }
}

function submittedAt(now: Date) {
  return new Intl.DateTimeFormat("es-CR", {
    timeZone: "America/Costa_Rica",
    dateStyle: "long",
    timeStyle: "short",
  }).format(now);
}

function row(label: string, value: string) {
  return `<tr>
    <td style="padding:14px 0;border-top:1px solid #d6d2c6;color:#414a2b;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;vertical-align:top;width:42%;">${escapeHtml(label)}</td>
    <td style="padding:14px 0 14px 16px;border-top:1px solid #d6d2c6;color:#191d16;font-size:16px;line-height:1.45;vertical-align:top;">${escapeHtml(value).replaceAll("\n", "<br>")}</td>
  </tr>`;
}

function section(title: string, rows: string) {
  return `<h2 style="margin:32px 0 8px;color:#24291c;font-size:18px;font-weight:650;letter-spacing:-.03em;">${escapeHtml(title)}</h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${rows}</table>`;
}

export function renderEvaluationMail(input: EvaluationSubmission, recipient: string, fromEmail: string, now = new Date()): EvaluationMail {
  const when = submittedAt(now);
  const language = input.locale === "en" ? "Inglés" : "Español";
  const notes = input.notes || "Sin información adicional";
  const whatsappHref = input.whatsappNumber ? `https://wa.me/${input.whatsappNumber}` : "";
  const contactValue = input.method === "email" ? input.contact : input.contact;
  const action = whatsappHref
    ? `<a href="${whatsappHref}" style="display:inline-block;margin-top:18px;padding:12px 18px;border-radius:999px;background:#deea9e;color:#191d16;font-size:14px;font-weight:700;text-decoration:none;">Escribir por WhatsApp</a>`
    : input.method === "email"
      ? `<a href="mailto:${escapeHtml(input.contact)}" style="display:inline-block;margin-top:18px;padding:12px 18px;border-radius:999px;background:#deea9e;color:#191d16;font-size:14px;font-weight:700;text-decoration:none;">Responder por correo</a>`
      : "";

  const html = `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:0;background:#f4f0e9;color:#191d16;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f0e9;padding:28px 12px;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#f7f4ee;border:1px solid #d6d2c6;">
          <tr><td style="padding:28px 32px;background:#24291c;color:#f4f0e9;">
            <img src="${escapeHtml(publicOrigin())}/logos/bioenergy.png" width="168" alt="Bioenergy" style="display:block;border:0;height:auto;max-width:168px;">
            <p style="margin:22px 0 0;color:#deea9e;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;">Evaluación web</p>
            <h1 style="margin:10px 0 0;color:#f4f0e9;font-size:28px;line-height:1.15;font-weight:650;letter-spacing:-.04em;">Nueva solicitud de evaluación solar</h1>
          </td></tr>
          <tr><td style="padding:8px 32px 36px;">
            ${section("Información del cliente", row("Nombre", input.name))}
            ${section("Medio de contacto preferido", `${row("Medio", input.methodLabel)}${row(input.method === "email" ? "Correo" : "WhatsApp", contactValue)}`)}
            ${action ? `<div>${action}</div>` : ""}
            ${section("Ubicación del proyecto", `${row("Provincia", input.province)}${row("Cantón", input.canton)}${row("Dirección exacta", input.address)}`)}
            ${section("Consumo y objetivo", `${row("Tipo de propiedad", input.propertyLabel)}${row("Recibo mensual aproximado", input.billLabel)}${row("Objetivo principal", input.objectiveLabel)}`)}
            ${section("Información adicional", row("Detalle", notes))}
            ${section("Datos del envío", `${row("Fecha y hora", `${when} (hora de Costa Rica)`)}${row("Idioma del sitio", language)}${row("Consentimiento", "La persona aceptó que Bioenergy la contacte con estos datos.")}`)}
            <p style="margin:28px 0 0;color:#454b40;font-size:13px;line-height:1.5;">Esta solicitud llega desde el sitio web de Bioenergy. No es una cotización, un cálculo de ahorro ni un diseño de instalación.</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;

  const text = [
    "Nueva solicitud de evaluación solar — Bioenergy",
    "",
    "Información del cliente",
    `Nombre: ${input.name}`,
    "",
    "Medio de contacto preferido",
    `Medio: ${input.methodLabel}`,
    `${input.method === "email" ? "Correo" : "WhatsApp"}: ${contactValue}`,
    whatsappHref ? `Enlace de WhatsApp: ${whatsappHref}` : "",
    input.method === "email" ? `Responder a: ${input.contact}` : "",
    "",
    "Ubicación del proyecto",
    `Provincia: ${input.province}`,
    `Cantón: ${input.canton}`,
    `Dirección exacta: ${input.address}`,
    "",
    "Consumo y objetivo",
    `Tipo de propiedad: ${input.propertyLabel}`,
    `Recibo mensual aproximado: ${input.billLabel}`,
    `Objetivo principal: ${input.objectiveLabel}`,
    "",
    "Información adicional",
    notes,
    "",
    "Datos del envío",
    `Fecha y hora: ${when} (hora de Costa Rica)`,
    `Idioma del sitio: ${language}`,
    "Consentimiento: La persona aceptó que Bioenergy la contacte con estos datos.",
    "",
    "Esta solicitud llega desde el sitio web de Bioenergy. No es una cotización, un cálculo de ahorro ni un diseño de instalación.",
  ].filter((line) => line !== "").join("\n");

  return {
    from: `Bioenergy | Evaluaciones web <${fromEmail}>`,
    to: recipient,
    subject: SUBJECT,
    html,
    text,
    replyTo: input.method === "email" ? input.contact : undefined,
  };
}

export { SUBJECT };
