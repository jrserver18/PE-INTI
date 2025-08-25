import React from "react";
import "./index.css";

const Popular = () => {
  const productos = [
    {
      id: 1,
      imagen: "../imagenes/img0.png",
      nombre: "Nike Gazelle edición retro",
      descripcion: "Estilo clásico de los 60 con materiales premium y comodidad moderna",
      precio: "S/380"
    },
    {
      id: 2,
      imagen: "../imagenes/img1.jpg",
      nombre: "Camiseta Casual",
      descripcion: "Camiseta de algodón de alta calidad",
      precio: "S/89"
    },
    {
      id: 3,
      imagen: "../imagenes/img2.jpg",
      nombre: "Zapatillas para Niños",
      descripcion: "Zapatillas coloridas y resistentes para niños",
      precio: "S/120"
    },
    {
      id: 4,
      imagen: "../imagenes/img3.jpg",
      nombre: "Pantalón Jeans",
      descripcion: "Pantalón jeans moderno y duradero",
      precio: "S/110"
    }
  ];

  return (
    <div className="popular-container">
      <h2 className="popular-title">Productos Populares</h2>
      <div className="popular-grid">
        {productos.map((producto) => (
          <div key={producto.id} className="card">
            <img src={producto.imagen} alt={producto.nombre} className="card-img" />
            <div className="card-body">
              <h3>{producto.nombre}</h3>
              <p>{producto.descripcion}</p>
              <div className="card-footer">
                <span className="price">{producto.precio}</span>
                <button
                  className="btn-add"
                  onClick={() => window.agregarAlCarrito(producto)}
                >
                  Añadir
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Popular;

