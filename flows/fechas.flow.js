const { addKeyword } = require("@bot-whatsapp/bot");

/**
 * Flujo: Selección de fechas y horarios
 */

// Flujo para regresar a seleccionar día
const flowRegresarDia = addKeyword(["8", "regresar dia"]).addAnswer(
  "Regresando a la selección de día...",
  null,
  async (ctx, { gotoFlow }) => {
    return gotoFlow(flowSeleccionDia);
  }
);

// Flujo para solicitar unidad adicional
const flowSolicitarUnidadAdicional = addKeyword([
  "7",
  "unidad adicional",
]).addAnswer([
  "📞 Para solicitar una unidad adicional, por favor comuníquese al número:",
  "*8111111111*",
  "",
  "Nuestro equipo coordinará el transporte adicional necesario para su viaje.",
]);

// Flujo cuando no hay disponibilidad suficiente
const flowSinDisponibilidad = addKeyword(["sin disponibilidad"]).addAnswer(
  async (ctx, { flowDynamic, state }) => {
    const numPersonas = state.get("numPersonas") || "X";
    const nombreCircuito = state.get("nombreCircuito") || "circuito X";
    const diaSeleccionado = state.get("diaSeleccionado") || "día X";

    await flowDynamic([
      `El viaje seleccionado no cuenta actualmente con los espacios requeridos para su viaje de *${numPersonas} personas* al *${nombreCircuito}* el *${diaSeleccionado}*.`,
      "",
      "Por favor seleccione la alternativa que prefiera:",
      "",
      "1. Regresar a seleccionar otro horario",
      "2. Solicitar una unidad adicional para este horario",
    ]);
  },
  { capture: true },
  async (ctx, { gotoFlow }) => {
    const opcion = ctx.body.trim();

    if (opcion === "1") {
      return gotoFlow(flowSeleccionHorario);
    } else if (opcion === "2") {
      return gotoFlow(flowSolicitarUnidadAdicional);
    }
  }
);

// Flujo para seleccionar horario
const flowSeleccionHorario = addKeyword(["horario"]).addAnswer(
  async (ctx, { flowDynamic, state, provider }) => {
    const numPersonas = state.get("numPersonas") || "X";
    const nombreCircuito = state.get("nombreCircuito") || "circuito X";
    const diaSeleccionado = state.get("diaSeleccionado") || "día X";

    // TODO: Aquí deberías obtener los horarios reales de la base de datos
    const horarios = [
      { hora: "6:00", disponibles: 2 },
      { hora: "7:00", disponibles: 6 },
      { hora: "8:00", disponibles: 0 },
      { hora: "9:00", disponibles: 3 },
      { hora: "16:00", disponibles: 5 },
      { hora: "17:00", disponibles: 4 },
    ];

    const horariosTexto = horarios
      .map((h, idx) => `${idx + 1}. ${h.hora} (${h.disponibles} disponibles)`)
      .join("\n");

    await flowDynamic([
      `Estos son los horarios disponibles para su viaje de *${numPersonas} personas* al *${nombreCircuito}* el *${diaSeleccionado}*:`,
      "",
      horariosTexto,
      "",
      "7. Solicitar unidad adicional",
      "8. Regresar a seleccionar día",
    ]);
  },
  { capture: true },
  async (ctx, { gotoFlow, state, provider }) => {
    const opcion = ctx.body.trim();

    if (opcion === "7") {
      return gotoFlow(flowSolicitarUnidadAdicional);
    } else if (opcion === "8") {
      return gotoFlow(flowRegresarDia);
    }

    // Validar disponibilidad del horario seleccionado
    const numPersonas = parseInt(state.get("numPersonas")) || 1;
    const horarios = [
      { hora: "6:00", disponibles: 2 },
      { hora: "7:00", disponibles: 6 },
      { hora: "8:00", disponibles: 0 },
      { hora: "9:00", disponibles: 3 },
      { hora: "16:00", disponibles: 5 },
      { hora: "17:00", disponibles: 4 },
    ];

    const horarioIdx = parseInt(opcion) - 1;
    if (horarioIdx >= 0 && horarioIdx < horarios.length) {
      const horarioSeleccionado = horarios[horarioIdx];
      await state.update({
        horarioSeleccionado: horarioSeleccionado.hora,
        disponiblesHorario: horarioSeleccionado.disponibles,
      });

      if (horarioSeleccionado.disponibles < numPersonas) {
        return gotoFlow(flowSinDisponibilidad);
      }
      // Si hay disponibilidad, continuar con confirmación
    }
  }
);

// Flujo para regresar a seleccionar semana
const flowRegresarSemana = addKeyword(["5", "regresar semana"]).addAnswer(
  "Regresando a la selección de semana...",
  null,
  async (ctx, { gotoFlow }) => {
    return gotoFlow(flowSeleccionSemana);
  }
);

// Flujo para seleccionar día
const flowSeleccionDia = addKeyword(["dia", "día"]).addAnswer(
  async (ctx, { flowDynamic, state }) => {
    const nombreCircuito = state.get("nombreCircuito") || "circuito X";

    // TODO: Aquí deberías obtener los días reales de la base de datos
    const dias = ["30 oct 25", "31 oct 25", "1 nov 25", "2 nov 25"];

    const diasTexto = dias.map((dia, idx) => `${idx + 1}. ${dia}`).join("\n");

    await flowDynamic([
      `Estos son los días disponibles para el *${nombreCircuito}*, por favor seleccione la opción numérica correspondiente:`,
      "",
      diasTexto,
      "",
      "5. Regresar a seleccionar semana",
    ]);
  },
  { capture: true },
  async (ctx, { gotoFlow, state }) => {
    const opcion = ctx.body.trim();

    if (opcion === "5") {
      return gotoFlow(flowRegresarSemana);
    }

    const dias = ["30 oct 25", "31 oct 25", "1 nov 25", "2 nov 25"];
    const diaIdx = parseInt(opcion) - 1;

    if (diaIdx >= 0 && diaIdx < dias.length) {
      await state.update({ diaSeleccionado: dias[diaIdx] });
      return gotoFlow(flowSeleccionHorario);
    }
  }
);

// Flujo para seleccionar semana
const flowSeleccionSemana = addKeyword(["semana"]).addAnswer(
  async (ctx, { flowDynamic, state }) => {
    const nombreCircuito = state.get("nombreCircuito") || "circuito X";

    await flowDynamic([
      `¿Cuándo está planeando su viaje al *${nombreCircuito}*?`,
      "Por favor seleccione la opción numérica correspondiente:",
      "",
      "1. Esta semana",
      "2. Siguiente Semana",
      "3. Después",
    ]);
  },
  { capture: true },
  async (ctx, { gotoFlow, state }) => {
    const opcion = ctx.body.trim();
    const semanas = ["Esta semana", "Siguiente Semana", "Después"];
    const semanaIdx = parseInt(opcion) - 1;

    if (semanaIdx >= 0 && semanaIdx < semanas.length) {
      await state.update({ semanaSeleccionada: semanas[semanaIdx] });
      return gotoFlow(flowSeleccionDia);
    }
  }
);

module.exports = {
  flowSeleccionSemana,
  flowSeleccionDia,
  flowSeleccionHorario,
  flowSinDisponibilidad,
  flowSolicitarUnidadAdicional,
  flowRegresarDia,
  flowRegresarSemana,
};
