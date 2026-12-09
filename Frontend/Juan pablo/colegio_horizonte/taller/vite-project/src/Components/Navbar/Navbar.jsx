import { NavLink } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Inicio</NavLink>
      <NavLink to="/Nosotros">Nosotros</NavLink>
      <NavLink to="/Programas">Programas</NavLink>
      <NavLink to="/Admisiones">Admisiones</NavLink>
      <NavLink to="/Contacto">Contacto</NavLink>
    </nav>
  )
}

export default Navbar