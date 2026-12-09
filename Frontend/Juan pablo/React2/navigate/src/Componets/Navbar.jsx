import { NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <nav>
      <NavLink to="/">Inicio</NavLink>
      {" | "}
      <NavLink to="/contacto">Contacto</NavLink>
    </nav>
  )
}

export default Navbar
