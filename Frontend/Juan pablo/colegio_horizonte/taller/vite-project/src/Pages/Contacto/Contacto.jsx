//import React from 'react'

import './Contacto.css'

const Contacto = () => {
  return (
    <div className="contacto">

      <div className="contacto-informacion">
        <h2>Contáctanos</h2>

        <div className="banner-contacto">
          <h1>Contáctanos</h1>
        </div>

        <p>Escríbenos y te responderemos en menos de 24 horas hábiles.</p>
      </div>

      <form className="formulario-contacto" onSubmit={(e) => e.preventDefault()}>

        <label htmlFor="nombre">Nombre completo</label>
        <input type="text" id="nombre" required />

        <label htmlFor="correo">Correo electrónico</label>
        <input type="email" id="correo" required />

        <label htmlFor="asunto">Asunto</label>
        <select id="asunto">
          <option>Información general</option>
          <option>Admisiones</option>
          <option>Programas académicos</option>
          <option>Otros</option>
        </select>

        <label htmlFor="mensaje">Mensaje</label>
        <textarea id="mensaje" required></textarea>

        <button type="submit">Enviar</button>

      </form>

    </div>
  )
}

export default Contacto