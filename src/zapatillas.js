import React, { useState } from 'react';
import './zapatillas.css';

const Zapatillas = () => {
  const productos = [

    {
      id: 101,
      nombre: "Zapatillas Nike Kids Air",
      precio: "S/120",
      imagen: "./imagenes/img001z.webp",
      descripcion: "Ligeras y cómodas para jugar",
      genero: "niño",
      tipo: "casual",
      tallas: [28, 29, 30, 31, 32]
    },
    {
      id: 102,
      nombre: "Adidas Superstar Kids",
      precio: "S/130",
      imagen: "./imagenes/img002z.jpg",
      descripcion: "Estilo clásico y resistente",
      genero: "niño",
      tipo: "casual",
      tallas: [29, 30, 31, 32, 33]
    },
    {
      id: 103,
      nombre: "Puma Sport School",
      precio: "S/140",
      imagen: "./imagenes/img003z.webp",
      descripcion: "Para actividades escolares",
      genero: "niño",
      tipo: "trabajo",
      tallas: [30, 31, 32, 33, 34]
    },
    {
      id: 104,
      nombre: "Reebok Run Kids",
      precio: "S/150",
      imagen: "./imagenes/img004z.webp",
      descripcion: "Ideales para correr",
      genero: "niño",
      tipo: "deporte",
      tallas: [31, 32, 33, 34, 35]
    },
    {
      id: 105,
      nombre: "Nike Zoom Junior",
      precio: "S/160",
      imagen: "./imagenes/img005z.webp",
      descripcion: "Amortiguación avanzada",
      genero: "niño",
      tipo: "deporte",
      tallas: [32, 33, 34, 35]
    },
    {
      id: 106,
      nombre: "Converse Chuck Taylor Kids",
      precio: "S/110",
      imagen: "./imagenes/img006z.webp",
      descripcion: "Estilo urbano y divertido",
      genero: "niño",
      tipo: "casual",
      tallas: [28, 29, 30, 31, 32, 33]
    },
    {
      id: 107,
      nombre: "Vans Kids Classic",
      precio: "S/100",
      imagen: "./imagenes/img007z.webp",
      descripcion: "Para el día a día",
      genero: "niño",
      tipo: "casual",
      tallas: [29, 30, 31, 32]
    },
    {
      id: 108,
      nombre: "Skechers Go Walk Kids",
      precio: "S/135",
      imagen: "./imagenes/img008z.jpg",
      descripcion: "Máxima comodidad",
      genero: "niño",
      tipo: "trabajo",
      tallas: [30, 31, 32, 33, 34]
    },
    {
      id: 109,
      nombre: "New Balance Run Junior",
      precio: "S/155",
      imagen: "./imagenes/img009z.webp",
      descripcion: "Para entrenamientos",
      genero: "niño",
      tipo: "deporte",
      tallas: [31, 32, 33, 34, 35]
    },
    {
      id: 110,
      nombre: "Fila Sport Kids",
      precio: "S/125",
      imagen: "./imagenes/img010z.jpg",
      descripcion: "Diseño deportivo",
      genero: "niño",
      tipo: "deporte",
      tallas: [32, 33, 34, 35]
    },

    {
      id: 201,
      nombre: "Nike Air Max Girls",
      precio: "S/125",
      imagen: "./imagenes/img011z.webp",
      descripcion: "Estilo y comodidad",
      genero: "niña",
      tipo: "casual",
      tallas: [28, 29, 30, 31, 32]
    },
    {
      id: 202,
      nombre: "Adidas Stan Smith Girls",
      precio: "S/135",
      imagen: "./imagenes/img012z.webp",
      descripcion: "Clásicas y elegantes",
      genero: "niña",
      tipo: "casual",
      tallas: [29, 30, 31, 32, 33]
    },
    {
      id: 203,
      nombre: "Puma School Style Girls",
      precio: "S/145",
      imagen: "./imagenes/img013z.avif",
      descripcion: "Para el colegio",
      genero: "niña",
      tipo: "trabajo",
      tallas: [30, 31, 32, 33, 34]
    },
    {
      id: 204,
      nombre: "Reebok Flex Girls",
      precio: "S/155",
      imagen: "./imagenes/img014z.jpg",
      descripcion: "Flexibilidad total",
      genero: "niña",
      tipo: "deporte",
      tallas: [31, 32, 33, 34, 35]
    },
    {
      id: 205,
      nombre: "Nike Revolution Girls",
      precio: "S/165",
      imagen: "./imagenes/img015z.jpg",
      descripcion: "Para actividades físicas",
      genero: "niña",
      tipo: "deporte",
      tallas: [32, 33, 34, 35]
    },
    {
      id: 206,
      nombre: "Converse All Star Girls",
      precio: "S/115",
      imagen: "./imagenes/img016z.webp",
      descripcion: "Estilo retro",
      genero: "niña",
      tipo: "casual",
      tallas: [28, 29, 30, 31, 32, 33]
    },
    {
      id: 207,
      nombre: "Vans Girls Slip-On",
      precio: "S/105",
      imagen: "./imagenes/img017z.webp",
      descripcion: "Fáciles de usar",
      genero: "niña",
      tipo: "casual",
      tallas: [29, 30, 31, 32]
    },
    {
      id: 208,
      nombre: "Skechers Comfort Girls",
      precio: "S/140",
      imagen: "./imagenes/img018z.jpg",
      descripcion: "Para largas jornadas",
      genero: "niña",
      tipo: "trabajo",
      tallas: [30, 31, 32, 33, 34]
    },
    {
      id: 209,
      nombre: "New Balance Walk Girls",
      precio: "S/150",
      imagen: "./imagenes/img019z.webp",
      descripcion: "Soporte ideal",
      genero: "niña",
      tipo: "deporte",
      tallas: [31, 32, 33, 34, 35]
    },
    {
      id: 210,
      nombre: "Fila Sport Girls",
      precio: "S/130",
      imagen: "./imagenes/img020z.jpg",
      descripcion: "Diseño moderno",
      genero: "niña",
      tipo: "deporte",
      tallas: [32, 33, 34, 35]
    },

    {
      id: 301,
      nombre: "Nike Air Force 1",
      precio: "S/200",
      imagen: "./imagenes/img021z.webp",
      descripcion: "Clásico urbano",
      genero: "hombre",
      tipo: "casual",
      tallas: [38, 39, 40, 41, 42, 43, 44, 45]
    },
    {
      id: 302,
      nombre: "Adidas Superstar",
      precio: "S/210",
      imagen: "./imagenes/img022z.avif",
      descripcion: "Estilo callejero",
      genero: "hombre",
      tipo: "casual",
      tallas: [38, 39, 40, 41, 42, 43, 44]
    },
    {
      id: 303,
      nombre: "Clarks Work Pro",
      precio: "S/220",
      imagen: "./imagenes/img023z.jpg",
      descripcion: "Para entornos laborales",
      genero: "hombre",
      tipo: "trabajo",
      tallas: [39, 40, 41, 42, 43, 44, 45]
    },
    {
      id: 304,
      nombre: "Timberland Pro",
      precio: "S/230",
      imagen: "./imagenes/img024z.jpg",
      descripcion: "Resistentes y seguras",
      genero: "hombre",
      tipo: "trabajo",
      tallas: [40, 41, 42, 43, 44, 45]
    },
    {
      id: 305,
      nombre: "Nike Air Zoom Pegasus",
      precio: "S/240",
      imagen: "./imagenes/img025z.jpg",
      descripcion: "Para corredores",
      genero: "hombre",
      tipo: "deporte",
      tallas: [38, 39, 40, 41, 42, 43, 44]
    },
    {
      id: 306,
      nombre: "Adidas Ultraboost",
      precio: "S/250",
      imagen: "./imagenes/img026z.avif",
      descripcion: "Máxima comodidad",
      genero: "hombre",
      tipo: "deporte",
      tallas: [39, 40, 41, 42, 43, 44, 45]
    },
    {
      id: 307,
      nombre: "Puma RS-X",
      precio: "S/260",
      imagen: "./imagenes/img027z.avif",
      descripcion: "Estilo retro moderno",
      genero: "hombre",
      tipo: "casual",
      tallas: [38, 39, 40, 41, 42, 43, 44, 45]
    },
    {
      id: 308,
      nombre: "Reebok Club C",
      precio: "S/270",
      imagen: "./imagenes/img028z.webp",
      descripcion: "Elegancia deportiva",
      genero: "hombre",
      tipo: "casual",
      tallas: [39, 40, 41, 42, 43, 44]
    },
    {
      id: 309,
      nombre: "Skechers Work Men",
      precio: "S/280",
      imagen: "./imagenes/img029z.jpg",
      descripcion: "Para jornadas largas",
      genero: "hombre",
      tipo: "trabajo",
      tallas: [40, 41, 42, 43, 44, 45]
    },
    {
      id: 310,
      nombre: "New Balance 990",
      precio: "S/290",
      imagen: "./imagenes/img030z.webp",
      descripcion: "Alta tecnología",
      genero: "hombre",
      tipo: "deporte",
      tallas: [38, 39, 40, 41, 42, 43, 44, 45]
    },

    {
      id: 401,
      nombre: "Nike Air Max 270",
      precio: "S/205",
      imagen: "./imagenes/img031z.avif",
      descripcion: "Amortiguación extrema",
      genero: "mujer",
      tipo: "casual",
      tallas: [35, 36, 37, 38, 39, 40]
    },
    {
      id: 402,
      nombre: "Adidas Stan Smith",
      precio: "S/215",
      imagen: "./imagenes/img032z.avif",
      descripcion: "Clásico y elegante",
      genero: "mujer",
      tipo: "casual",
      tallas: [35, 36, 37, 38, 39]
    },
    {
      id: 403,
      nombre: "Clarks Women Work",
      precio: "S/225",
      imagen: "./imagenes/img033z.jpg",
      descripcion: "Comodidad laboral",
      genero: "mujer",
      tipo: "trabajo",
      tallas: [36, 37, 38, 39, 40]
    },
    {
      id: 404,
      nombre: "Timberland Women Pro",
      precio: "S/235",
      imagen: "./imagenes/img034z.jpg",
      descripcion: "Seguras y ligeras",
      genero: "mujer",
      tipo: "trabajo",
      tallas: [35, 36, 37, 38, 39, 40]
    },
    {
      id: 405,
      nombre: "Nike Revolution Women",
      precio: "S/245",
      imagen: "./imagenes/img035z.webp",
      descripcion: "Para entrenamientos",
      genero: "mujer",
      tipo: "deporte",
      tallas: [36, 37, 38, 39, 40]
    },
    {
      id: 406,
      nombre: "Adidas Solar Glide",
      precio: "S/255",
      imagen: "./imagenes/img036z.png",
      descripcion: "Soporte en carrera",
      genero: "mujer",
      tipo: "deporte",
      tallas: [35, 36, 37, 38, 39]
    },
    {
      id: 407,
      nombre: "Puma Cali Women",
      precio: "S/265",
      imagen: "./imagenes/img037z.webp",
      descripcion: "Estilo urbano",
      genero: "mujer",
      tipo: "casual",
      tallas: [36, 37, 38, 39, 40]
    },
    {
      id: 408,
      nombre: "Reebok Freestyle",
      precio: "S/275",
      imagen: "./imagenes/img038z.jpg",
      descripcion: "Icono de los 80s",
      genero: "mujer",
      tipo: "casual",
      tallas: [35, 36, 37, 38, 39]
    },
    {
      id: 409,
      nombre: "Skechers Work Women",
      precio: "S/285",
      imagen: "./imagenes/img039z.jpeg",
      descripcion: "Para el trabajo diario",
      genero: "mujer",
      tipo: "trabajo",
      tallas: [36, 37, 38, 39, 40]
    },
    {
      id: 410,
      nombre: "New Balance Fresh Foam",
      precio: "S/295",
      imagen: "./imagenes/img040z.png",
      descripcion: "Amortiguación suave",
      genero: "mujer",
      tipo: "deporte",
      tallas: [35, 36, 37, 38, 39, 40]
    }
  ];

  const [filtroGenero, setFiltroGenero] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('');
  const [filtroTalla, setFiltroTalla] = useState('');

  const productosFiltrados = productos.filter((prod) => {
    const coincideGenero = !filtroGenero || prod.genero === filtroGenero;
    const coincideTipo = !filtroTipo || prod.tipo === filtroTipo;
    const coincideTalla = !filtroTalla || prod.tallas.includes(parseInt(filtroTalla));

    return coincideGenero && coincideTipo && coincideTalla;
  });

  return (
    <section id="zapatillas" className="zapatillas-container">
      <h2 className="zapatillas-title">Zapatillas para Todos</h2>

      <div className="filtros-container">
        <select
          value={filtroGenero}
          onChange={(e) => setFiltroGenero(e.target.value)}
          className="filtro-select"
        >
          <option value="">Todos los géneros</option>
          <option value="niño">Niño</option>
          <option value="niña">Niña</option>
          <option value="hombre">Hombre</option>
          <option value="mujer">Mujer</option>
        </select>

        <select
          value={filtroTipo}
          onChange={(e) => setFiltroTipo(e.target.value)}
          className="filtro-select"
        >
          <option value="">Todos los tipos</option>
          <option value="casual">Casual</option>
          <option value="trabajo">Trabajo</option>
          <option value="deporte">Deporte</option>
        </select>

        <select
          value={filtroTalla}
          onChange={(e) => setFiltroTalla(e.target.value)}
          className="filtro-select"
        >
          <option value="">Todas las tallas</option>
          {[28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45].map(talla => (
            <option key={talla} value={talla}>{talla}</option>
          ))}
        </select>

        {productosFiltrados.length === 0 && (
          <p className="no-resultados">No hay zapatillas con esos filtros.</p>
        )}
      </div>

      <div className="zapatillas-grid">
        {productosFiltrados.map((producto) => (
          <div key={producto.id} className="zapatilla-card">
            <img
              src={producto.imagen}
              alt={producto.nombre}
              className="zapatilla-img"
            />
            <div className="zapatilla-info">
              <h3>{producto.nombre}</h3>
              <p className="zapatilla-desc">{producto.descripcion}</p>
              <div className="zapatilla-tallas">
                <strong>Tallas:</strong> {producto.tallas.join(', ')}
              </div>
              <p className="zapatilla-precio">{producto.precio}</p>
              <button
                className="btn-addd"
                onClick={() => window.agregarAlCarrito(producto)}
              >
                Añadir al carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Zapatillas;