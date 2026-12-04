import Inicio from './Pages/Inicio/Inicio'
import Navbar from './Components/Navbar/Navbar'
import Nosotros from './Pages/Nosotros/Nosotros'
import Programas from './Pages/Programas/Programas'
import { Routes, Route } from 'react-router-dom'

const App = () => {
    return (
        <div>
            <Navbar />
            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/Inicio" element={<Inicio />} />
                <Route path="/Nosotros" element={<Nosotros />} />
                <Route path="/Programas" element={<Programas />} />
            </Routes>
        </div>
    )
}

export default App


