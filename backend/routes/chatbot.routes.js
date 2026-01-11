import { Router } from 'express';
import apiKeyAuth from '../middleware/apiKeyAuth.js';
import { processMessage } from '../controllers/chatbot.controller.js';

const router = Router();

router.post('/', apiKeyAuth, processMessage);

export default router;

//HTTPs buscarlo para hacer los certificados entre otras cosas
