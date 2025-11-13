const { addKeyword } = require("@bot-whatsapp/bot");
const { CONFIGURACION } = require("../config/circuitos");

/**
 * Flujo: Consultar ubicación actual del vehículo
 */

const flowConsultarUbicacion = addKeyword([
  "3",
  "ubicacion",
  "ubicación",
]).addAnswer(
  [
    "📍 *Consulta de Ubicación*",
    "",
    "Por favor, proporcione su número de reserva para consultar la ubicación de su vehículo:",
  ],
  { capture: true },
  async (ctx, { flowDynamic }) => {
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

    // TODO: Aquí deberías consultar el sistema de rastreo GPS
    // const ubicacion = await reservaService.consultarUbicacionVehiculo(numeroReserva);

    // Simulación de estados de vehículo
    const estados = [
      {
        texto: "🚗 Su vehículo está *en camino* a su ubicación",
        tiempo: "Tiempo estimado de llegada: *10 minutos*",
      },
      {
        texto: "🏢 Su vehículo está *en el punto de partida*",
        tiempo: "Salida programada en: *15 minutos*",
      },
      {
        texto: "📍 Su vehículo ha *llegado* a su ubicación",
        tiempo: "El conductor está esperándole",
      },
      {
        texto: "⏰ Su servicio está *programado*",
        tiempo: "Fecha: 1 nov 25 a las 9:00",
      },
    ];

    // Seleccionar un estado aleatorio para demostración
    const estadoAleatorio = estados[Math.floor(Math.random() * estados.length)];

    await flowDynamic([
      `✅ *Reserva:* ${numeroReserva}`,
      "",
      estadoAleatorio.texto,
      estadoAleatorio.tiempo,
      "",
      "🚕 *Información del vehículo:*",
      "Placas: ABC-123 (ejemplo)",
      "Conductor: Juan Pérez (ejemplo)",
      "",
      `📞 Para contactar al conductor, comuníquese al *${CONFIGURACION.TELEFONO_CONTACTO}*`,
    ]);
  }
);

module.exports = {
  flowConsultarUbicacion,
};
