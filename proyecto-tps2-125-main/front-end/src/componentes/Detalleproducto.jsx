import { useParams } from 'react-router-dom';
import { useState } from 'react';


const productos = [
  { id: 1, name: 'Cortina Blackout', price: 105000, descripcion:'Las cortinas blackout bloquean completamente la luz, ofreciendo privacidad y aislamiento térmico y acústico. Son ideales para dormitorios, salas de cine en casa y oficinas.',imagen_url: "https://res.cloudinary.com/dcx3jprqf/image/upload/v1748022828/productos/blackouts.jpg" },
  { id: 2, name: 'Cortina con prenses', price: 22000, descripcion:'Las cortinas con prenses aportan un toque clásico y sofisticado a cualquier espacio gracias a sus pliegues elegantes. Son perfectas para decoraciones tradicionales y modernas. ',imagen_url:"https://res.cloudinary.com/dcx3jprqf/image/upload/v1748052136/productos/WhatsApp_Image_2025-04-15_at_12.jpg" },
  { id: 4, name: 'Panel japones',  price: 180000, descripcion:'Los paneles japoneses son perfectos para cubrir grandes ventanales y dividir espacios con un estilo minimalista y moderno. Su sistema de paneles deslizantes permite un control eficiente de la luz y privacidad.', imagen_url:"https://res.cloudinary.com/dcx3jprqf/image/upload/v1748028790/productos/panel-japones.jpg" },
  { id: 5, name: 'Sheer elegance',  price: 190000, descripcion:'Las cortinas Sheer Elegance, combinan franjas opacas y traslúcidas para regular la entrada de luz con un diseño moderno y funcional.',imagen_url:"https://res.cloudinary.com/dcx3jprqf/image/upload/v1748019406/productos/WhatsApp_Image_2025-04-02_at_11.jpg" },
  { id: 6, name: 'Onda serena', price: 25000, descripcion:'Las cortinas Onda Serena ofrecen un estilo moderno y elegante gracias a sus ondas uniformes y fluidas. Aportan una caída perfecta que realza cualquier ambiente con sofisticación.', imagen_url: "https://res.cloudinary.com/dcx3jprqf/image/upload/v1745674644/productos/onda_serena.png",},
  { id: 7, name: 'Persianas', price: 0, descripcion:'Las persianas son una solución práctica y estética para regular la luz en cualquier ambiente. Disponibles en materiales como aluminio, PVC y madera.', imagen_url: "https://res.cloudinary.com/dcx3jprqf/image/upload/v1748023120/productos/persianas.jpg" },
  { id: 8, name: 'Macromaderas',  price: 250000, descripcion:'Las persianas de macromadera ofrecen un estilo natural y cálido a cualquier espacio. Están fabricadas con láminas de madera ancha que combinan elegancia y funcionalidad.', imagen_url:"https://res.cloudinary.com/dcx3jprqf/image/upload/v1748052236/productos/imagen12.jpg"},
  { id: 9, name: 'Toldos',  price: 0, descripcion:'Los toldos son ideales para exteriores, brindando sombra y protección contra el sol, la lluvia y los rayos UV. Son perfectos para terrazas, balcones, jardines o espacios comerciales.', imagen_url:"https://res.cloudinary.com/dcx3jprqf/image/upload/v1748042406/productos/TOLDO_VERTICAL_BALCON.jpg" },
  { id: 10, name: 'Verticales', price: 220000, descripcion:'Las cortinas verticales son una opción clásica y versátil para grandes ventanales y puertas corredizas. Su diseño permite controlar la entrada de luz de manera sencilla.', imagen_url:"https://res.cloudinary.com/dcx3jprqf/image/upload/v1748051871/productos/71kCjo5SpsL.jpg" },
  { id: 11, name: 'Enrollables en screen', price: 180000, descripcion:'Las cortinas enrollables en screen están fabricadas con una malla especial que permite la entrada de luz natural sin perder privacidad. Son ideales para oficinas y ambientes modernos.', imagen_url:"https://res.cloudinary.com/dcx3jprqf/image/upload/v1748021817/productos/Enrollable.jpg" },
];

const productosMetroCuadrado = [
  'Cortina Blackout',
  'Sheer elegance',
  'Panel japones',
  'Verticales',
  'Enrollables en screen',
  'Macromaderas'
];

