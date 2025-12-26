// src/controllers/pagoController.js
import { preferencesService, client } from '../utils/mercadoPago.js';
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Setup para __dirname con ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ruta al directorio de recibos (estará en back-end/public/receipts si tu proyecto es back-end/)
const receiptsDir = path.join(__dirname, '../public/receipts');

// Asegurarse de que el directorio de recibos exista
// Esto se puede ejecutar una vez al iniciar la app
if (!fs.existsSync(receiptsDir)) {
  fs.mkdirSync(receiptsDir, { recursive: true });
}

// Crear preferencia de pago
export const crearPreference = async (req, res) => {
  try {
    const { nombre, quantity, price } = req.body;

    if (!nombre || !quantity || !price) {
      return res.status(400).json({ error: 'Faltan datos: nombre, quantity o price' });
    }

    const preferenceBody = {
      items: [{
        title: nombre,
        quantity: Number(quantity),
        unit_price: Number(price),
        currency_id: 'COP'
      }],
      back_urls: {
        success: "http://localhost:4000/api/pagos/success", // <<-- Apunta a tu nueva ruta de éxito
        failure: "http://localhost:4000/api/pagos/failure",
        pending: "http://localhost:4000/api/pagos/pending"
      },
      // Si no usas Ngrok o una URL pública, NO USES notification_url aquí
      // notification_url: "https://TU_URL_NGROK.ngrok-free.app/api/pagos/webhook"
    };

    const mpResponse = await preferencesService.create({ body: preferenceBody });

    const initPoint = mpResponse.sandbox_init_point;
    const prefId = mpResponse.id;

    // Ya no retornamos download_url aquí, se generará en la página de éxito
    res.status(201).json({ init_point: initPoint, pref_id: prefId });
  } catch (error) {
    console.error('Error creando preferencia:', error.message);
    res.status(500).json({ error: 'Error al crear la preferencia' });
  }
};

// Webhook que genera el PDF
// RECUERDA: Este endpoint solo es llamado por MP si tienes una URL pública (ej. Ngrok)
// Si no la tienes, DEBES SIMULAR ESTA LLAMADA para que el PDF se genere.
export const webhook = async (req, res) => {
  console.log('Webhook recibido:', req.body);

  const paymentId = req.body.data?.id;
  const topic = req.body.topic;

  if (topic === 'payment' && paymentId) {
    try {
      const payment = await client.get({ uri: `/v1/payments/${paymentId}` });

      if (payment.status === 'approved') {
        console.log(`Pago aprobado (${paymentId}), generando recibo...`);

        const pdfName = `recibo_${payment.id}.pdf`;
        const outputPath = path.join(receiptsDir, pdfName);

        const doc = new PDFDocument();
        doc.pipe(fs.createWriteStream(outputPath));

        // Contenido del PDF
        doc.fontSize(20).text('Recibo de Pago', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12);
        doc.text(`ID del Pago: ${payment.id}`);
        doc.text(`Fecha: ${new Date(payment.date_approved).toLocaleString('es-CO')}`);
        doc.text(`Cliente: ${payment.payer?.first_name || payment.payer?.last_name || 'N/A'}`);
        doc.text(`Email: ${payment.payer?.email || 'N/A'}`);
        doc.moveDown();

        doc.text('Detalles del Pedido:', { underline: true });
        doc.moveDown();

        let itemsToDisplay = [];
        if (Array.isArray(payment.items) && payment.items.length > 0) {
            itemsToDisplay = payment.items;
        } else if (Array.isArray(payment.additional_info?.items) && payment.additional_info.items.length > 0) {
            itemsToDisplay = payment.additional_info.items;
        } else {
            console.warn(`No se encontraron ítems para el pago ${payment.id} en payment.items ni en additional_info.items.`);
        }

        if (itemsToDisplay.length > 0) {
            itemsToDisplay.forEach(item => {
                const title = item.title || 'Producto desconocido';
                const quantity = item.quantity || 1;
                const unitPrice = item.unit_price || 0;
                doc.text(`${title} x${quantity} @ $${unitPrice.toLocaleString('es-CO')} = $${(quantity * unitPrice).toLocaleString('es-CO')} COP`);
            });
        } else {
            doc.text('No se encontraron detalles del pedido.');
        }

        doc.moveDown();
        doc.fontSize(14).text(`Total Pagado: $${(payment.transaction_amount || 0).toLocaleString('es-CO')} COP`, { align: 'right' });

        doc.end();
        console.log(`Recibo PDF generado: ${outputPath}`);
      } else {
        console.log(`Pago ${paymentId} con estado: ${payment.status}. No se generó recibo.`);
      }
    } catch (err) {
      console.error('Error procesando el webhook o al obtener detalles del pago:', err.message);
    }
  } else {
    console.log(`Webhook recibido con tópico no manejado o sin paymentId: ${topic || 'N/A'}, data.id: ${paymentId || 'N/A'}`);
  }

  res.sendStatus(200);
};

