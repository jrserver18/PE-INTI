import React, { useState } from 'react';
import './ropa.css';

const Ropa = () => {
  const productos = [
    {
      id: 501,
      nombre: "Camiseta Disney Kids",
      precio: "S/35",
      imagen: "./imagenes/img001r.avif",
      descripcion: "Algodón suave y divertido",
      genero: "niño",
      tipo: "casual",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 502,
      nombre: "Polo Escolar Niño",
      precio: "S/45",
      imagen: "./imagenes/img002r.jpg",
      descripcion: "Ideal para el colegio",
      genero: "niño",
      tipo: "de_vestir",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 503,
      nombre: "Conjunto Deportivo Kids",
      precio: "S/70",
      imagen: "./imagenes/img003r.jpg",
      descripcion: "Para actividades físicas",
      genero: "niño",
      tipo: "deportiva",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 504,
      nombre: "Chaqueta Polar Niño",
      precio: "S/80",
      imagen: "./imagenes/img004r.webp",
      descripcion: "Abrigo cálido para invierno",
      genero: "niño",
      tipo: "invierno",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 505,
      nombre: "Pantalón Jeans Niño",
      precio: "S/50",
      imagen: "./imagenes/img005r.jpg",
      descripcion: "Estilo urbano y resistente",
      genero: "niño",
      tipo: "casual",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 506,
      nombre: "Camisa Manga Larga",
      precio: "S/55",
      imagen: "./imagenes/img006r.webp",
      descripcion: "Para eventos formales",
      genero: "niño",
      tipo: "de_vestir",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 507,
      nombre: "Set Deportivo Nike",
      precio: "S/75",
      imagen: "./imagenes/img007r.webp",
      descripcion: "Transpirable y cómodo",
      genero: "niño",
      tipo: "deportiva",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 508,
      nombre: "Chompa de Lana Niño",
      precio: "S/65",
      imagen: "./imagenes/img008r.jpg",
      descripcion: "Ideal para frío",
      genero: "niño",
      tipo: "invierno",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 509,
      nombre: "Conjunto Algodón",
      precio: "S/40",
      imagen: "./imagenes/img009r.webp",
      descripcion: "Para el día a día",
      genero: "niño",
      tipo: "casual",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 510,
      nombre: "Traje de Baño Niño",
      precio: "S/30",
      imagen: "./imagenes/img010r.webp",
      descripcion: "Para piscina o playa",
      genero: "niño",
      tipo: "deportiva",
      tallas: ["4", "6", "8", "10", "12"]
    },

    {
      id: 601,
      nombre: "Vestido Floral Niña",
      precio: "S/40",
      imagen: "./imagenes/img011r.webp",
      descripcion: "Diseño dulce y elegante",
      genero: "niña",
      tipo: "casual",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 602,
      nombre: "Blusa Escolar Niña",
      precio: "S/48",
      imagen: "./imagenes/img012r.webp",
      descripcion: "Para uniforme escolar",
      genero: "niña",
      tipo: "de_vestir",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 603,
      nombre: "Conjunto Deportivo Puma",
      precio: "S/72",
      imagen: "./imagenes/img013r.avif",
      descripcion: "Flexibilidad y estilo",
      genero: "niña",
      tipo: "deportiva",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 604,
      nombre: "Chaqueta Invierno Niña",
      precio: "S/85",
      imagen: "./imagenes/img014r.webp",
      descripcion: "Abrigo cálido y bonito",
      genero: "niña",
      tipo: "invierno",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 605,
      nombre: "Pantalón Jeans Niña",
      precio: "S/52",
      imagen: "./imagenes/img015r.webp",
      descripcion: "Estilo moderno",
      genero: "niña",
      tipo: "casual",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 606,
      nombre: "Camisa Manga Larga Niña",
      precio: "S/58",
      imagen: "./imagenes/img016r.webp",
      descripcion: "Para eventos formales",
      genero: "niña",
      tipo: "de_vestir",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 607,
      nombre: "Set Deportivo Adidas",
      precio: "S/78",
      imagen: "./imagenes/img017r.webp",
      descripcion: "Transpirable y cómodo",
      genero: "niña",
      tipo: "deportiva",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 608,
      nombre: "Chompa de Lana Niña",
      precio: "S/68",
      imagen: "./imagenes/img018r.jpg",
      descripcion: "Ideal para frío",
      genero: "niña",
      tipo: "invierno",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 609,
      nombre: "Conjunto Algodón Niña",
      precio: "S/42",
      imagen: "./imagenes/img019r.jpg",
      descripcion: "Para el día a día",
      genero: "niña",
      tipo: "casual",
      tallas: ["4", "6", "8", "10", "12"]
    },
    {
      id: 610,
      nombre: "Traje de Baño Niña",
      precio: "S/32",
      imagen: "./imagenes/img020r.webp",
      descripcion: "Para piscina o playa",
      genero: "niña",
      tipo: "deportiva",
      tallas: ["4", "6", "8", "10", "12"]
    },

    {
      id: 701,
      nombre: "Camiseta Básica Hombre",
      precio: "S/45",
      imagen: "./imagenes/img021r.webp",
      descripcion: "Algodón premium",
      genero: "hombre",
      tipo: "casual",
      tallas: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 702,
      nombre: "Camisa Formal Hombre",
      precio: "S/80",
      imagen: "./imagenes/img022r.webp",
      descripcion: "Para oficina o eventos",
      genero: "hombre",
      tipo: "de_vestir",
      tallas: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 703,
      nombre: "Conjunto Deportivo Nike",
      precio: "S/120",
      imagen: "./imagenes/img023r.webp",
      descripcion: "Para entrenamientos",
      genero: "hombre",
      tipo: "deportiva",
      tallas: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 704,
      nombre: "Chaqueta Polar Hombre",
      precio: "S/140",
      imagen: "./imagenes/img024r.webp",
      descripcion: "Abrigo cálido y moderno",
      genero: "hombre",
      tipo: "invierno",
      tallas: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 705,
      nombre: "Pantalón Jeans Hombre",
      precio: "S/90",
      imagen: "./imagenes/img025r.jpg",
      descripcion: "Estilo urbano y resistente",
      genero: "hombre",
      tipo: "casual",
      tallas: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 706,
      nombre: "Traje de Vestir Hombre",
      precio: "S/200",
      imagen: "./imagenes/img026r.jpg",
      descripcion: "Para eventos formales",
      genero: "hombre",
      tipo: "de_vestir",
      tallas: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 707,
      nombre: "Set Deportivo Adidas",
      precio: "S/130",
      imagen: "./imagenes/img027r.avif",
      descripcion: "Transpirable y cómodo",
      genero: "hombre",
      tipo: "deportiva",
      tallas: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 708,
      nombre: "Chompa de Lana Hombre",
      precio: "S/110",
      imagen: "./imagenes/img028r.webp",
      descripcion: "Ideal para frío",
      genero: "hombre",
      tipo: "invierno",
      tallas: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 709,
      nombre: "Polo Casual Hombre",
      precio: "S/55",
      imagen: "./imagenes/img029r.webp",
      descripcion: "Para el día a día",
      genero: "hombre",
      tipo: "casual",
      tallas: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 710,
      nombre: "Chaqueta Impermeable",
      precio: "S/150",
      imagen: "./imagenes/img030r.webp",
      descripcion: "Para lluvia y frío",
      genero: "hombre",
      tipo: "invierno",
      tallas: ["S", "M", "L", "XL", "XXL"]
    },

    {
      id: 801,
      nombre: "Blusa Casual Mujer",
      precio: "S/50",
      imagen: "./imagenes/img031r.webp",
      descripcion: "Estilo moderno y cómodo",
      genero: "mujer",
      tipo: "casual",
      tallas: ["S", "M", "L", "XL"]
    },
    {
      id: 802,
      nombre: "Vestido de Oficina",
      precio: "S/120",
      imagen: "./imagenes/img032r.webp",
      descripcion: "Elegante y profesional",
      genero: "mujer",
      tipo: "de_vestir",
      tallas: ["S", "M", "L", "XL"]
    },
    {
      id: 803,
      nombre: "Conjunto Deportivo Mujer",
      precio: "S/130",
      imagen: "./imagenes/img033r.webp",
      descripcion: "Para entrenamientos",
      genero: "mujer",
      tipo: "deportiva",
      tallas: ["S", "M", "L", "XL"]
    },
    {
      id: 804,
      nombre: "Chaqueta Invierno Mujer",
      precio: "S/160",
      imagen: "./imagenes/img034r.webp",
      descripcion: "Abrigo cálido y elegante",
      genero: "mujer",
      tipo: "invierno",
      tallas: ["S", "M", "L", "XL"]
    },
    {
      id: 805,
      nombre: "Jeans Mujer",
      precio: "S/95",
      imagen: "./imagenes/img035r.webp",
      descripcion: "Estilo ajustado y moderno",
      genero: "mujer",
      tipo: "casual",
      tallas: ["S", "M", "L", "XL"]
    },
    {
      id: 806,
      nombre: "Traje de Vestir Mujer",
      precio: "S/220",
      imagen: "./imagenes/img036r.webp",
      descripcion: "Para eventos formales",
      genero: "mujer",
      tipo: "de_vestir",
      tallas: ["S", "M", "L", "XL"]
    },
    {
      id: 807,
      nombre: "Set Deportivo Puma",
      precio: "S/140",
      imagen: "./imagenes/img037r.jpg",
      descripcion: "Transpirable y femenino",
      genero: "mujer",
      tipo: "deportiva",
      tallas: ["S", "M", "L", "XL"]
    },
    {
      id: 808,
      nombre: "Chompa de Lana Mujer",
      precio: "S/115",
      imagen: "./imagenes/img038r.jpg",
      descripcion: "Ideal para frío",
      genero: "mujer",
      tipo: "invierno",
      tallas: ["S", "M", "L", "XL"]
    },
    {
      id: 809,
      nombre: "Vestido de Fiesta",
      precio: "S/180",
      imagen: "./imagenes/img039r.webp",
      descripcion: "Elegancia y brillo",
      genero: "mujer",
      tipo: "de_vestir",
      tallas: ["S", "M", "L", "XL"]
    },
    {
      id: 810,
      nombre: "Chaqueta Impermeable Mujer",
      precio: "S/155",
      imagen: "./imagenes/img040r.webp",
      descripcion: "Para lluvia y frío",
      genero: "mujer",
      tipo: "invierno",
      tallas: ["S", "M", "L", "XL"]
    }
  ];

  const [filtroGenero, setFiltroGenero] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('');

  const productosFiltrados = productos.filter((prod) => {
    const coincideGenero = !filtroGenero || prod.genero === filtroGenero;
    const coincideTipo = !filtroTipo || prod.tipo === filtroTipo;
    return coincideGenero && coincideTipo;
  });

  return (
    <section id="ropa" className="ropa-container">
      <h2 className="ropa-title">Ropa para Todos</h2>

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
          <option value="de_vestir">De vestir</option>
          <option value="deportiva">Deportiva</option>
          <option value="invierno">Para invierno</option>
        </select>

        {productosFiltrados.length === 0 && (
          <p className="no-resultados">No hay prendas con esos filtros.</p>
        )}
      </div>

      <div className="ropa-grid">
        {productosFiltrados.map((producto) => (
          <div key={producto.id} className="ropa-card">
            <img
              src={producto.imagen}
              alt={producto.nombre}
              className="ropa-img"
            />
            <div className="ropa-info">
              <h3>{producto.nombre}</h3>
              <p className="ropa-desc">{producto.descripcion}</p>
              <div className="ropa-tallas">
                <strong>Tallas:</strong> {producto.tallas.join(', ')}
              </div>
              <p className="ropa-precio">{producto.precio}</p>
              <button
                className="btn-ad"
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

export default Ropa;