export default function Detalleproducto() {
  const { id } = useParams();
  const producto = productos.find(p => p.id === parseInt(id));

  const [ancho, setAncho] = useState(0);
  const [alto, setAlto] = useState(0);
  const [cantidad, setCantidad] = useState(1);
  const [sistema, setSistema] = useState('Manual');
  const [colorSeleccionado, setColorSeleccionado] = useState(null);

  if (!producto) return <p className="text-center mt-20">Producto no encontrado</p>;

  const esPorMetroCuadrado = productosMetroCuadrado.includes(producto.name);
  const precioBase = producto.price;

  let total = 0;
  let area = 1;

  if (esPorMetroCuadrado) {
    area = ancho * alto;
    total = area * precioBase * cantidad;
  } else {
    total = precioBase * cantidad;
  }

  if (sistema === 'Motorizado') {
    total += 1300000;
  }

  const colores = ['#FFFFFF', '#FFFFF0', '#8B4513','#808080', '#000000'];

  return (
    <div className="p-10 pt-40 bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 bg-white shadow-lg rounded-lg p-6">
        <div>
          <img
            src={producto.imagen_url}
            alt={producto.name}
            className="w-full h-auto rounded-lg shadow-md"
          />
          <div className="mt-6 border-t pt-4">
            <p className="text-gray-700 font-semibold">Descripción:</p>
            <p className="text-sm text-gray-600 mt-1">{producto.descripcion}</p>
          </div>
        </div>
        

        <div>
          <h1 className="text-2xl font-bold text-gray-800 mt-2">{producto.name.toUpperCase()}</h1>

          <div className="mt-3">
            <span className="text-red-600 text-xl font-bold">
              ${total.toLocaleString()}
            </span>
          </div>

          {esPorMetroCuadrado && (
            <div className="mt-4">
              <p className="text-sm text-gray-500 mb-2">Medidas:</p>
              <div className="flex gap-4">
                <div className="flex flex-col">
                  <label htmlFor="ancho" className="text-sm text-gray-600 mb-1">Ancho (m):</label>
                  <input type="number" id="ancho" placeholder="m" value={ancho} onChange={(e) => setAncho(Number(e.target.value))} className="rounded-full px-3 py-1 w-32 bg-[#f5f5f5]" />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="alto" className="text-sm text-gray-600 mb-1">Alto (m):</label>
                  <input type="number" id="alto" placeholder="m" value={alto} onChange={(e) => setAlto(Number(e.target.value))} className="rounded-full px-3 py-1 w-32 bg-[#f5f5f5]" />
                </div>
              </div>
            </div>
          )}

          <div className="mt-4">
            <p className="text-sm text-gray-500 mb-2">Color:</p>
            <div className="flex gap-2">
              {colores.map((color, i) => (
                <div
                  key={i}
                  onClick={() => setColorSeleccionado(color)}
                  className={`w-6 h-6 rounded-full border cursor-pointer ${colorSeleccionado === color ? 'ring-2 ring-black' : ''}`}
                  style={{ backgroundColor: color }}
                ></div>
              ))}
            </div>
            {colorSeleccionado && (
              <p className="text-sm text-gray-600 mt-1">Color seleccionado: <span className="font-medium">{colorSeleccionado}</span></p>
            )}
          </div>

          <div className="mt-6">
            <p className="text-sm text-gray-500 mb-2">Sistema:</p>
            <div className="space-y-2">
              {['Manual', 'Motorizado'].map((option) => (
                <label key={option} className="flex items-center gap-2 bg-[#f5f5f5] p-2 rounded-full cursor-pointer">
                  <input type="radio" name="sistema" value={option} checked={sistema === option} onChange={(e) => setSistema(e.target.value)} className="accent-black" />
                  <span className="font-medium text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <p className="text-sm text-gray-500 mb-2">Cantidad:</p>
            <button onClick={() => setCantidad(Math.max(1, cantidad - 1))} className="text-xl px-3 py-1 bg-[#f5f5f5] cursor-pointer rounded-full">-</button>
            <span>{cantidad}</span>
            <button onClick={() => setCantidad(cantidad + 1)} className="text-xl px-3 py-1 bg-[#f5f5f5] cursor-pointer rounded-full">+</button>
          </div>

          <div className="mt-6 flex gap-4">
            <button className="bg-black hover:brightness-110 rounded-full text-white px-6 py-2 rounded shadow hover:scale-105 activate:scale-95">
              Añadir al carrito
            </button>
            <button className="bg-[#E5BC57] hover:brightness-110 rounded-full text-black px-6 py-2 rounded shadow hover:scale-105 activate:scale-95">
              Comprar ahora
            </button>
          </div>

          <div className="mt-6 text-sm text-gray-600">
            <p>Disponible: <span className="text-green-600">En stock</span></p>
            <p className="mt-2">Entrega: 10-15 días</p>
          </div>

          
        </div>
      </div>
    </div>
  );
}
