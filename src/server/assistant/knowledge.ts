import { contact, projects } from "@/data/bioenergy";
import { whatsappHref } from "@/lib/whatsapp";
import { englishProjects } from "@/i18n/project-copy";
import en from "@/messages/en";
import es from "@/messages/es";

function redact(value: string) {
  return value.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email not published]");
}

function lines(title: string, pairs: readonly (readonly [string, string])[]) {
  return [`${title}:`, ...pairs.map(([label, value]) => `- ${label}: ${value}`)].join("\n");
}

export function assistantKnowledge() {
  const projectBlocks = projects.map((project) => {
    const copy = englishProjects[project.slug];
    const specs = [
      project.power ? `Power: ${project.power}` : "",
      project.panels ? `Panels: ${project.panels}` : "",
      project.storage ? `Storage: ${project.storage}` : "",
    ].filter(Boolean);
    return [
      `Project: ${project.name}`,
      `Slug: ${project.slug}`,
      `Location: ${project.location}`,
      `Sector id: ${project.sector}`,
      specs.length ? specs.join(" · ") : "",
      `Spanish description: ${project.description}`,
      `Spanish details: ${project.details}`,
      `Spanish equipment: ${project.equipment.map(([label, value]) => `${label}: ${value}`).join("; ")}`,
      copy ? `English description: ${copy.description}` : "",
      copy ? `English details: ${copy.details}` : "",
      copy ? `English equipment: ${copy.equipment.map(([label, value]) => `${label}: ${value}`).join("; ")}` : "",
    ].filter(Boolean).join("\n");
  });

  const knowledge = redact([
    "Bioenergy is a Costa Rican solar company. Use only the facts in this knowledge base.",
    "Founded in 2017. More than eight years of photovoltaic experience. More than 200 completed projects. Coverage in all seven provinces of Costa Rica.",
    es.about.story1,
    es.about.story2,
    en.about.story1,
    en.about.story2,
    es.about.specialty1,
    es.about.specialty2,
    en.about.specialty1,
    en.about.specialty2,
    "Published solution names: grid-tied (conectados a la red), hybrid (híbridos), solar water pumping (bombeo solar), and lithium battery storage (almacenamiento).",
    es.home.solutionCopy.join(" "),
    en.home.solutionCopy.join(" "),
    "Off-grid systems appear in the published project catalog as systems isolated from the grid. Zero export is a published configuration of the MTS Multiservicios project, described as cero inyección. Do not present either as a universal specification for every Bioenergy project.",
    "Backup generation, electrical installations, solar pumping, and lithium storage are described in the company specialty text above. Do not invent fuel types, capacities, or prices.",
    "Technologies Bioenergy selects for an installation, published on the About page. These are not confirmed partnerships, certifications, or exclusive suppliers: photovoltaic inverters Sol-Ark, Megarevo, LuxpowerTek, Fortress Power, and Phocos; energy storage Pytes, Soluna, and Eastman; solar pumping SAMKING; power generation GH Power. Selection depends on technical characteristics, compatibility, capacity, operating conditions, and the requirements of each installation.",
    es.about.brandsBody,
    en.about.brandsBody,
    "Methodology: " + es.about.steps.map(([name, detail]) => `${name}: ${detail}`).join(" "),
    "English methodology: " + en.about.steps.map(([name, detail]) => `${name}: ${detail}`).join(" "),
    "Monitoring is mentioned only as part of commissioning: the team configures monitoring. Maintenance is published as technical support and follow-up. Do not invent preventive or corrective contract terms, response times, or warranties.",
    "Sectors present in the catalog: residential, commercial, industrial, productive, health, institutional, and agroindustrial. The assistant evaluation form also offers agricultural as a visitor category.",
    "Project evaluations confirmed on the website are emailed to Bioenergy through Resend and are not sent to Gemini. Do not ask a visitor to repeat evaluation answers in the chat.",
    lines("Approved contact channels", [
      ["Phone", contact.phone],
      ["WhatsApp", `${contact.phone}. Spanish site: ${whatsappHref("es")} English site: ${whatsappHref("en")}`],
      ["Instagram", contact.instagram],
      ["Location", contact.location],
    ]),
    "Completed projects:",
    projectBlocks.join("\n\n"),
  ].join("\n\n"));

  return `${knowledge}\n\nApproved corporate email: ${contact.email}. This is the only email address that may be stated. Do not guess or repeat any other address. Project evaluation answers, including province, canton, exact address, name, and personal contact details, are not part of this knowledge base and must not be requested or repeated from a visitor's evaluation.`;
}
