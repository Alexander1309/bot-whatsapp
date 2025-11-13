const { addKeyword } = require("@bot-whatsapp/bot");

/**
 * Flujo: Selección de número de personas
 */

const flowMasDeCuatroPersonas = addKeyword(["5"]).addAnswer([
  "📞 Para grupos de más de 4 personas, por favor comuníquese directamente al:",
  "*8111111111*",
  "",
  "Nuestro equipo le ayudará a coordinar el transporte necesario para su grupo.",
]);

const flowNumeroPersonas = addKeyword(["1", "2", "3", "4", "5"]).addAnswer(
  "Por favor, podría confirmar cuántas personas estarán viajando con nosotros?",
  null,
  null,
  [flowMasDeCuatroPersonas]
);

module.exports = {
  flowNumeroPersonas,
  flowMasDeCuatroPersonas,
};
