import React, { useState, useEffect } from "react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import "./App.css";

// Banner DESKTOP
import banner1 from "./assets/banner1.jpg";
import banner2 from "./assets/banner2.jpg";
import banner3 from "./assets/banner3.jpg";

// Banner CELULAR
import banner1Mobile from "./assets/CELULAR1-01.jpg";
import banner2Mobile from "./assets/CELULAR2-01.jpg";
import banner3Mobile from "./assets/CELULAR3-01.jpg";

// Logo
import logo from "./assets/logo-pixela.png";

// Videos INICIO (nuevo)
import inicio1 from "./assets/inicio/1.mp4";
import inicio2 from "./assets/inicio/2.mp4";
import inicio4 from "./assets/inicio/4.mp4";

// Videos Diseño Gráfico + Web
import videoDg1 from "./assets/diseño-grafico-web/diseñando1.mp4";
import videoDg2 from "./assets/diseño-grafico-web/diseñando2.mp4";
import videoProg1 from "./assets/diseño-grafico-web/programando1.mp4";

// Videos Impresión 3D
import videoMaceta1 from "./assets/impresion-3d/maceta1.mp4";
import videoBano1 from "./assets/impresion-3d/baño1.mp4";

import Productos3D from "./components/Productos3D.jsx";
import { productos } from "./data/productos.js";
import Cart from "./components/Cart";
import Footer from "./components/Footer.jsx"; // Importas


/* =============== */
/* BANNER PRINCIPAL */
/* =============== */

