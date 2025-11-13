const {
  createBot,
  createProvider,
  createFlow,
  addKeyword,
} = require("@bot-whatsapp/bot");

const QRPortalWeb = require("@bot-whatsapp/portal");
const WebWhatsappProvider = require("@bot-whatsapp/provider/web-whatsapp");
const MockDB = require("@bot-whatsapp/database/mock");
const { CONFIGURACION } = require("./config/circuitos");

// Importar flujos organizados por módulos
const { flowAgendarTraslado } = require("./flows/agendar.flow");
const { flowConsultarReserva } = require("./flows/consulta.flow");
const { flowConsultarUbicacion } = require("./flows/ubicacion.flow");
const {
  flowSeleccionCircuito,
  flowConfirmarCircuito1,
  flowConfirmarCircuito2,
  flowConfirmarCircuito3,
} = require("./flows/circuitos.flow");
const {
  flowSeleccionSemana,
  flowSeleccionDia,
  flowSeleccionHorario,
} = require("./flows/fechas.flow");
const { flowConfirmacionReserva } = require("./flows/confirmacion.flow");

/**
 * Flujo principal - Menú de bienvenida
 */
const flowBienvenida = addKeyword([
  "hola",
  "inicio",
  "menu",
  "menú",
  "hi",
  "hello",
  "buenos dias",
  "buenas tardes",
  "buenas noches",
]).addAnswer(
  [
    `¡Buenos días! 👋 Un gusto atenderle.`,
    "",
    `Somos el servicio de reserva de viajes del *${CONFIGURACION.NOMBRE_EMPRESA}*.`,
    "",
    "Por favor, elija la opción del servicio que requiera:",
    "",
    "1️⃣ Agendar un traslado",
    "2️⃣ Consultar detalles de mi reserva",
    "3️⃣ Consultar ubicación actual de mi vehículo",
  ],
  { capture: true },
  async (ctx, { gotoFlow, flowDynamic }) => {
    const opcion = ctx.body.trim();

    switch (opcion) {
      case "1":
        return gotoFlow(flowAgendarTraslado);
      case "2":
        return gotoFlow(flowConsultarReserva);
      case "3":
        return gotoFlow(flowConsultarUbicacion);
      default:
        await flowDynamic([
          "❌ Opción no válida. Por favor seleccione:",
          "1, 2 o 3",
        ]);
    }
  }
);

const main = async () => {
  try {
    console.log("🚀 Iniciando Bot de Reservas...");

    // Configurar adaptadores
    const adapterDB = new MockDB();
    const adapterFlow = createFlow([
      flowBienvenida,
      flowAgendarTraslado,
      flowConsultarReserva,
      flowConsultarUbicacion,
      flowSeleccionCircuito,
      flowConfirmarCircuito1,
      flowConfirmarCircuito2,
      flowConfirmarCircuito3,
      flowSeleccionSemana,
      flowSeleccionDia,
      flowSeleccionHorario,
      flowConfirmacionReserva,
    ]);

    const adapterProvider = createProvider(WebWhatsappProvider);

    // Crear bot
    createBot({
      flow: adapterFlow,
      provider: adapterProvider,
      database: adapterDB,
    });

    // Iniciar portal web para QR
    QRPortalWeb();

    console.log("✅ Bot iniciado correctamente");
    console.log(`📞 Teléfono de contacto: ${CONFIGURACION.TELEFONO_CONTACTO}`);
    console.log("🌐 Portal disponible en: http://localhost:3000");
  } catch (error) {
    console.error("❌ Error al iniciar el bot:", error);
    process.exit(1);
  }
};

main();
