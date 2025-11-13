const { addKeyword } = require("@bot-whatsapp/bot");
const { CONFIGURACION } = require("../config/circuitos");

/**
 * Flujo: Confirmación de reserva
 */

// Flujo para realizar otra reserva
const flowOtraReserva = addKeyword(["2", "otra reserva"]).addAnswer(
  "Perfecto, iniciemos una nueva reserva...",
  null,
  async (ctx, { gotoFlow, state }) => {
    // Limpiar el estado para nueva reserva
    await state.clear();
    // Redirigir al flujo principal de agendar
  }
);

// Flujo de finalización exitosa
const flowFinalizacion = addKeyword(["1", "gracias", "listo"]).addAnswer([
  "¡Gracias por utilizar nuestro servicio! 🚗",
  "",
  "Que tenga un excelente día.",
]);

// Flujo de confirmación final de reserva
const flowConfirmacionReserva = addKeyword(["confirmar"])
  .addAnswer(
    "Procesando su reserva...",
    null,
    async (ctx, { flowDynamic, state, provider }) => {
      // Obtener datos del estado
      const numPersonas = state.get("numPersonas") || "N/A";
      const nombreCircuito = state.get("nombreCircuito") || "N/A";
      const diaSeleccionado = state.get("diaSeleccionado") || "N/A";
      const horarioSeleccionado = state.get("horarioSeleccionado") || "N/A";

      // TODO: Aquí deberías guardar en la base de datos real
      // Generar número de reserva
      const numeroReserva = Math.floor(100000 + Math.random() * 900000);

      // Guardar información de reserva
      const datosReserva = {
        numeroReserva: numeroReserva.toString(),
        telefono: ctx.from,
        numPersonas: numPersonas,
        circuito: nombreCircuito,
        dia: diaSeleccionado,
        horario: horarioSeleccionado,
        fechaCreacion: new Date().toISOString(),
      };

      // TODO: Guardar en base de datos
      // await reservaService.crearReserva(datosReserva);

      await state.update({ numeroReserva: numeroReserva.toString() });

      await flowDynamic([
        "✅ *¡Reserva confirmada exitosamente!*",
        "",
        `🎫 *Número de reserva:* ${numeroReserva}`,
        `👥 *Personas:* ${numPersonas}`,
        `📍 *Destino:* ${nombreCircuito}`,
        `📅 *Fecha:* ${diaSeleccionado}`,
        `🕐 *Horario:* ${horarioSeleccionado}`,
        "",
        `📞 Para cualquier duda, comuníquese al teléfono *${CONFIGURACION.TELEFONO_CONTACTO}*`,
        "",
        "¿Hay algo más en lo que le podamos apoyar?",
        "",
        "1. Listo, muchas gracias",
        "2. Requiero una reserva adicional",
      ]);
    }
  )
  .addAnswer(
    "Seleccione una opción:",
    { capture: true },
    async (ctx, { gotoFlow }) => {
      const opcion = ctx.body.trim();

      if (opcion === "1") {
        return gotoFlow(flowFinalizacion);
      } else if (opcion === "2") {
        return gotoFlow(flowOtraReserva);
      }
    }
  );

module.exports = {
  flowConfirmacionReserva,
  flowFinalizacion,
  flowOtraReserva,
};
