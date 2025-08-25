import React from 'react';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="logo-section">
          <h1>PE-INTI</h1>
          <p>Tu tienda de ropa y zapatillas de calidad para toda la familia.</p>
          <p className="footer-message">
            Seguimos trabajando para traerles más productos de calidad para toda la familia.
          </p>

          <div className="social-links">
            <a 
              href="https://www.facebook.com/profile.php?id=61579493443020" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Síguenos en Facebook"
            >
              <img className="imggg" src="./imagenes/iconofacebookk.jpg" alt="Facebook" />
            </a>
            <a 
              href="https://www.instagram.com/peinti01/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Síguenos en Instagram"
            >
              <img className="imggg" src="./imagenes/iconoinstagram.png" alt="Instagram" />
            </a>
            <a 
              href="https://www.tiktok.com/@peinti01?_t=ZS-8z9Td1omils&_r=1" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Síguenos en TikTok"
            >
              <img className="imggg" src="./imagenes/iconotiktok.png" alt="TikTok" />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Categorías</h3>
          <ul>
            <li><a href="#">Ropa</a></li>
            <li><a href="#">Zapatillas</a></li>
            <li><a href="#">Niños</a></li>
            <li><a href="#">Jóvenes</a></li>
            <li><a href="#">Adultos</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Soporte</h3>
          <ul>
            <li><a href="#">Contacto</a></li>
            <li><a href="#">Envíos</a></li>
            <li><a href="#">Devoluciones</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Políticas</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contacto</h3>
          <ul className="contact-info">
            <li><span className="contact-label">📞</span> +51 963 297 052</li>
            <li><span className="contact-label">✉️</span> contacto@pe-inti.com</li>
            <li><span className="contact-label">📍</span> Lima, Perú</li>
            <li><span className="contact-label">🕒</span> Lunes a Sábado: 9:00 - 18:00</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 PE-INTI. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;