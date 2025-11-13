const { addKeyword } = require("@bot-whatsapp/bot");
const { CONFIGURACION } = require("../config/circuitos");

/**
 * Flujo: Consultar detalles de reserva
 */

const flowConsultarReserva = addKeyword(["2", "consultar reserva"]).addAnswer(
  [
    "📋 *Consulta de Reserva*",
    "",
    "Por favor, proporcione su número de reserva (6 dígitos):",
  ],
  { capture: true },
  async (ctx, { flowDynamic, state }) => {
    const numeroReserva = ctx.body.trim();

    // Validar formato del número de reserva
    if (!/^\d{6}$/.test(numeroReserva)) {
      await flowDynamic([
        "❌ El número de reserva debe contener 6 dígitos.",
        "",
        "Por favor, intente nuevamente o comuníquese al:",
        `*${CONFIGURACION.TELEFONO_CONTACTO}*`,
      ]);
      return;
    }

    // TODO: Aquí deberías consultar la base de datos
    // const reserva = await reservaService.consultarReserva(numeroReserva);

    // Simulación de datos de reserva
    const reservaEncontrada = true; // Cambiar por validación real

    if (reservaEncontrada) {
      // Datos de ejemplo - reemplazar con datos reales de BD
      await flowDynamic([
        "✅ *Reserva encontrada*",
        "",
        `🎫 *Número:* ${numeroReserva}`,
        `👥 *Personas:* 3`,
        `📍 *Destino:* Circuito 1 (Apodaca)`,
        `📅 *Fecha:* 1 nov 25`,
        `🕐 *Horario:* 9:00`,
        `✔️ *Estado:* Confirmada`,
        "",
        `📞 Para modificaciones, comuníquese al *${CONFIGURACION.TELEFONO_CONTACTO}*`,
      ]);
    } else {
      await flowDynamic([
        "❌ *Reserva no encontrada*",
        "",
        `No se encontró ninguna reserva con el número: *${numeroReserva}*`,
        "",
        "Por favor verifique el número o comuníquese al:",
        `*${CONFIGURACION.TELEFONO_CONTACTO}*`,
      ]);
    }
  }
);

module.exports = {
  flowConsultarReserva,
};
