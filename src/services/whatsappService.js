// Servicio opcional para envío de mensajes de WhatsApp usando Twilio.
// Se activa sólo si están definidas las variables de entorno TWILIO_*.
const logger = require('../utils/logger');

let client = null;
const SID = process.env.TWILIO_ACCOUNT_SID;
const TOKEN = process.env.TWILIO_AUTH_TOKEN;
const FROM = process.env.TWILIO_FROM_NUMBER; // formato: 'whatsapp:+14155238886'

if (SID && TOKEN) {
  try {
    // Requiere `npm i twilio` cuando se quiera activar realmente.
    const twilio = require('twilio');
    client = twilio(SID, TOKEN);
    logger.info('Twilio WhatsApp service inicializado.');
  } catch (err) {
    logger.warn('Paquete twilio no instalado. Ejecuta `npm i twilio` para habilitar WhatsApp.');
  }
}

/**
 * Envía un mensaje de WhatsApp.
 * @param {string} to - Número destino en formato 'whatsapp:+521234567890'
 * @param {string} body - Cuerpo del mensaje
 */
exports.sendMessage = async (to, body) => {
  if (!client) {
    logger.warn('whatsappService.sendMessage llamado sin credenciales Twilio.');
    return { ok: false, error: 'Twilio no configurado' };
  }
  try {
    const msg = await client.messages.create({
      from: FROM,
      to: to.startsWith('whatsapp:') ? to : `whatsapp:${to}`,
      body
    });
    return { ok: true, sid: msg.sid };
  } catch (err) {
    logger.error('Error enviando WhatsApp: ' + err.message);
    return { ok: false, error: err.message };
  }
};

/**
 * Notifica al cliente sobre su reserva.
 */
exports.notifyReservation = async (telefono, reserva) => {
  const body =
    `¡Hola! Tu reserva ha sido registrada.\n` +
    `Entrada: ${reserva.fecha_entrada}\n` +
    `Salida: ${reserva.fecha_salida}\n` +
    `Total: $${reserva.total}\n` +
    `Estado: ${reserva.estado}`;
  return exports.sendMessage(telefono, body);
};
