// src/routes/pagoRoutes.js
import express from 'express';
import {
  crearPreference,
  webhook,
  descargarRecibo,
  successPayment, // <<-- IMPORTA LAS NUEVAS FUNCIONES
  failurePayment,
  pendingPayment
} from '../controllers/pagoController.js';

const router = express.Router();

// Crear preferencia de pago
router.post('/checkout', crearPreference);

// Webhook de Mercado Pago
// express.json() es redundante aquí si ya está en app.js
router.post('/webhook', webhook);

// Descargar recibo
router.get('/download-receipt/:paymentId', descargarRecibo);

// <<-- AÑADE LAS RUTAS DE CALLBACK DE MERCADO PAGO AQUÍ -->>
router.get('/success', successPayment);
router.get('/failure', failurePayment);
router.get('/pending', pendingPayment);

export default router;