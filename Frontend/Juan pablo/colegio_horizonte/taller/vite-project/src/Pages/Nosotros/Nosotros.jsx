//import React from 'react'
import './Nosotros.css'

const Nosotros = () => {
  return (
    <div className="nosotros">

      <div className="historia-contenedor">

        <div className="historia">
          <h1>Nuestra historia</h1>
        </div>

        <div className="quienes">
          <h2>Quiénes somos</h2>
          <p>El Colegio Horizonte nació en 2001 como una apuesta de la comunidad por una educación de calidad en el Cauca.</p>
        </div>

      </div>

      <div className="nosotros-tarjetas">

        <div className="nosotros-tarjeta">
          <h3>Misión</h3>
          <p>Formar personas íntegras, críticas y competentes que aporten al desarrollo de su región.</p>
        </div>

        <div className="nosotros-tarjeta">
          <h3>Visión</h3>
          <p>En 2030 ser reconocidos como el colegio líder en innovación educativa del suroccidente colombiano.</p>
        </div>

        <div className="nosotros-tarjeta">
          <h3>Valores</h3>
          <ul>
            <li>Respeto</li>
            <li>Responsabilidad</li>
            <li>Solidaridad</li>
          </ul>
        </div>

      </div>

    </div>
  )
}

export default Nosotros