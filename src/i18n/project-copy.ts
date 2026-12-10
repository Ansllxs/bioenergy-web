export type ProjectCopy = {
  panels?: string;
  description: string;
  details: string;
  equipment: readonly [string, string][];
  alt: string;
  captions: readonly string[];
};

export const englishProjects: Record<string, ProjectCopy> = {
  "verduleria-don-joaquin": {
    panels: "156 panels",
    description: "Off-grid photovoltaic system with storage to keep the business operating.",
    details: "The system combines solar generation and batteries with automatic transfer to the electrical grid. The configuration is intended to reduce dependence on the grid and back up the operation when needed.",
    equipment: [
      ["Modules", "156 panels of 590 W"],
      ["Inverters", "4 Luxpower 15 kW · 60 kW total"],
      ["Batteries", "6 Soluna 16 kWh"],
      ["Transfer", "Automatic transfer to the electrical grid"],
    ],
    alt: "Overhead view of the panels on the roof",
    captions: [
      "Aerial tour of the produce market",
      "Panel layout seen from the air",
      "Overhead view of the panels on the roof",
      "Technical room with inverters and batteries",
      "Battery bank of the installation",
      "Detail of a Soluna battery",
    ],
  },
  "casa-atenas": {
    panels: "24 panels",
    description: "Photovoltaic generation and batteries integrated into the architecture of a home in Atenas.",
    details: "Full Black modules were selected to suit the look of the house. The system combines solar generation with two batteries so stored energy is available when the home needs it.",
    equipment: [
      ["Modules", "24 Full Black 450 W"],
      ["Inverter", "9 kW"],
      ["Batteries", "2 V16 16 kWh"],
    ],
    alt: "Technical room at Casa Atenas",
    captions: [
      "View of Casa Atenas at sunset",
      "Tour over the roof of the house",
      "Aerial view of the home and its surroundings",
      "Technical room at Casa Atenas",
      "Aerial view of the solar roofs",
      "Location of the home and its panels",
    ],
  },
  "mts-multiservicios": {
    panels: "72 panels",
    description: "Three-phase solar system with high-voltage storage to support the company's operation.",
    details: "The installation includes a Pytes battery bank and operates at 208 V. It was configured to optimize electricity use with zero export of surplus energy to the grid.",
    equipment: [
      ["Modules", "72 panels of 590 W"],
      ["Inverter", "Sol-Ark 30 kW"],
      ["Batteries", "Pytes high-voltage bank"],
      ["Configuration", "Three-phase at 208 V · zero export"],
    ],
    alt: "Overhead view of the photovoltaic array",
    captions: [
      "Overhead view of the photovoltaic array",
      "Pytes high-voltage bank",
      "MTS Training Center",
    ],
  },
  "jimora-games": {
    panels: "72 panels",
    description: "Solar generation and high-capacity storage to back up commercial activity.",
    details: "The project includes 20 lithium batteries and two inverters. The storage was sized to improve electrical stability and support operational continuity.",
    equipment: [
      ["Modules", "72 panels of 590 W"],
      ["Inverters", "2 × 15 kW · 30 kW total"],
      ["Batteries", "20 lithium batteries of 5 kWh"],
    ],
    alt: "Panels installed on the roof of Jimora Games",
    captions: [
      "Technical team on the roof of Jimora Games",
      "Panels installed on the roof of Jimora Games",
      "Detail of the solar modules",
      "Inverters and batteries of the installation",
      "System configuration by the technical team",
    ],
  },
  "productos-chago": {
    description: "Photovoltaic installation to reduce the electricity cost associated with production processes.",
    details: "The system uses 450 W solar modules and four KACO inverters. The portfolio reports approximately 24 kWp of installed photovoltaic capacity.",
    equipment: [
      ["Modules", "450 W panels"],
      ["Inverters", "4 KACO 5 kW · 20 kW total"],
    ],
    alt: "Photovoltaic equipment installed at Productos Chago",
    captions: [
      "Photovoltaic equipment installed at Productos Chago",
      "Technical team during the installation",
    ],
  },
  "flores-volcan": {
    panels: "24 panels",
    description: "Photovoltaic solution with a battery to support the client's operation and improve energy efficiency.",
    details: "The installation brings together 24 solar modules, an 18 kW inverter, and one V16 battery. Storage makes it possible to use the energy at other times of the day.",
    equipment: [
      ["Inverter", "18 kW"],
      ["Battery", "1 V16 16 kWh"],
    ],
    alt: "Photovoltaic modules on the roof",
    captions: [
      "View of the surroundings and greenhouses at Flores Volcán",
      "Installation of the Flores Volcán equipment",
      "Photovoltaic modules on the roof",
      "Inverter and electrical protection",
      "Interior of a Flores Volcán greenhouse",
    ],
  },
  "clinica-san-erasmo": {
    panels: "48 panels",
    description: "Solar system with backup for electrical continuity in the operating room.",
    details: "The solution combines photovoltaic generation and six batteries to reduce the surgical area's exposure to interruptions in the electrical supply.",
    equipment: [
      ["Modules", "48 panels of 450 W"],
      ["Inverters", "2 × 9 kW · 18 kW total"],
      ["Batteries", "6 V16 16 kWh"],
    ],
    alt: "Aerial view of Clínica San Erasmo in Upala",
    captions: [
      "Aerial view of Clínica San Erasmo in Upala",
      "Installed solar and backup equipment",
      "Technical team installing the backup system",
      "Entrance to the clinic",
    ],
  },
  "casa-puerto-viejo": {
    panels: "30 panels",
    description: "Off-grid residential system with storage and solar pumping for the pool.",
    details: "The home's system was designed to operate independently of the grid. The pool has a hybrid solar pump and four panels dedicated to pumping.",
    equipment: [
      ["Primary modules", "30 panels of 590 W"],
      ["Inverter", "15 kW"],
      ["Batteries", "8 Pytes 48100R · nominal capacity of 40,96 kWh"],
      ["Pumping", "Samking 1 HP hybrid pump and 4 dedicated panels"],
    ],
    alt: "Panels and pool at Casa Puerto Viejo",
    captions: [
      "Panels and pool at Casa Puerto Viejo",
      "Batteries and inverter of the home",
      "Hybrid pump for the pool",
    ],
  },
  "pinera-estekey": {
    panels: "48 panels",
    description: "Solar generation and storage for an agroindustrial operation in San Carlos.",
    details: "The installation combines Full Black panels with two batteries. The project was designed to support the company's activity, improve electrical stability, and reduce dependence on the grid.",
    equipment: [
      ["Modules", "48 Full Black 450 W"],
      ["Inverter", "Sol-Ark 18 kW"],
      ["Batteries", "2 V16 16 kWh"],
    ],
    alt: "Aerial view of the panels at Piñera Estekey",
    captions: [
      "Aerial tour over the solar installation",
      "Overhead view of the photovoltaic modules",
      "Aerial view of the panels at Piñera Estekey",
      "Inverter, batteries, and protection of the installation",
      "Detail of panels on the roof",
    ],
  },
  "escuela-alto-cohen": {
    panels: "36 panels",
    description: "Solar electrification to support educational activities in an indigenous community with difficult access.",
    details: "The project provides electrical infrastructure for the school with solar panels, lithium batteries, and a 120/240 V distribution system.",
    equipment: [
      ["Modules", "36 panels of 480 W"],
      ["Inverters", "4 Phocos Any-Grid 6,5 kW · 26 kW total"],
      ["Batteries", "6 lithium batteries of 16 kWh"],
      ["Electrical system", "120/240 V"],
    ],
    alt: "Aerial view of the school complex in Talamanca",
    captions: [
      "Aerial view of the school electrification project",
      "Aerial view of the school complex in Talamanca",
      "Technical room of the school",
      "Battery installation by the technical team",
      "Escuela Alto Cohen lit at night",
    ],
  },
  "fruver": {
    panels: "18 panels",
    description: "Photovoltaic system with storage and automatic transfer for commercial operation.",
    details: "The work included an electrical panelboard and a grounding system. The panels, batteries, and automatic transfer were integrated to optimize consumption and support operational continuity.",
    equipment: [
      ["Modules", "18 panels of 590 W"],
      ["Inverter", "Luxpower 15 kW"],
      ["Batteries", "2 lithium batteries of 16 kWh"],
      ["Electrical installation", "Panelboard, grounding, and automatic transfer"],
    ],
    alt: "Inverter and storage at Fruver",
    captions: [
      "Inverter and storage at Fruver",
      "Technical team during the installation",
      "Detail of the electrical work",
    ],
  },
  "casa-monteverde": {
    panels: "24 panels",
    description: "Off-grid residential system for a home in mountain conditions.",
    details: "The installation is intended to give the property autonomy through solar generation and storage. The system includes electrical protection on both alternating current and direct current.",
    equipment: [
      ["Inverter", "Luxpower 16 kW"],
      ["Batteries", "2 Soluna 16 kWh"],
      ["Protection", "AC and DC electrical protection"],
    ],
    alt: "Inverter and Soluna batteries at Casa Monteverde",
    captions: [
      "Inverter and Soluna batteries at Casa Monteverde",
      "Side view of the off-grid system",
    ],
  },
  "casa-santa-ana": {
    panels: "72 panels",
    description: "High-capacity generation and storage integrated into a home in Santa Ana.",
    details: "The project combines two inverters and a bank of 16 lithium batteries. It was designed to cover the home's consumption and increase its autonomy, while respecting the architectural integration.",
    equipment: [
      ["Modules", "72 panels of 450 W"],
      ["Inverters", "2 × 15 kW · 30 kW total"],
      ["Batteries", "16 lithium batteries of 5 kWh"],
    ],
    alt: "Aerial view of the panels at Casa Santa Ana",
    captions: [
      "Aerial view of the panels at Casa Santa Ana",
      "Module layout on the roof",
      "Technical team on the roof of Casa Santa Ana",
    ],
  },
};
