import React from "react";
import "./index.css";

const Banner = ({ onCambiarPagina }) => {
  return (
    <div className="banner">
      <h1>
        Bienvenido a <span className="highlight">PE-INTI</span>
      </h1>
      <p>
        Tu tienda de ropa y zapatillas de calidad para toda la familia. Moda,
        comodidad y estilo en un solo lugar.
      </p>
      <button
        className="btn-productos"
        onClick={() => onCambiarPagina('zapatillas')}
      >
        Ver Productos
      </button>
    </div>
  );
};

export default Banner;
