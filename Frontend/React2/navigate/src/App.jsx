import { Routes, Route } from "react-router-dom"
import Navbar from "./Componets/Navbar"
import Footer from "./Componets/Footer"
import Inicio from "./Pages/Inicio"
import Contacto from "./Pages/Contacto"

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
