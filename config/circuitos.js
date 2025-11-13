/**
 * Configuración de circuitos y destinos disponibles
 */

const CIRCUITOS = {
  CIRCUITO_1: {
    id: 1,
    nombre: "Circuito 1 (Apodaca)",
    destinos: [
      "Callaway",
      "Haldex",
      "Zebra Pen",
      "Lenovo",
      "Uline",
      "Amcor",
      "Mekra Lang",
      "Panduit",
      "Bergstrom",
      "Thermo Fisher",
      "Centro de Excelencia",
      "Black and Decker",
      "Triumpf",
      "Amazon 1",
      "Vertiv",
      "Schneider Planta 1 y 6",
      "Aislopuertas",
      "Alfa Gama",
    ],
    descripcion:
      "Prologis Park, Technology Park, Agua Fria, Miguel Aleman, Flex Park",
  },
  CIRCUITO_2: {
    id: 2,
    nombre: "Circuito 2 (Mty / Apodaca)",
    destinos: ["Destino 2A", "Destino 2B", "Destino 2C"],
    descripcion: "Descripción del Circuito 2 (actualizar con datos reales)",
  },
  CIRCUITO_3: {
    id: 3,
    nombre: "Circuito 3 (Guadalupe)",
    destinos: ["Destino 3A", "Destino 3B", "Destino 3C"],
    descripcion: "Descripción del Circuito 3 (actualizar con datos reales)",
  },
};

const CONFIGURACION = {
  TELEFONO_CONTACTO: "8111111111",
  NOMBRE_EMPRESA: "YYY",
  MAX_PERSONAS_ESTANDAR: 4,
};

module.exports = {
  CIRCUITOS,
  CONFIGURACION,
};
