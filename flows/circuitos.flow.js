const { addKeyword } = require("@bot-whatsapp/bot");
const { CIRCUITOS } = require("../config/circuitos");

/**
 * Flujo: Selección de circuitos y destinos
 */

// Función helper para formatear lista de destinos
const formatearDestinos = (destinos) => {
  return destinos.map((destino, index) => `  - ${destino}`).join("\n");
};

// Flujo para regresar a selección de circuito
const flowRegresarCircuito = addKeyword(["2", "regresar"]).addAnswer(
  [
    "Por favor, introduzca cual es el circuito de su viaje seleccionando la opción numérica del circuito al que se dirige:",
    "",
    "1. Circuito 1 (Apodaca)",
    "2. Circuito 2 (Mty / Apodaca)",
    "3. Circuito 3 (Guadalupe)",
    "4. Hotel",
    "",
    "5. No conozco los circuitos, quiero ver la descripción de los destinos de cada circuito.",
  ],
  { capture: true },
  async (ctx, { gotoFlow, flowDynamic, state }) => {
    const opcion = ctx.body.trim();
    await state.update({ circuitoSeleccionado: null });

    if (opcion === "5") {
      return gotoFlow(flowDescripcionCircuitos);
    }
    // Aquí se manejaría la selección de circuito
  }
);

// Flujo para confirmar destino del circuito
const flowConfirmarCircuito1 = addKeyword(["1"]).addAnswer(
  "✅ Perfecto, ha seleccionado el *Circuito 1 (Apodaca)*",
  null,
  async (ctx, { state }) => {
    await state.update({
      circuitoConfirmado: 1,
      nombreCircuito: CIRCUITOS.CIRCUITO_1.nombre,
    });
  }
);

const flowConfirmarCircuito2 = addKeyword(["2"]).addAnswer(
  "✅ Perfecto, ha seleccionado el *Circuito 2 (Mty / Apodaca)*",
  null,
  async (ctx, { state }) => {
    await state.update({
      circuitoConfirmado: 2,
      nombreCircuito: CIRCUITOS.CIRCUITO_2.nombre,
    });
  }
);

const flowConfirmarCircuito3 = addKeyword(["3"]).addAnswer(
  "✅ Perfecto, ha seleccionado el *Circuito 3 (Guadalupe)*",
  null,
  async (ctx, { state }) => {
    await state.update({
      circuitoConfirmado: 3,
      nombreCircuito: CIRCUITOS.CIRCUITO_3.nombre,
    });
  }
);

// Flujo para mostrar destinos del Circuito 1
const flowDestinosCircuito1 = addKeyword(["1", "circuito 1"]).addAnswer(
  async (ctx, { flowDynamic }) => {
    const destinos = formatearDestinos(CIRCUITOS.CIRCUITO_1.destinos);
    await flowDynamic([
      `Estas son los destinos disponibles en el *${CIRCUITOS.CIRCUITO_1.nombre}*, por favor seleccione la opción numérica correspondiente a su destino:`,
      "",
      destinos,
      "",
      "1. Confirmar viaje a Circuito 1",
      "2. Regresar a menú de selección de circuito.",
    ]);
  },
  { capture: true },
  async (ctx, { gotoFlow, state }) => {
    const opcion = ctx.body.trim();

    if (opcion === "1") {
      return gotoFlow(flowConfirmarCircuito1);
    } else if (opcion === "2") {
      return gotoFlow(flowRegresarCircuito);
    }
  }
);

// Flujo para mostrar destinos del Circuito 2
const flowDestinosCircuito2 = addKeyword(["2", "circuito 2"]).addAnswer(
  async (ctx, { flowDynamic }) => {
    const destinos = formatearDestinos(CIRCUITOS.CIRCUITO_2.destinos);
    await flowDynamic([
      `Estas son los destinos disponibles en el *${CIRCUITOS.CIRCUITO_2.nombre}*, por favor seleccione la opción numérica correspondiente a su destino:`,
      "",
      destinos,
      "",
      "1. Confirmar viaje a Circuito 2",
      "2. Regresar a menú de selección de circuito.",
    ]);
  },
  { capture: true },
  async (ctx, { gotoFlow, state }) => {
    const opcion = ctx.body.trim();

    if (opcion === "1") {
      return gotoFlow(flowConfirmarCircuito2);
    } else if (opcion === "2") {
      return gotoFlow(flowRegresarCircuito);
    }
  }
);

