//import React from 'react'
import './Inicio.css'

const Inicio = () => {
  return (
    <div className="inicio">

      <div className="banner">
        <h1 className="h">Bienvenidos al Colegio Horizonte</h1>
        <p className="texto">
          Más de 25 años formando niños y jóvenes con valores, ciencia y tecnología.
        </p>
        <button className="btn">Inscríbete ahora</button>
      </div>

      <h2 className="titulo">¿Por qué elegirnos?</h2>

      <div className="tarjetas">

        <div className="tarjeta">
          <h3>Docentes calificados</h3>
          <p>Profesores con formación de posgrado y actualización constante.</p>
        </div>

        <div className="tarjeta">
          <h3>Laboratorios modernos</h3>
          <p>Salas de sistemas, robótica y ciencias naturales.</p>
        </div>

        <div className="tarjeta">
          <h3>Formación integral</h3>
          <p>Arte, deporte y convivencia como parte del día a día.</p>
        </div>

      </div>

    </div>
  )
}

export default Inicio