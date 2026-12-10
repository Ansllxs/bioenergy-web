import { projectMedia, type ProjectMedia } from "./project-media";

export const contact = {
  phone: "+506 6460-5411",
  whatsapp: "https://wa.me/50664605411",
  email: "steven@bioenergysol.com",
  location: "Ciudad Quesada, San Carlos, Costa Rica",
  instagram: "https://www.instagram.com/bioenergy.sol/",
};

export type Project = {
  slug: string;
  name: string;
  location: string;
  sector: string;
  power?: string;
  panels?: string;
  storage?: string;
  description: string;
  details: string;
  equipment: readonly [label: string, value: string][];
  image: string;
  alt: string;
  media: readonly ProjectMedia[];
};

type ProjectEntry = Omit<Project, "image" | "alt" | "media">;

const entries: ProjectEntry[] = [
  {
    slug: "verduleria-don-joaquin",
    name: "Verdulería Don Joaquín",
    location: "Nicoya, Guanacaste",
    sector: "commercial",
    power: "92,04 kWp",
    panels: "156 paneles",
    storage: "96 kWh",
    description: "Sistema fotovoltaico aislado de la red con almacenamiento para dar continuidad a la operación del comercio.",
    details: "El sistema combina generación solar y baterías con transferencia automática a la red eléctrica. La configuración busca reducir la dependencia de la red y respaldar la operación cuando hace falta.",
    equipment: [["Módulos", "156 paneles de 590 W"], ["Inversores", "4 Luxpower de 15 kW · 60 kW en total"], ["Baterías", "6 Soluna de 16 kWh"], ["Transferencia", "Automática a la red eléctrica"]],
  },
  {
    slug: "casa-atenas",
    name: "Casa Atenas",
    location: "Atenas, Alajuela",
    sector: "residential",
    power: "10,80 kWp",
    panels: "24 paneles",
    storage: "32 kWh",
    description: "Generación fotovoltaica y baterías integradas a la arquitectura de una vivienda en Atenas.",
    details: "Los módulos Full Black se seleccionaron para acompañar la estética de la casa. El sistema combina la generación solar con dos baterías para disponer de energía almacenada cuando la vivienda la necesita.",
    equipment: [["Módulos", "24 Full Black de 450 W"], ["Inversor", "9 kW"], ["Baterías", "2 V16 de 16 kWh"]],
  },
  {
    slug: "mts-multiservicios",
    name: "MTS Multiservicios",
    location: "San Ramón, Alajuela",
    sector: "commercial",
    power: "42,48 kWp",
    panels: "72 paneles",
    storage: "80 kWh",
    description: "Sistema solar trifásico con almacenamiento de alto voltaje para apoyar la operación de la empresa.",
    details: "La instalación integra un banco de baterías Pytes y trabaja a 208 V. Se configuró para optimizar el consumo eléctrico con cero inyección de excedentes a la red.",
    equipment: [["Módulos", "72 paneles de 590 W"], ["Inversor", "Sol-Ark de 30 kW"], ["Baterías", "Banco Pytes de alto voltaje"], ["Configuración", "Trifásica a 208 V · cero inyección"]],
  },
  {
    slug: "jimora-games",
    name: "Jimora Games",
    location: "Liberia, Guanacaste",
    sector: "commercial",
    power: "42,48 kWp",
    panels: "72 paneles",
    storage: "100 kWh",
    description: "Generación solar y almacenamiento de alta capacidad para respaldar la actividad comercial.",
    details: "El proyecto integra 20 baterías de litio y dos inversores. El almacenamiento se dimensionó para mejorar la estabilidad eléctrica y apoyar la continuidad de la operación.",
    equipment: [["Módulos", "72 paneles de 590 W"], ["Inversores", "2 de 15 kW · 30 kW en total"], ["Baterías", "20 baterías de litio de 5 kWh"]],
  },
  {
    slug: "productos-chago",
    name: "Productos Chago",
    location: "Pital, San Carlos",
    sector: "industrial",
    power: "≈ 24 kWp",
    description: "Instalación fotovoltaica para reducir el costo eléctrico asociado a los procesos productivos.",
    details: "El sistema utiliza módulos solares de 450 W y cuatro inversores KACO. El portafolio reporta aproximadamente 24 kWp de potencia fotovoltaica instalada.",
    equipment: [["Módulos", "Paneles de 450 W"], ["Inversores", "4 KACO de 5 kW · 20 kW en total"]],
  },
  {
    slug: "flores-volcan",
    name: "Flores Volcán",
    location: "Llano Grande, Cartago",
    sector: "productive",
    panels: "24 paneles",
    storage: "16 kWh",
    description: "Solución fotovoltaica con batería para apoyar la operación del cliente y mejorar la eficiencia energética.",
    details: "La instalación reúne 24 módulos solares, un inversor de 18 kW y una batería V16. El almacenamiento permite aprovechar la energía en otros momentos de la jornada.",
    equipment: [["Inversor", "18 kW"], ["Batería", "1 V16 de 16 kWh"]],
  },
  {
    slug: "clinica-san-erasmo",
    name: "Clínica San Erasmo",
    location: "Upala, Alajuela",
    sector: "health",
    power: "21,60 kWp",
    panels: "48 paneles",
    storage: "96 kWh",
    description: "Sistema solar con respaldo para la continuidad eléctrica del quirófano.",
    details: "La solución combina generación fotovoltaica y seis baterías para reducir la exposición del área quirúrgica a interrupciones en el suministro eléctrico.",
    equipment: [["Módulos", "48 paneles de 450 W"], ["Inversores", "2 de 9 kW · 18 kW en total"], ["Baterías", "6 V16 de 16 kWh"]],
  },
  {
    slug: "casa-puerto-viejo",
    name: "Casa Puerto Viejo",
    location: "Puerto Viejo, Limón",
    sector: "residential",
    power: "17,70 kWp",
    panels: "30 paneles",
    storage: "40,96 kWh",
    description: "Sistema residencial aislado de la red con almacenamiento y bombeo solar para la piscina.",
    details: "El sistema de la casa se diseñó para operar con autonomía de la red. La piscina cuenta con una bomba solar híbrida y cuatro paneles dedicados al bombeo.",
    equipment: [["Módulos principales", "30 paneles de 590 W"], ["Inversor", "15 kW"], ["Baterías", "8 Pytes 48100R · capacidad nominal de 40,96 kWh"], ["Bombeo", "Bomba híbrida Samking de 1 HP y 4 paneles dedicados"]],
  },
  {
    slug: "pinera-estekey",
    name: "Piñera Estekey",
    location: "Pital, San Carlos",
    sector: "agroindustrial",
    power: "21,60 kWp",
    panels: "48 paneles",
    storage: "32 kWh",
    description: "Generación solar y almacenamiento para una operación agroindustrial en San Carlos.",
    details: "La instalación combina paneles Full Black con dos baterías. El proyecto se diseñó para apoyar la actividad de la empresa, mejorar la estabilidad eléctrica y reducir la dependencia de la red.",
    equipment: [["Módulos", "48 Full Black de 450 W"], ["Inversor", "Sol-Ark de 18 kW"], ["Baterías", "2 V16 de 16 kWh"]],
  },
  {
    slug: "escuela-alto-cohen",
    name: "Escuela Alto Cohen",
    location: "Talamanca, Limón",
    sector: "institutional",
    power: "17,28 kWp",
    panels: "36 paneles",
    storage: "96 kWh",
    description: "Electrificación solar para apoyar actividades educativas en una comunidad indígena de difícil acceso.",
    details: "El proyecto aporta infraestructura eléctrica a la escuela mediante paneles solares, baterías de litio y un sistema de distribución de 120/240 V.",
    equipment: [["Módulos", "36 paneles de 480 W"], ["Inversores", "4 Phocos Any-Grid de 6,5 kW · 26 kW en total"], ["Baterías", "6 baterías de litio de 16 kWh"], ["Sistema eléctrico", "120/240 V"]],
  },
  {
    slug: "fruver",
    name: "Fruver S.A.",
    location: "Pital, San Carlos",
    sector: "commercial",
    power: "10,62 kWp",
    panels: "18 paneles",
    storage: "32 kWh",
    description: "Sistema fotovoltaico con almacenamiento y transferencia automática para la operación comercial.",
    details: "La intervención incluyó un tablero eléctrico y un sistema de puesta a tierra. Los paneles, las baterías y la transferencia automática se integraron para optimizar el consumo y apoyar la continuidad de la operación.",
    equipment: [["Módulos", "18 paneles de 590 W"], ["Inversor", "Luxpower de 15 kW"], ["Baterías", "2 baterías de litio de 16 kWh"], ["Instalación eléctrica", "Tablero, puesta a tierra y transferencia automática"]],
  },
  {
    slug: "casa-monteverde",
    name: "Casa Monteverde",
    location: "Monteverde, Puntarenas",
    sector: "residential",
    panels: "24 paneles",
    storage: "32 kWh",
    description: "Sistema residencial aislado de la red para una vivienda en condiciones de montaña.",
    details: "La instalación busca darle autonomía a la propiedad mediante generación solar y almacenamiento. El sistema incorpora protecciones eléctricas tanto en corriente alterna como en corriente continua.",
    equipment: [["Inversor", "Luxpower de 16 kW"], ["Baterías", "2 Soluna de 16 kWh"], ["Protecciones", "Eléctricas AC y DC"]],
  },
  {
    slug: "casa-santa-ana",
    name: "Casa Santa Ana",
    location: "Santa Ana, San José",
    sector: "residential",
    power: "32,40 kWp",
    panels: "72 paneles",
    storage: "80 kWh",
    description: "Generación y almacenamiento de alta capacidad integrados a una vivienda en Santa Ana.",
    details: "El proyecto combina dos inversores y un banco de 16 baterías de litio. Se diseñó para cubrir necesidades de consumo de la vivienda y aumentar su autonomía, cuidando la integración arquitectónica.",
    equipment: [["Módulos", "72 paneles de 450 W"], ["Inversores", "2 de 15 kW · 30 kW en total"], ["Baterías", "16 baterías de litio de 5 kWh"]],
  },
];

export const projects: Project[] = entries.map((entry) => ({
  ...entry,
  ...projectMedia[entry.slug],
}));
