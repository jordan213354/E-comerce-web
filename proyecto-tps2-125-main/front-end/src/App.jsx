import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inicio from "./paginas/Inicio";
import Productos from "./paginas/Productos";
import Servicios from "./paginas/Servicios";
import SobreNosotros from "./paginas/SobreNosotros";
import Contactanos from "./paginas/Contactanos";
import Login from "./paginas/Login";
import Register from "./paginas/Register";
import Navegacion from "./Navegacion";
import Footer from "./componentes/Footer";
import Detalleproducto from "./componentes/Detalleproducto";
import Carrito from "./paginas/Carrito"

function App() {
  return (
    <BrowserRouter>
      <Navegacion />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/Productos" element={<Productos />} />
        <Route path="/Servicios" element={<Servicios />} />
        <Route path="/SobreNosotros" element={<SobreNosotros />} />
        <Route path="/Contactanos" element={<Contactanos />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
      <Route path="/Detalleproducto/:id" element={<Detalleproducto />} />
      <Route path="/Carrito" element={<Carrito />} />


      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
