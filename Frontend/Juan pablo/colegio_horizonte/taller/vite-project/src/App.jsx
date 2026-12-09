import './App.css'
import Header from './Components/Header/Header'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'
import Inicio from './Pages/Inicio/Inicio'
import Nosotros from './Pages/Nosotros/Nosotros'
import Programas from './Pages/Programas/Programas'
import Admisiones from './Pages/Admisiones/Admisiones'
import Contacto from './Pages/Contacto/Contacto'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <div className="app">

      <Header />
      <Navbar />

      <main className="contenido">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/Inicio" element={<Inicio />} />
          <Route path="/Nosotros" element={<Nosotros />} />
          <Route path="/Programas" element={<Programas />} />
          <Route path="/Admisiones" element={<Admisiones />} />
          <Route path="/Contacto" element={<Contacto />} />
        </Routes>
      </main>

      <Footer />

    </div>
  )
}

export default App