// Flujo para mostrar destinos del Circuito 3
const flowDestinosCircuito3 = addKeyword(["3", "circuito 3"]).addAnswer(
  async (ctx, { flowDynamic }) => {
    const destinos = formatearDestinos(CIRCUITOS.CIRCUITO_3.destinos);
    await flowDynamic([
      `Estas son los destinos disponibles en el *${CIRCUITOS.CIRCUITO_3.nombre}*, por favor seleccione la opción numérica correspondiente a su destino:`,
      "",
      destinos,
      "",
      "1. Confirmar viaje a Circuito 3",
      "2. Regresar a menú de selección de circuito.",
    ]);
  },
  { capture: true },
  async (ctx, { gotoFlow, state }) => {
    const opcion = ctx.body.trim();

    if (opcion === "1") {
      return gotoFlow(flowConfirmarCircuito3);
    } else if (opcion === "2") {
      return gotoFlow(flowRegresarCircuito);
    }
  }
);

// Flujo para mostrar descripción de todos los circuitos
const flowDescripcionCircuitos = addKeyword(["5", "descripcion"]).addAnswer(
  [
    "Esta es la información de los circuitos disponibles:",
    "",
    `*Circuito 1:* ${CIRCUITOS.CIRCUITO_1.descripcion}`,
    `*Circuito 2:* ${CIRCUITOS.CIRCUITO_2.descripcion}`,
    `*Circuito 3:* ${CIRCUITOS.CIRCUITO_3.descripcion}`,
    "",
    "Por favor, introduzca cual es el circuito de su viaje seleccionando la opción numérica del circuito al que se dirige:",
    "",
    "1. Hotel / Circuito 1 (Apodaca)",
    "2. Hotel / Circuito 2 (Mty / Apodaca)",
    "3. Hotel / Circuito 3 (Guadalupe)",
    "4. Hotel / Aeropuerto",
  ],
  { capture: true },
  async (ctx, { gotoFlow, state }) => {
    const opcion = ctx.body.trim();
    await state.update({ circuitoSeleccionado: opcion });

    if (opcion === "1") {
      return gotoFlow(flowDestinosCircuito1);
    } else if (opcion === "2") {
      return gotoFlow(flowDestinosCircuito2);
    } else if (opcion === "3") {
      return gotoFlow(flowDestinosCircuito3);
    } else if (opcion === "4") {
      // TODO: Implementar flujo de aeropuerto
    }
  }
);

// Flujo principal de selección de circuito
const flowSeleccionCircuito = addKeyword(["circuito", "destino"]).addAnswer(
  [
    "Por favor, introduzca cual es el circuito de su viaje seleccionando la opción numérica del circuito al que se dirige para ver las opciones:",
    "",
    "1. Circuito 1 (Apodaca)",
    "2. Circuito 2 (Mty / Apodaca)",
    "3. Circuito 3 (Guadalupe)",
    "4. Hotel",
    "",
    "5. No conozco los circuitos, quiero ver la descripción de los destinos de cada circuito.",
  ],
  { capture: true },
  async (ctx, { gotoFlow, state }) => {
    const opcion = ctx.body.trim();
    await state.update({ circuitoSeleccionado: opcion });

    if (opcion === "1") {
      return gotoFlow(flowDestinosCircuito1);
    } else if (opcion === "2") {
      return gotoFlow(flowDestinosCircuito2);
    } else if (opcion === "3") {
      return gotoFlow(flowDestinosCircuito3);
    } else if (opcion === "5") {
      return gotoFlow(flowDescripcionCircuitos);
    }
  }
);

module.exports = {
  flowSeleccionCircuito,
  flowDescripcionCircuitos,
  flowDestinosCircuito1,
  flowDestinosCircuito2,
  flowDestinosCircuito3,
  flowConfirmarCircuito1,
  flowConfirmarCircuito2,
  flowConfirmarCircuito3,
  flowRegresarCircuito,
};
