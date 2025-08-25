import React, { useState } from 'react';
import Navbar from './Navbar';
import Popular from './popular';
import Zapatillas from './zapatillas';
import Banner from './banner';
import Politicas from './politicas';
import Ropa from './ropa';
import Footer from './footer';

function App() {
  const [paginaActual, setPaginaActual] = useState('inicio');

  return (
    <div>
      <Navbar 
        onCambiarPagina={setPaginaActual} 
        paginaActual={paginaActual} 
      />

      <main style={{ padding: '20px', marginTop: '80px' }}>
        {paginaActual === 'inicio' && (
          <>
            <Banner onCambiarPagina={setPaginaActual} />
            <Popular />
            <Politicas />
          </>
        )}

        {paginaActual === 'zapatillas' && <Zapatillas />}
        {paginaActual === 'ropa' && <Ropa />}

      </main>
      <Footer/>
    </div>
  );
}

export default App;