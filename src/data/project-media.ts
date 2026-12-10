type ProjectPhoto = { kind: "image"; src: string; caption: string };
type ProjectClip = { kind: "video"; src: string; poster: string; caption: string };
export type ProjectMedia = ProjectPhoto | ProjectClip;

export const projectMedia: Record<string, { image: string; alt: string; media: ProjectMedia[] }> = {
  "verduleria-don-joaquin": {
    "image": "/images/verduleria-don-joaquin.webp",
    "alt": "Vista cenital de los paneles en la cubierta",
    "media": [
      {
        "kind": "video",
        "src": "/videos/projects/verduleria-don-joaquin-1.mp4",
        "poster": "/images/projects/verduleria-don-joaquin-video-1.webp",
        "caption": "Recorrido aéreo de la verdulería"
      },
      {
        "kind": "video",
        "src": "/videos/projects/verduleria-don-joaquin-2.mp4",
        "poster": "/images/projects/verduleria-don-joaquin-video-2.webp",
        "caption": "Distribución de los paneles desde el aire"
      },
      {
        "kind": "image",
        "src": "/images/projects/verduleria-don-joaquin-1.webp",
        "caption": "Vista cenital de los paneles en la cubierta"
      },
      {
        "kind": "image",
        "src": "/images/projects/verduleria-don-joaquin-2.webp",
        "caption": "Cuarto técnico con inversores y baterías"
      },
      {
        "kind": "image",
        "src": "/images/projects/verduleria-don-joaquin-3.webp",
        "caption": "Banco de baterías de la instalación"
      },
      {
        "kind": "image",
        "src": "/images/projects/verduleria-don-joaquin-4.webp",
        "caption": "Detalle de una batería Soluna"
      }
    ]
  },
  "casa-atenas": {
    "image": "/images/casa-atenas.webp",
    "alt": "Cuarto técnico de Casa Atenas",
    "media": [
      {
        "kind": "video",
        "src": "/videos/projects/casa-atenas-1.mp4",
        "poster": "/images/projects/casa-atenas-video-1.webp",
        "caption": "Vista de Casa Atenas al atardecer"
      },
      {
        "kind": "video",
        "src": "/videos/projects/casa-atenas-2.mp4",
        "poster": "/images/projects/casa-atenas-video-2.webp",
        "caption": "Recorrido sobre la cubierta de la casa"
      },
      {
        "kind": "video",
        "src": "/videos/projects/casa-atenas-3.mp4",
        "poster": "/images/projects/casa-atenas-video-3.webp",
        "caption": "Toma aérea de la vivienda y su entorno"
      },
      {
        "kind": "image",
        "src": "/images/projects/casa-atenas-1.webp",
        "caption": "Cuarto técnico de Casa Atenas"
      },
      {
        "kind": "image",
        "src": "/images/projects/casa-atenas-2.webp",
        "caption": "Vista aérea de los techos solares"
      },
      {
        "kind": "image",
        "src": "/images/projects/casa-atenas-3.webp",
        "caption": "Ubicación de la vivienda y sus paneles"
      }
    ]
  },
  "mts-multiservicios": {
    "image": "/images/mts-multiservicios.webp",
    "alt": "Vista superior del arreglo fotovoltaico",
    "media": [
      {
        "kind": "image",
        "src": "/images/projects/mts-multiservicios-1.webp",
        "caption": "Vista superior del arreglo fotovoltaico"
      },
      {
        "kind": "image",
        "src": "/images/projects/mts-multiservicios-2.webp",
        "caption": "Banco Pytes de alto voltaje"
      },
      {
        "kind": "image",
        "src": "/images/projects/mts-multiservicios-3.webp",
        "caption": "Centro de Capacitación MTS"
      }
    ]
  },
  "jimora-games": {
    "image": "/images/projects/jimora-games-1.webp",
    "alt": "Paneles instalados en el techo de Jimora Games",
    "media": [
      {
        "kind": "video",
        "src": "/videos/projects/jimora-games-1.mp4",
        "poster": "/images/projects/jimora-games-video-1.webp",
        "caption": "Equipo técnico en la cubierta de Jimora Games"
      },
      {
        "kind": "image",
        "src": "/images/projects/jimora-games-1.webp",
        "caption": "Paneles instalados en el techo de Jimora Games"
      },
      {
        "kind": "image",
        "src": "/images/projects/jimora-games-2.webp",
        "caption": "Detalle de los módulos solares"
      },
      {
        "kind": "image",
        "src": "/images/projects/jimora-games-3.webp",
        "caption": "Inversores y baterías de la instalación"
      },
      {
        "kind": "image",
        "src": "/images/projects/jimora-games-4.webp",
        "caption": "Configuración del sistema por el equipo técnico"
      }
    ]
  },
  "productos-chago": {
    "image": "/images/projects/productos-chago-1.webp",
    "alt": "Equipos fotovoltaicos instalados en Productos Chago",
    "media": [
      {
        "kind": "image",
        "src": "/images/projects/productos-chago-1.webp",
        "caption": "Equipos fotovoltaicos instalados en Productos Chago"
      },
      {
        "kind": "image",
        "src": "/images/projects/productos-chago-2.webp",
        "caption": "Equipo técnico durante la instalación"
      }
    ]
  },
  "flores-volcan": {
    "image": "/images/projects/flores-volcan-1.webp",
    "alt": "Módulos fotovoltaicos sobre la cubierta",
    "media": [
      {
        "kind": "video",
        "src": "/videos/projects/flores-volcan-1.mp4",
        "poster": "/images/projects/flores-volcan-video-1.webp",
        "caption": "Vista del entorno y los invernaderos de Flores Volcán"
      },
      {
        "kind": "video",
        "src": "/videos/projects/flores-volcan-2.mp4",
        "poster": "/images/projects/flores-volcan-video-2.webp",
        "caption": "Instalación de los equipos de Flores Volcán"
      },
      {
        "kind": "image",
        "src": "/images/projects/flores-volcan-1.webp",
        "caption": "Módulos fotovoltaicos sobre la cubierta"
      },
      {
        "kind": "image",
        "src": "/images/projects/flores-volcan-2.webp",
        "caption": "Inversor y protecciones eléctricas"
      },
      {
        "kind": "image",
        "src": "/images/projects/flores-volcan-3.webp",
        "caption": "Interior de un invernadero de Flores Volcán"
      }
    ]
  },
  "clinica-san-erasmo": {
    "image": "/images/projects/clinica-san-erasmo-1.webp",
    "alt": "Vista aérea de la Clínica San Erasmo en Upala",
    "media": [
      {
        "kind": "image",
        "src": "/images/projects/clinica-san-erasmo-1.webp",
        "caption": "Vista aérea de la Clínica San Erasmo en Upala"
      },
      {
        "kind": "image",
        "src": "/images/projects/clinica-san-erasmo-2.webp",
        "caption": "Equipos solares y de respaldo instalados"
      },
      {
        "kind": "image",
        "src": "/images/projects/clinica-san-erasmo-3.webp",
        "caption": "Equipo técnico instalando el sistema de respaldo"
      },
      {
        "kind": "image",
        "src": "/images/projects/clinica-san-erasmo-4.webp",
        "caption": "Entrada de la clínica"
      }
    ]
  },
  "casa-puerto-viejo": {
    "image": "/images/projects/casa-puerto-viejo-1.webp",
    "alt": "Paneles y piscina de Casa Puerto Viejo",
    "media": [
      {
        "kind": "image",
        "src": "/images/projects/casa-puerto-viejo-1.webp",
        "caption": "Paneles y piscina de Casa Puerto Viejo"
      },
      {
        "kind": "image",
        "src": "/images/projects/casa-puerto-viejo-2.webp",
        "caption": "Baterías e inversor de la vivienda"
      },
      {
        "kind": "image",
        "src": "/images/projects/casa-puerto-viejo-3.webp",
        "caption": "Bomba híbrida para la piscina"
      }
    ]
  },
  "pinera-estekey": {
    "image": "/images/projects/pinera-estekey-1.webp",
    "alt": "Vista aérea de los paneles en Piñera Estekey",
    "media": [
      {
        "kind": "video",
        "src": "/videos/projects/pinera-estekey-1.mp4",
        "poster": "/images/projects/pinera-estekey-video-1.webp",
        "caption": "Recorrido aéreo sobre la instalación solar"
      },
      {
        "kind": "video",
        "src": "/videos/projects/pinera-estekey-2.mp4",
        "poster": "/images/projects/pinera-estekey-video-2.webp",
        "caption": "Vista cenital de los módulos fotovoltaicos"
      },
      {
        "kind": "image",
        "src": "/images/projects/pinera-estekey-1.webp",
        "caption": "Vista aérea de los paneles en Piñera Estekey"
      },
      {
        "kind": "image",
        "src": "/images/projects/pinera-estekey-2.webp",
        "caption": "Inversor, baterías y protecciones de la instalación"
      },
      {
        "kind": "image",
        "src": "/images/projects/pinera-estekey-3.webp",
        "caption": "Detalle de paneles en la cubierta"
      }
    ]
  },
  "escuela-alto-cohen": {
    "image": "/images/projects/escuela-alto-cohen-1.webp",
    "alt": "Vista aérea del conjunto escolar en Talamanca",
    "media": [
      {
        "kind": "video",
        "src": "/videos/projects/escuela-alto-cohen-1.mp4",
        "poster": "/images/projects/escuela-alto-cohen-video-1.webp",
        "caption": "Vista aérea del proyecto de electrificación escolar"
      },
      {
        "kind": "image",
        "src": "/images/projects/escuela-alto-cohen-1.webp",
        "caption": "Vista aérea del conjunto escolar en Talamanca"
      },
      {
        "kind": "image",
        "src": "/images/projects/escuela-alto-cohen-2.webp",
        "caption": "Cuarto técnico de la escuela"
      },
      {
        "kind": "image",
        "src": "/images/projects/escuela-alto-cohen-3.webp",
        "caption": "Montaje de baterías por el equipo técnico"
      },
      {
        "kind": "image",
        "src": "/images/projects/escuela-alto-cohen-4.webp",
        "caption": "Escuela Alto Cohen iluminada de noche"
      }
    ]
  },
  "fruver": {
    "image": "/images/projects/fruver-1.webp",
    "alt": "Inversor y almacenamiento de Fruver",
    "media": [
      {
        "kind": "image",
        "src": "/images/projects/fruver-1.webp",
        "caption": "Inversor y almacenamiento de Fruver"
      },
      {
        "kind": "image",
        "src": "/images/projects/fruver-2.webp",
        "caption": "Equipo técnico durante la instalación"
      },
      {
        "kind": "image",
        "src": "/images/projects/fruver-3.webp",
        "caption": "Detalle del trabajo eléctrico"
      }
    ]
  },
  "casa-monteverde": {
    "image": "/images/projects/casa-monteverde-1.webp",
    "alt": "Inversor y baterías Soluna de Casa Monteverde",
    "media": [
      {
        "kind": "image",
        "src": "/images/projects/casa-monteverde-1.webp",
        "caption": "Inversor y baterías Soluna de Casa Monteverde"
      },
      {
        "kind": "image",
        "src": "/images/projects/casa-monteverde-2.webp",
        "caption": "Vista lateral del sistema aislado"
      }
    ]
  },
  "casa-santa-ana": {
    "image": "/images/projects/casa-santa-ana-1.webp",
    "alt": "Vista aérea de los paneles en Casa Santa Ana",
    "media": [
      {
        "kind": "image",
        "src": "/images/projects/casa-santa-ana-1.webp",
        "caption": "Vista aérea de los paneles en Casa Santa Ana"
      },
      {
        "kind": "image",
        "src": "/images/projects/casa-santa-ana-2.webp",
        "caption": "Distribución de módulos sobre la cubierta"
      },
      {
        "kind": "image",
        "src": "/images/projects/casa-santa-ana-3.webp",
        "caption": "Equipo técnico en la cubierta de Casa Santa Ana"
      }
    ]
  }
};
