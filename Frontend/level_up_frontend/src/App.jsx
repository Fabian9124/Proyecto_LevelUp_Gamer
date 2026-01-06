import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { CarritoProvider } from './context/CarritoContext';
import { Home } from './pages/Home/Home';
import { Login } from './pages/Login/Login';
import { Registro } from './pages/Registro/Registro';
import { Productos } from './pages/Productos/Productos';
import { QuienesSomos } from './pages/QuienesSomos/QuienesSomos';
import { Contacto } from './pages/Contacto/Contacto';
import { Admin } from './pages/Admin/Admin';
import { EditarProdInventario } from './componentes/EditarProdInventario/EditarProdInventario';
import { CrearProdInventario } from './componentes/CrearProdInventario/CrearProdInventario';
import { CrearCliente } from './componentes/CrearCliente/CrearCliente';
import { EditarCliente } from './componentes/EditarCliente/EditarCliente';
import { Cliente } from './pages/Cliente/Cliente';
import { UnProducto } from './pages/Productos/UnProducto';
import { CarritoPage } from './pages/Carrito/CarritoPage';
import { CompraPage } from './pages/Compra/CompraPage';
import './App.css'

export function App() {

  return (
    <CarritoProvider>
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/registro' element={<Registro />} />
          <Route path='/productos' element={<Productos />} />
          <Route path='/quienessomos' element={<QuienesSomos />} />
          <Route path='/contacto' element={<Contacto />} />
          <Route path='/admin' element={<Admin />} />
          <Route path='/cliente' element={<Cliente />} />
          <Route path='/carrito' element={<CarritoPage />} />
          <Route path='/compra' element={<CompraPage />} />
          <Route path='/editar_producto/:id' element={<EditarProdInventario />} />
          <Route path='/crear_producto' element={<CrearProdInventario />} />
          <Route path='/crear_cliente' element={<CrearCliente />} />
          <Route path='/editar_cliente/:id' element={<EditarCliente />} />
          <Route path="/productos/:id" element={<UnProducto />} />

        </Routes>
      </Router>
    </CarritoProvider>
  )

}