function BannerSlider() {
  const banners = [
    { 
      desktop: banner1, 
      mobile: banner1Mobile, 
      alt: "Diseño que comunica. Imagen que inspira." 
    },
    { 
      desktop: banner2, 
      mobile: banner2Mobile, 
      alt: "Logos, flyers y contenido para redes." 
    },
    { 
      desktop: banner3, 
      mobile: banner3Mobile, 
      alt: "Todo lo que imaginás, lo imprimimos." 
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(id);
  }, [banners.length]);

  return (
    <section className="banner-slider">
      {banners.map((b, i) => (
        <picture
          key={i}
          className={`banner-slide ${i === current ? "active" : ""}`}
        >
          {/* Versión para celular */}
          <source 
            media="(max-width: 768px)" 
            srcSet={b.mobile} 
          />
          {/* Versión para desktop */}
          <img 
            src={b.desktop} 
            alt={b.alt}
          />
        </picture>
      ))}

      <div className="banner-dots">
        {banners.map((_, i) => (
          <button
            key={i}
            className={`banner-dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </section>
  );
}

/* =============== */
/* VIDEO SLIDER    */
/* =============== */

function VideoSlider({ clips }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setCurrent((prev) => (prev + 1) % clips.length),
      4000
    );
    return () => clearInterval(id);
  }, [clips.length]);

  return (
    <div className="video-slider">
      <video
        key={clips[current]}
        src={clips[current]}
        autoPlay
        muted
        loop
        playsInline
      />
    </div>
  );
}


function App() {
  const linkWhatsApp =
    "https://wa.me/5493855161889?text=Hola%20Pixela%203D!%20Quiero%20hacer%20una%20consulta.";

  // Inicio: mezcla de clips
  const clipsInicio = [inicio1, inicio2, inicio4];

  // Diseño + Web
  const clipsDisenoWeb = [videoDg1, videoDg2, videoProg1];

  // Impresión 3D
  const clipsImpresion3D = [videoMaceta1, videoBano1];

  const [productosOpen, setProductosOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showUalaForm, setShowUalaForm] = useState(false);
  const [customerData, setCustomerData] = useState({ name: '', email: '' });

 
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckoutWhatsApp = () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let message = "¡Hola Pixela 3D! 👋\n\n";
    message += "Estoy interesado/a en los siguientes productos:\n\n";
    
    cart.forEach(item => {
      message += `🛍️ *${item.name}*\n`;
      message += `   Cantidad: ${item.quantity}\n`;
      message += `   Precio unitario: $${item.price}\n`;
      message += `   Subtotal: $${item.price * item.quantity}\n\n`;
    });
    
    message += `💰 *TOTAL: $${total}*\n\n`;
    message += "Me gustaría consultar sobre:\n";
    message += "• ✅ Disponibilidad de colores\n";
    message += "• 🚚 Opciones de envío\n";
    message += "• ⏱️ Tiempos de entrega\n";
    message += "• 🎨 Posibilidad de personalización\n";
    message += "• 💳 Formas de pago\n\n";
    message += "¡Quedo atento/a a tu respuesta!";
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/5493855161889?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
  };

  const handleCheckoutUala = () => {
    setShowUalaForm(true);
  };

  const confirmUalaPayment = () => {
    if (!customerData.name || !customerData.email) {
      alert("Por favor completa tus datos para el envío");
      return;
    }
    
    setShowUalaForm(false);
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const description = `Pedido de ${customerData.name} - ` + cart.map(item => 
      `${item.name} x${item.quantity}`
    ).join(' | ');
    
    // REEMPLAZÁ "TU_USUARIO_UALA" POR TU USUARIO REAL DE UALÁ
    const ualaLink = `https://ua.la/TU_USUARIO_UALA?amount=${total * 100}&description=${encodeURIComponent(description)}`;
    
    window.open(ualaLink, '_blank');
  };

  const getProductsByCategory = (category) => {
    return productos.filter(product => product.category === category);
  };

  return (
    
    <div className="page">
      {/* HEADER */}
      <header className="main-header">
        <div className="top-bar">
          <span className="header-icon">🔍</span>

          <img src={logo} alt="Pixela 3D" className="header-logo" />

          <div className="top-icons">
            <span className="header-icon">👤</span>
            <div 
              className="cart-icon-container"
              onClick={() => setIsCartOpen(true)}
            >
              <span className="header-icon">🛒</span>
              {getCartCount() > 0 && (
                <span className="cart-badge">{getCartCount()}</span>
              )}
            </div>
          </div>
        </div>

        <nav className="main-nav">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <div
            className="nav-productos"
            onMouseEnter={() => setProductosOpen(true)}
            onMouseLeave={() => setProductosOpen(false)}
          >
            <a
              href="#productos-3d"
              className="nav-productos-trigger"
              onClick={(e) => {
                e.preventDefault();
                setProductosOpen((prev) => !prev);
                const sec = document.getElementById("productos-3d");
                if (sec) sec.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Productos
            </a>

            <div className={`dropdown-menu ${productosOpen ? "open" : ""}`}>
              <a 
                href="#juegos-didacticos"
                onClick={(e) => {
                  e.preventDefault();
                  setProductosOpen(false);
                  const sec = document.getElementById("juegos-didacticos");
                  if (sec) sec.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Juegos didácticos
              </a>
              <a 
                href="#macetas-deco"
                onClick={(e) => {
                  e.preventDefault();
                  setProductosOpen(false);
                  const sec = document.getElementById("macetas-deco");
                  if (sec) sec.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Macetas y Deco Verde
              </a>
              <a 
                href="#bano-aromas"
                onClick={(e) => {
                  e.preventDefault();
                  setProductosOpen(false);
                  const sec = document.getElementById("bano-aromas");
                  if (sec) sec.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Baño y Aromas
              </a>
              <a 
                href="#oficina-tecnologia"
                onClick={(e) => {
                  e.preventDefault();
                  setProductosOpen(false);
                  const sec = document.getElementById("oficina-tecnologia");
                  if (sec) sec.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Oficina y Tecnología
              </a>
              <a 
                href="#varios-especiales"
                onClick={(e) => {
                  e.preventDefault();
                  setProductosOpen(false);
                  const sec = document.getElementById("varios-especiales");
                  if (sec) sec.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Varios / Ediciones especiales
              </a>
            </div>
          </div>

          <a href="#contacto">Contacto</a>
        </nav>
      </header>
      

      {/* CARRITO */}
      <Cart
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckoutWhatsApp={handleCheckoutWhatsApp}
        onCheckoutUala={handleCheckoutUala}
      />

      {/* Modal para datos Ualá */}
      {showUalaForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>📦 Datos para el envío</h3>
              <button 
                className="modal-close"
                onClick={() => setShowUalaForm(false)}
              >
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <p>Completa tus datos para generar el pedido:</p>
              
              <div className="form-group">
                <label>Nombre completo:</label>
                <input 
                  type="text" 
                  value={customerData.name}
                  onChange={(e) => setCustomerData({...customerData, name: e.target.value})}
                  placeholder="Ej: María González"
                />
              </div>
              
              <div className="form-group">
                <label>Email:</label>
                <input 
                  type="email" 
                  value={customerData.email}
                  onChange={(e) => setCustomerData({...customerData, email: e.target.value})}
                  placeholder="ejemplo@email.com"
                />
              </div>
              
              <div className="order-summary">
                <h4>Resumen del pedido:</h4>
                {cart.map(item => (
                  <div key={item.id} className="order-item">
                    <span>{item.name} x{item.quantity}</span>
                    <span>${item.price * item.quantity}</span>
                  </div>
                ))}
                <div className="order-total">
                  <strong>Total a pagar: ${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}</strong>
                </div>
              </div>
            </div>
            
            <div className="modal-actions">
              <button 
                className="btn-secondary"
                onClick={() => setShowUalaForm(false)}
              >
                Cancelar
              </button>
              <button 
                className="btn-primary"
                onClick={confirmUalaPayment}
              >
                Pagar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SLIDER PRINCIPAL */}
      <BannerSlider />

      {/* INICIO / PRESENTACIÓN */}
      <section id="inicio" className="inicio-section">
        <div className="inicio-bloque">
          <div className="servicio-video-col servicio-video-col-left">
            <VideoSlider clips={clipsInicio} />
          </div>

          <div className="inicio-texto">
            <h2 className="titulo-multicolor">
              TRANSFORMAMOS <span className="color-cyan">TUS IDEAS</span>
              <br />
              EN <span className="color-yellow">PIEZAS ÚNICAS</span>
            </h2>

            <p className="intro-text inicio-copy">
              Pixela nace de la unión entre el diseño, el código y la impresión
              3D. Un estudio donde cada proyecto se construye desde la
              sensibilidad estética y la precisión técnica. Convertimos ideas en
              identidades, experiencias digitales y productos físicos que
              conectan con las personas y elevan el valor de tu marca. Desde lo
              visual hasta lo tangible, trabajamos para que cada creación sea
              única, funcional y con intención.
            </p>
          </div>
        </div>
      </section>

      {/* PÁGINA 2 – SERVICIOS */}
      <section className="pagina2-servicios" id="servicios">
        <div className="servicio-bloque">
          <div className="servicio-texto">
            <h2 className="servicio-titulo color-cyan">
              Diseño gráfico & desarrollo web
            </h2>
            <p className="servicio-descripcion">
              Combinamos diseño visual, creatividad y desarrollo web para
              ofrecer soluciones digitales completas. Creamos identidades
              visuales, contenido profesional y sitios pensados para el
              crecimiento real de tu marca.
            </p>
            <p className="servicio-descripcion">
              Diseñamos identidades visuales, banners, flyers, contenido para
              redes, landings y webs simples, priorizando estética, claridad y
              funcionalidad.
            </p>
            <a
              href={linkWhatsApp}
              className="whatsapp-btn btn-cyan"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedir presupuesto
            </a>
          </div>

          <div className="servicio-video-col">
            <VideoSlider clips={clipsDisenoWeb} />
          </div>
        </div>

        <div className="servicio-bloque">
          <div className="servicio-video-col servicio-video-col-left">
            <VideoSlider clips={clipsImpresion3D} />
          </div>

          <div className="servicio-texto">
            <h2 className="servicio-titulo color-pink">
              Impresión 3D profesional
            </h2>
            <p className="servicio-descripcion">
              La impresión 3D permite crear piezas únicas que combinan diseño
              moderno, practicidad y materiales sustentables. Trabajamos con PLA
              ecológico, un material liviano, resistente y seguro, ideal para
              productos funcionales y decorativos.
            </p>
            <p className="servicio-descripcion">
              Realizamos desde juegos didácticos, soportes, bandejas, macetas y
              accesorios, hasta objetos personalizados para tu hogar o
              emprendimiento. Cada pieza puede adaptarse en color, tamaño,
              nombres y detalles especiales, logrando resultados realmente
              únicos.
            </p>
            <p className="servicio-descripcion">
              Es una excelente opción para regalos personalizados, prototipos,
              reposiciones de piezas pequeñas, sets completos (como baño, mate o
              escritorio) o productos que querés ofrecer en tu marca.
            </p>
            <a
              href={linkWhatsApp}
              className="whatsapp-btn btn-pink"
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar impresión 3D
            </a>
          </div>
        </div>
      </section>

        {/* SECCIÓN DE PRODUCTOS */}
      <Productos3D
        addToCart={(product) => {
          setCart(prev => {
            const exists = prev.find(item => item.id === product.id);
            if (exists) {
              return prev.map(item => item.id === product.id 
                ? { ...item, quantity: item.quantity + 1 } 
                : item
              );
            }
            return [...prev, { ...product, quantity: 1 }];
          });
        }} 
        getProductsByCategory={getProductsByCategory} 
      />
      
      {/* FOOTER (Contacto y Redes) */}
      <Footer />

    </div> // Cierra <div className="page">
  ); // Cierra el return
} // Cierra la función App

export default App;