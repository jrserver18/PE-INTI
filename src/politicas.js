import React from "react";
import "./index.css";

const Politicas = () => {
  const items = [
    {
      icon: "🚚",
      titulo: "Envío Gratis",
      descripcion: "En pedidos superiores a S/500. Entrega rápida y segura."
    },
    {
      icon: "🛡️",
      titulo: "Seguridad Garantizada",
      descripcion: "Pagos seguros y protección de datos personales."
    },
    {
      icon: "❤️",
      titulo: "Calidad Premium",
      descripcion: "Productos de alta calidad con garantía de satisfacción."
    }
  ];

  return (
    <div className="politicas-container">
      {items.map((item, index) => (
        <div key={index} className="politica-card">
          <div className="icon-wrapper">{item.icon}</div>
          <h3>{item.titulo}</h3>
          <p>{item.descripcion}</p>
        </div>
      ))}
    </div>
  );
};

export default Politicas;