// NUEVA FUNCIÓN: Manejo de la página de éxito
export const successPayment = async (req, res) => {
  const paymentId = req.query.payment_id || req.query.collection_id || req.query.id; // MP puede enviar diferentes parámetros

  if (paymentId) {
    res.send(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Pago Exitoso</title>
          <style>
              body { font-family: sans-serif; text-align: center; margin-top: 50px; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ccc; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
              .button {
                  display: inline-block;
                  padding: 10px 20px;
                  margin-top: 20px;
                  background-color: #007bff;
                  color: white;
                  text-decoration: none;
                  border-radius: 5px;
                  font-size: 16px;
              }
              .button:hover {
                  background-color: #0056b3;
              }
          </style>
      </head>
      <body>
          <div class="container">
              <h1>¡Pago Exitoso!</h1>
              <p>Tu pago ha sido procesado correctamente. ¡Gracias por tu compra!</p>
              <p>ID de Pago: <strong>${paymentId}</strong></p>
              <p>Haz clic en el botón de abajo para descargar tu comprobante.</p>
              <a href="/receipts/recibo_${paymentId}.pdf" class="button" target="_blank">
                  Ver Comprobante
              </a>
              <p style="font-size: 0.9em; color: #666;">
                  El comprobante se generará en breve. Si no se descarga de inmediato, espera unos segundos y vuelve a intentarlo.
              </p>
          </div>
      </body>
      </html>
    `);
  } else {
    res.status(400).send('<h1>Error en el Pago</h1><p>No se pudo obtener el ID del pago.</p>');
  }
};

// Rutas de Failure y Pending
export const failurePayment = (req, res) => {
  res.status(400).send('<h1>Pago Fallido</h1><p>Ha ocurrido un problema al procesar tu pago. Por favor, intenta de nuevo o con otro método.</p>');
};

export const pendingPayment = (req, res) => {
  res.status(202).send('<h1>Pago Pendiente</h1><p>Tu pago está en revisión. Recibirás una notificación cuando se procese.</p>');
};

// Descargar el recibo
export const descargarRecibo = (req, res) => {
  const { paymentId } = req.params;
  const filePath = path.join(receiptsDir, `recibo_${paymentId}.pdf`);

  if (fs.existsSync(filePath)) {
    res.setHeader('Content-Disposition', `attachment; filename="recibo_${paymentId}.pdf"`);
    res.setHeader('Content-Type', 'application/pdf');

    res.download(filePath, err => {
      if (err) {
        console.error(`Error descargando el recibo ${paymentId}:`, err);
        if (!res.headersSent) {
          res.status(500).send('No se pudo descargar el recibo.');
        }
      }
    });
  } else {
    console.warn(`Recibo no encontrado en ${filePath} para paymentId: ${paymentId}`);
    res.status(404).send('Recibo no encontrado. Por favor, intenta de nuevo más tarde o contacta soporte.');
  }
};