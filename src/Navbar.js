import React, { useState, useEffect } from 'react';
import './Navbar.css';
import PagoBCP from './PagoBCP';

const Navbar = ({ onCambiarPagina, paginaActual }) => {
  console.log('🔴 Navbar recibido:', { onCambiarPagina, paginaActual });
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [mostrarPago, setMostrarPago] = useState(false);
  const [usuario, setUsuario] = useState(null);

  const [loginData, setLoginData] = useState({ usuario: '', contraseña: '' });
  const [registroData, setRegistroData] = useState({
    nombre: '',
    usuario: '',
    correo: '',
    contraseña: '',
  });

  const [carrito, setCarrito] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const [tipoMensaje, setTipoMensaje] = useState('error');
  const [temporizador, setTemporizador] = useState(null);

  const mostrarMensaje = (texto, tipo = 'error') => {
    if (temporizador) clearTimeout(temporizador);
    setMensaje(texto);
    setTipoMensaje(tipo);
    const id = setTimeout(() => setMensaje(''), 3000);
    setTemporizador(id);
  };

  useEffect(() => {
    const sesionGuardada = localStorage.getItem('usuarioActivo');
    if (sesionGuardada) {
      const usuarioActivo = JSON.parse(sesionGuardada);
      setUsuario({
        nombre: usuarioActivo.nombre,
        foto: `https://ui-avatars.com/api/?name=${usuarioActivo.nombre}&background=e65a00&color=fff&rounded=true`,
      });
    }

    const carritoGuardado = JSON.parse(localStorage.getItem('carrito')) || [];
    setCarrito(carritoGuardado);
  }, []);

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito));

    window.agregarAlCarrito = (producto) => {
      const productoExistente = carrito.find(item => item.id === producto.id);
      let nuevoCarrito;

      if (productoExistente) {
        nuevoCarrito = carrito.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      } else {
        nuevoCarrito = [...carrito, { ...producto, cantidad: 1 }];
      }

      setCarrito(nuevoCarrito);
      localStorage.setItem('carrito', JSON.stringify(nuevoCarrito));
      mostrarMensaje(`✅ ${producto.nombre} añadido`, 'éxito');
    };
  }, [carrito]);

  const sanitizar = (texto) => texto.trim().replace(/<[^>]*>/g, '');
  const validarCorreo = (correo) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  const handleLoginChange = (e) => setLoginData({ ...loginData, [e.target.name]: e.target.value });
  const handleRegistroChange = (e) => setRegistroData({ ...registroData, [e.target.name]: e.target.value });

  const handleRegistroSubmit = (e) => {
    e.preventDefault();
    let { nombre, usuario, correo, contraseña } = registroData;
    nombre = sanitizar(nombre);
    usuario = sanitizar(usuario);
    correo = sanitizar(correo);

    if (!nombre || !usuario || !correo || !contraseña) {
      mostrarMensaje('⚠️ Todos los campos son obligatorios.', 'error');
      return;
    }
    if (nombre.length < 2) {
      mostrarMensaje('⚠️ Nombre muy corto.', 'error');
      return;
    }
    if (!validarCorreo(correo)) {
      mostrarMensaje('⚠️ Correo inválido.', 'error');
      return;
    }
    if (usuario.length < 3) {
      mostrarMensaje('⚠️ Usuario debe tener al menos 3 caracteres.', 'error');
      return;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(usuario)) {
      mostrarMensaje('⚠️ Usuario solo puede tener letras, números y guiones bajos.', 'error');
      return;
    }
    if (contraseña.length < 6) {
      mostrarMensaje('⚠️ Contraseña debe tener al menos 6 caracteres.', 'error');
      return;
    }

    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];
    const existe = usuariosGuardados.find(u => u.usuario === usuario || u.correo === correo);
    if (existe) {
      mostrarMensaje('⚠️ Este usuario ya existe.', 'error');
      return;
    }

    const nuevoUsuario = { nombre, usuario, correo, contraseña };
    usuariosGuardados.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuariosGuardados));

    localStorage.setItem('usuarioActivo', JSON.stringify({ nombre, usuario }));
    setUsuario({
      nombre: nombre.split(' ')[0],
      foto: `https://ui-avatars.com/api/?name=${nombre.split(' ')[0]}&background=e65a00&color=fff&rounded=true`,
    });

    mostrarMensaje(`🎉 ¡Bienvenido, ${nombre.split(' ')[0]}!`, 'éxito');

    setTimeout(() => {
      setMostrarRegistro(false);
      setRegistroData({ nombre: '', usuario: '', correo: '', contraseña: '' });
    }, 1500);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    let { usuario: usuarioInput, contraseña } = loginData;
    usuarioInput = sanitizar(usuarioInput);
    contraseña = sanitizar(contraseña);

    if (!usuarioInput || !contraseña) {
      mostrarMensaje('⚠️ Completa todos los campos.', 'error');
      return;
    }

    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuarioEncontrado = usuariosGuardados.find(
      u => u.usuario === usuarioInput || u.correo === usuarioInput
    );

    if (!usuarioEncontrado) {
      mostrarMensaje('⚠️ Usuario no encontrado.', 'error');
      return;
    }
    if (usuarioEncontrado.contraseña !== contraseña) {
      mostrarMensaje('⚠️ Contraseña incorrecta.', 'error');
      return;
    }

    localStorage.setItem('usuarioActivo', JSON.stringify({
      nombre: usuarioEncontrado.nombre,
      usuario: usuarioEncontrado.usuario,
    }));

    setUsuario({
      nombre: usuarioEncontrado.nombre.split(' ')[0],
      foto: `https://ui-avatars.com/api/?name=${usuarioEncontrado.nombre.split(' ')[0]}&background=e65a00&color=fff&rounded=true`,
    });

    mostrarMensaje(`👋 Bienvenido de vuelta, ${usuarioEncontrado.nombre.split(' ')[0]}`, 'éxito');

    setTimeout(() => {
      setMostrarLogin(false);
      setLoginData({ usuario: '', contraseña: '' });
    }, 1500);
  };

  const handleCerrarSesion = () => {
    localStorage.removeItem('usuarioActivo');
    setUsuario(null);
    mostrarMensaje('📤 Has cerrado sesión.', 'éxito');
  };

  const aumentarCantidad = (id) => {
    setCarrito(carrito.map(item =>
      item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
    ));
  };

  const disminuirCantidad = (id) => {
    const item = carrito.find(i => i.id === id);
    if (item.cantidad <= 1) return;
    setCarrito(carrito.map(item =>
      item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item
    ));
  };

  const eliminarDelCarrito = (id) => {
    const producto = carrito.find(item => item.id === id);
    setCarrito(carrito.filter(item => item.id !== id));
    mostrarMensaje(`${producto.nombre} eliminado.`, 'éxito');
  };

  const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const total = carrito.reduce((acc, item) => {
    const precio = parseFloat(item.precio.replace(/[^\d.]/g, '')) || 0;
    return acc + precio * item.cantidad;
  }, 0);

  return (
    <>
      <nav className="navbar">
        <div className="logo-container">
          <img src="../imagenes/logo inti.png" alt="Logo PE-IN TI" className="logo-img" />
          <span className="brand-name">PE-INTI</span>
        </div>

        <ul className="menu">
          <li>
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                onCambiarPagina('inicio');
              }}
              className={paginaActual === 'inicio' ? 'active' : ''}
            >
              Inicio
            </a>
          </li>

          <li className="dropdown">
            <a href="#catalogo" className="dropdown-toggle">
              Catálogo ▼
            </a>
            <ul className="dropdown-menu">
              <li>
                <a
                  href="#zapatillas"
                  onClick={(e) => {
                    e.preventDefault(); 
                    onCambiarPagina('zapatillas'); 
                  }}
                >
                  Zapatillas
                </a>
              </li>
              <li>
                <a
                  href="#ropa"
                  onClick={(e) => {
                    e.preventDefault();
                    onCambiarPagina('ropa');
                  }}
                >
                  Ropa
                </a>
              </li>
            </ul>
          </li>
        </ul>

        <div className="nav-right">
          {usuario ? (
            <div className="user-profile">
              <img src={usuario.foto} alt="Perfil" className="profile-pic" />
              <span className="profile-name">{usuario.nombre}</span>
              <button className="btn-logout" onClick={handleCerrarSesion}>Cerrar sesión</button>
            </div>
          ) : (
            <>
              <button className="btn-login" onClick={() => setMostrarLogin(true)}>Iniciar Sesión</button>
              <button className="btn-register" onClick={() => setMostrarRegistro(true)}>Registrarse</button>
            </>
          )}

          <button className="icon-link" onClick={() => setCarritoAbierto(true)}>
            🛒 <span className="cart-count">{cantidadTotal}</span>
          </button>
        </div>
      </nav>

      {carritoAbierto && (
        <div className="cart-sidebar-overlay" onClick={() => setCarritoAbierto(false)}>
          <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
            <h2>Carrito de Compras</h2>

            {carrito.length === 0 ? (
              <p style={{ color: '#888', fontStyle: 'italic' }}>Tu carrito está vacío</p>
            ) : (
              <div className="cart-items">
                {carrito.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: '10px' }}>
                      <div style={{ flex: 1 }}>
                        <strong>{item.nombre}</strong>
                        <div style={{ marginTop: '5px' }}>
                          <button
                            onClick={() => disminuirCantidad(item.id)}
                            disabled={item.cantidad <= 1}
                            style={{
                              background: item.cantidad <= 1 ? '#ddd' : '#e65a00',
                              color: 'white',
                              border: 'none',
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              margin: '0 5px',
                              cursor: item.cantidad <= 1 ? 'not-allowed' : 'pointer',
                            }}
                          >
                            −
                          </button>
                          <span style={{ margin: '0 10px', fontWeight: 'bold' }}>
                            {item.cantidad}
                          </span>
                          <button
                            onClick={() => aumentarCantidad(item.id)}
                            style={{
                              background: '#e65a00',
                              color: 'white',
                              border: 'none',
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              margin: '0 5px',
                              cursor: 'pointer',
                            }}
                          >
                            +
                          </button>
                        </div>
                        <div style={{ fontSize: '0.9rem', color: '#555', marginTop: '5px' }}>
                          S/{((parseFloat(item.precio.replace(/[^\d.]/g, '')) || 0) * item.cantidad).toFixed(2)}
                        </div>
                      </div>

                      <button
                        onClick={() => eliminarDelCarrito(item.id)}
                        style={{
                          color: '#ff3e3e',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '1.4rem',
                          marginLeft: '10px',
                          padding: '5px',
                          alignSelf: 'flex-start',
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="cart-total">
              <strong>Total: S/{total.toFixed(2)}</strong>
            </div>

            <div className="cart-actions">
              <button className="btn-close-cart" onClick={() => setCarritoAbierto(false)}>
                Cerrar
              </button>
              <button
                className="btn-checkout"
                onClick={() => {
                  if (!usuario) {
                    mostrarMensaje('Debes iniciar sesión para pagar', 'error');
                    setMostrarLogin(true);
                    return;
                  }
                  if (cantidadTotal === 0) {
                    mostrarMensaje('Tu carrito está vacío', 'error');
                    return;
                  }
                  setMostrarPago(true);
                }}
              >
                Pagar ahora
              </button>
            </div>
          </div>
        </div>
      )}

      {mostrarLogin && (
        <div className="modal-overlay" onClick={() => setMostrarLogin(false)}>
          <form className="modal-content login-modal" onClick={(e) => e.stopPropagation()} onSubmit={handleLoginSubmit}>
            <h2>🔐 Iniciar Sesión</h2>
            {mensaje && tipoMensaje === 'éxito' && mensaje.includes('Bienvenido') ? (
              <p style={{ color: '#2ecc71', fontWeight: 'bold' }}>{mensaje}</p>
            ) : (
              <>
                <input type="text" name="usuario" placeholder="Usuario o correo" value={loginData.usuario} onChange={handleLoginChange} />
                <input type="password" name="contraseña" placeholder="Contraseña" value={loginData.contraseña} onChange={handleLoginChange} />
                <button type="submit" className="btn-confirm">Entrar</button>
                <p className="switch-form">
                  ¿No tienes cuenta?{' '}
                  <span onClick={() => { setMostrarLogin(false); setMostrarRegistro(true); }}>Regístrate aquí</span>
                </p>
              </>
            )}
            <button type="button" className="btn-close" onClick={() => setMostrarLogin(false)}>✕</button>
          </form>
        </div>
      )}

      {mostrarRegistro && (
        <div className="modal-overlay" onClick={() => setMostrarRegistro(false)}>
          <form className="modal-content register-modal" onClick={(e) => e.stopPropagation()} onSubmit={handleRegistroSubmit}>
            <h2>📝 Crear Cuenta</h2>
            {mensaje && tipoMensaje === 'éxito' && mensaje.includes('¡Bienvenido') ? (
              <p style={{ color: '#2ecc71', fontWeight: 'bold' }}>{mensaje}</p>
            ) : (
              <>
                <input type="text" name="nombre" placeholder="Nombre completo" value={registroData.nombre} onChange={handleRegistroChange} />
                <input type="text" name="usuario" placeholder="Usuario" value={registroData.usuario} onChange={handleRegistroChange} />
                <input type="email" name="correo" placeholder="Correo electrónico" value={registroData.correo} onChange={handleRegistroChange} />
                <input type="password" name="contraseña" placeholder="Contraseña" value={registroData.contraseña} onChange={handleRegistroChange} />
                <button type="submit" className="btn-confirm">Crear cuenta</button>
                <p className="switch-form">
                  ¿Ya tienes cuenta?{' '}
                  <span onClick={() => { setMostrarRegistro(false); setMostrarLogin(true); }}>Inicia sesión</span>
                </p>
              </>
            )}
            <button type="button" className="btn-close" onClick={() => setMostrarRegistro(false)}>✕</button>
          </form>
        </div>
      )}

      {mostrarPago && (
        <PagoBCP
          total={total}
          onClose={() => {
            setMostrarPago(false);
            setCarrito([]);
            localStorage.removeItem('carrito');
            mostrarMensaje('✅ ¡Pago realizado! Gracias por tu compra.', 'éxito');
          }}
        />
      )}

      {mensaje && (
        <div className={`error-message ${tipoMensaje === 'éxito' ? 'success' : ''}`}>
          <p>{mensaje}</p>
        </div>
      )}
    </>
  );
};

export default Navbar;