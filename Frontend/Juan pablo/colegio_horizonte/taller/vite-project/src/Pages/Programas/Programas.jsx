//import React from 'react'
import './Programas.css'

const Programas = () => {
  return (
    <div className="programas">

      <h1 className="programas-titulo">Nuestros programas</h1>

      <div className="programas-contenedor">

        <div className="programa-tarjeta">
          <div className="programa-banner primaria">
            <h2>Primaria</h2>
          </div>

          <div className="programa-texto">
            <h3>Primaria</h3>
            <p>Grados 1.° a 5.°. Lectura, matemáticas y exploración del entorno.</p>
          </div>
        </div>

        <div className="programa-tarjeta">
          <div className="programa-banner secundaria">
            <h2>Secundaria</h2>
          </div>

          <div className="programa-texto">
            <h3>Secundaria</h3>
            <p>Grados 6.° a 9.°. Ciencias, inglés y pensamiento computacional.</p>
          </div>
        </div>

        <div className="programa-tarjeta">
          <div className="programa-banner media-tecnica">
            <h2>Media técnica</h2>
          </div>

          <div className="programa-texto">
            <h3>Media técnica</h3>
            <p>Grados 10.° y 11.° con énfasis en desarrollo de software, en articulación con el SENA.</p>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Programas