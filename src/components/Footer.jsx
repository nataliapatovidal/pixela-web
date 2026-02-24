import React from "react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="main-footer-section" id="contacto">
      <h2>Contacto</h2>
      <p className="intro-text">
        Si tenés una idea en mente o querés presupuesto, contactame por cualquiera de estas redes.
      </p>
      
      <div className="contact-buttons">
        <a 
          href="https://wa.me/5493855161889?text=Hola%20Pixela%203D!%20Quiero%20hacer%20una%20consulta." 
          target="_blank" 
          rel="noopener noreferrer"
          className="social-btn whatsapp"
        >
          <FaWhatsapp className="btn-icon" />
          <span className="btn-text">WhatsApp</span>
        </a>
        
        <a 
          href="https://www.instagram.com/pixela.3d/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="social-btn instagram"
        >
          <FaInstagram className="btn-icon" />
          <span className="btn-text">Instagram</span>
        </a>
        
        <a 
          href="https://www.facebook.com/profile.php?id=61579660612624&locale=es_LA" 
          target="_blank" 
          rel="noopener noreferrer"
          className="social-btn facebook"
        >
          <FaFacebookF className="btn-icon" />
          <span className="btn-text">Facebook</span>
        </a>
      </div>
      <div className="footer-bottom">

        <p>&copy; 2026 Pixela 3D - Diseño e Impresión</p>
      </div>
    </footer>
  );
}

export default Footer;