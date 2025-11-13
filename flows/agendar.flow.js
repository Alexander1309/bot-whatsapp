const { addKeyword } = require("@bot-whatsapp/bot");
const { CONFIGURACION } = require("../config/circuitos");
const { flowSeleccionCircuito } = require("./circuitos.flow");
const { flowSeleccionSemana } = require("./fechas.flow");

/**
 * Flujo: Agendar un traslado - Flujo completo
 */

// Sub-flujo para manejar la selección de número de personas
const flowNumeroPersonasAgendar = addKeyword(["personas"]).addAnswer(
  [
    "Por favor, podría confirmar cuántas personas estarán viajando con nosotros?",
    "",
    "1. Una persona",
    "2. Dos personas",
    "3. Tres personas",
    "4. Cuatro personas",
    "",
    "5. Requiero más de cuatro personas",
  ],
  { capture: true },
  async (ctx, { flowDynamic, gotoFlow, state }) => {
    const opcion = ctx.body.trim();

    if (opcion === "5") {
      await flowDynamic([
        "📞 Para grupos de más de 4 personas, por favor comuníquese directamente al:",
        `*${CONFIGURACION.TELEFONO_CONTACTO}*`,
        "",
        "Nuestro equipo le ayudará a coordinar el transporte necesario para su grupo.",
      ]);
      return;
    }

    const numPersonasMap = {
      1: 1,
      2: 2,
      3: 3,
      4: 4,
    };

    const numPersonas = numPersonasMap[opcion];

    if (numPersonas) {
      await state.update({ numPersonas });
      await flowDynamic(
        `Perfecto, su viaje será para *${numPersonas} persona${
          numPersonas > 1 ? "s" : ""
        }*.`
      );
      return gotoFlow(flowSeleccionCircuito);
    } else {
      await flowDynamic("Por favor, seleccione una opción válida (1-5).");
    }
  }
);

// Flujo principal para agendar traslado
const flowAgendarTraslado = addKeyword(["1", "agendar"]).addAnswer(
  "📝 *Agendar un traslado*",
  null,
  async (ctx, { gotoFlow }) => {
    return gotoFlow(flowNumeroPersonasAgendar);
  }
);

module.exports = {
  flowAgendarTraslado,
  flowNumeroPersonasAgendar,
};
