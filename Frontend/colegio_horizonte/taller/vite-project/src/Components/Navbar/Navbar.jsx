import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
    return (
        <nav>
            <Link to="/Inicio">Inicio</Link>
            <Link to="/Nosotros">Nosotros</Link>
            <Link to="/Programas">Programas</Link>
            <Link to="/Contacto">Contacto</Link>
        </nav>
    )
}

export default Navbar