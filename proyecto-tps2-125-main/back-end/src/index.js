// src/index.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Importar rutas
import administradorRoutes from "./routes/administradorRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import categoriasRoutes from "./routes/categoriasRoutes.js";
import clientesRoutes from "./routes/clientesRoutes.js";
import contactoRoutes from "./routes/contactoRoutes.js";
import homeRoutes from "./routes/homeRoutes.js";
import pagoRoutes from "./routes/pagoRoutes.js"; // Asegúrate que esta ruta es correcta
import productosRoutes from "./routes/productosRoutes.js";
import servicesRoutes from "./routes/servicesRoutes.js";
import sobreNosotrosRoutes from "./routes/sobreNosotrosRoutes.js";

dotenv.config();

const app = express();

// Para poder usar __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); // __dirname ahora apunta a 'back-end/src'

// --- CORS ---
app.use(cors());
// Si quieres restringir solo a tu front:
// app.use(cors({ origin: 'http://localhost:5173' }));

app.use(express.json()); // Permite a la app parsear JSON en el body de las peticiones

// Servir la carpeta pública (incluye recibos generados)
// CORRECCIÓN: Si 'receipts' está en 'back-end/public', entonces desde 'src' necesitas ir a '../public/receipts'
// La URL para acceder será http://localhost:4000/receipts/recibo_123.pdf
app.use("/receipts", express.static(path.join(__dirname, '../public/receipts')));

// Montar las rutas de cada módulo
app.use("/api/administrador", administradorRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/clientes", clientesRoutes);
app.use("/api/contacto", contactoRoutes);
app.use("/api/home", homeRoutes);
app.use("/api/pagos", pagoRoutes); // <<-- pagoRoutes ahora maneja /success, /failure, /pending, /checkout, /webhook, /download-receipt
app.use("/api/productos", productosRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/sobrenosotros", sobreNosotrosRoutes);

// Las rutas /api/pagos/success, /api/pagos/failure, /api/pagos/pending
// AHORA ESTÁN DEFINIDAS EN pagoRoutes.js, por lo que las eliminamos de aquí
// para evitar duplicidad y mantener la organización.

// Levantar servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});