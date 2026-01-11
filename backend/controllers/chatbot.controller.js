import { findIntent } from '../services/intent.service.js';

export const processMessage = (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({
      error: 'Necesitas enviar un mensaje'
    });
  }
  const intent = findIntent(message);
  if (!intent) {
    return res.json({
      reply: 'No comprendí tu consulta. Puedes preguntar sobre horario, servicios, contacto o ubicación.'
    });
  }
  res.json({
    reply: intent.response
  });
};
//MOVER LOGICA AL SERVICE USAR export const
