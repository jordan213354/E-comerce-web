// src/utils/mercadoPago.js
import { MercadoPagoConfig, Preference } from 'mercadopago';
import dotenv from 'dotenv';

dotenv.config();

const MP_ACCESS_TOKEN = process.env.MP_ACCESS_TOKEN;

if (!MP_ACCESS_TOKEN) {
  throw new Error('MP_ACCESS_TOKEN no está definido en el archivo .env');
}

// Cliente configurado
const client = new MercadoPagoConfig({ accessToken: MP_ACCESS_TOKEN });

// Exportar Preference correctamente
export const preferencesService = new Preference(client);

// También exportamos el cliente por separado si lo necesitas para otras consultas
export { client };
