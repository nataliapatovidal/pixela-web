import React, { useState, useEffect } from "react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import "./App.css";

// IMPORTANTE: Los componentes y datos se quedan como imports normales
import Productos3D from "./components/Productos3D.jsx";
import { productos } from "./data/productos.js";
import Cart from "./components/Cart";
import Footer from "./components/Footer.jsx";

// Para multimedia en la carpeta 'public', usamos rutas de texto directas
const logo = "/assets/logo-pixela.png";

const inicio1 = "/assets/inicio/1.mp4";
const inicio2 = "/assets/inicio/2.mp4";
const inicio4 = "/assets/inicio/4.mp4";

const videoDg1 = "/assets/diseño-grafico-web/diseñando1.mp4";
const videoDg2 = "/assets/diseño-grafico-web/diseñando2.mp4";
const videoProg1 = "/assets/diseño-grafico-web/programando1.mp4";

const videoMaceta1 = "/assets/impresion-3d/maceta1.mp4";
const videoBano1 = "/assets/impresion-3d/baño1.mp4";

/* =============== */
/* BANNER PRINCIPAL */
/* =============== */

function BannerSlider() {
  const banners = [
    { 
      desktop: "/assets/banner1.jpg", 
      mobile: "/assets/CELULAR1-01.jpg", 
      alt: "Diseño que comunica. Imagen que inspira." 
    },
    { 
      desktop: "/assets/banner2.jpg", 
      mobile: "/assets/CELULAR2-01.jpg", 
      alt: "Logos, flyers y contenido para redes." 
    },
    { 
      desktop: "/assets/banner3.jpg", 
      mobile: "/assets/CELULAR3-01.jpg", 
      alt: "Todo lo que imaginás, lo imprimimos." 
    },
  ];

  const [current, setCurrent] = useState(0);

  // Función para cambiar de slide manualmente
  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  };

  // Efecto para el movimiento automático
  useEffect(() => {
    const id = setInterval(nextSlide, 5000); // Se mueve cada 5 segundos
    return () => clearInterval(id); // Limpia el intervalo si el usuario cambia de slide o cierra
  }, [current]); // Al poner [current] aquí, el timer se reinicia cada vez que cambias de foto

  return (
    <section className="banner-slider">
      {/* FLECHAS DE NAVEGACIÓN */}
      <button className="banner-nav prev" onClick={prevSlide}>&#10094;</button>
      <button className="banner-nav next" onClick={nextSlide}>&#10095;</button>

      {banners.map((b, i) => (
        <picture
          key={i}
          className={`banner-slide ${i === current ? "active" : ""}`}
        >
          <source 
            media="(max-width: 768px)" 
            srcSet={b.mobile} 
          />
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
            onClick={() => setCurrent(i)} // Ahora los puntitos también funcionan al tacto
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

  const clipsInicio = [inicio1, inicio2, inicio4];
  const clipsDisenoWeb = [videoDg1, videoDg2, videoProg1];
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
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const getCartCount = () => cart.reduce((total, item) => total + item.quantity, 0);

  const handleCheckoutWhatsApp = () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let message = "¡Hola Pixela 3D! 👋\n\nEstoy interesado/a en los siguientes productos:\n\n";
    cart.forEach(item => {
      message += `🛍️ *${item.name}*\n Cantidad: ${item.quantity}\n Subtotal: $${item.price * item.quantity}\n\n`;
    });
    message += `💰 *TOTAL: $${total}*\n\n¡Quedo atento/a a tu respuesta!`;
    window.open(`https://wa.me/5493855161889?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleCheckoutUala = () => setShowUalaForm(true);

  const confirmUalaPayment = () => {
    if (!customerData.name || !customerData.email) {
      alert("Por favor completa tus datos para el envío");
      return;
    }
    setShowUalaForm(false);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const description = `Pedido de ${customerData.name}`;
    // RECUERDA CAMBIAR TU_USUARIO_UALA
    const ualaLink = `https://ua.la/TU_USUARIO_UALA?amount=${total * 100}&description=${encodeURIComponent(description)}`;
    window.open(ualaLink, '_blank');
  };

  const getProductsByCategory = (category) => productos.filter(product => product.category === category);

  return (
    <div className="page">
      <header className="main-header">
        <div className="top-bar">
          <span className="header-icon">🔍</span>
          <img src={logo} alt="Pixela 3D" className="header-logo" />
          <div className="top-icons">
            <span className="header-icon">👤</span>
            <div className="cart-icon-container" onClick={() => setIsCartOpen(true)}>
              <span className="header-icon">🛒</span>
              {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}
            </div>
          </div>
        </div>

        <nav className="main-nav">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <div className="nav-productos" onMouseEnter={() => setProductosOpen(true)} onMouseLeave={() => setProductosOpen(false)}>
            <a href="#productos-3d" className="nav-productos-trigger" onClick={(e) => {
                e.preventDefault();
                setProductosOpen((prev) => !prev);
                document.getElementById("productos-3d")?.scrollIntoView({ behavior: "smooth" });
              }}>Productos</a>
            <div className={`dropdown-menu ${productosOpen ? "open" : ""}`}>
              <a href="#juegos-didacticos" onClick={() => setProductosOpen(false)}>Juegos didácticos</a>
              <a href="#macetas-deco" onClick={() => setProductosOpen(false)}>Macetas y Deco</a>
              <a href="#bano-aromas" onClick={() => setProductosOpen(false)}>Baño y Aromas</a>
              <a href="#oficina-tecnologia" onClick={() => setProductosOpen(false)}>Oficina y Tecnología</a>
              <a href="#varios-especiales" onClick={() => setProductosOpen(false)}>Varios / Especiales</a>
            </div>
          </div>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <Cart cart={cart} isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onUpdateQuantity={updateQuantity} onRemoveItem={removeFromCart} onCheckoutWhatsApp={handleCheckoutWhatsApp} onCheckoutUala={handleCheckoutUala} />

      {showUalaForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>📦 Datos para el envío</h3>
            <input type="text" placeholder="Nombre completo" value={customerData.name} onChange={(e) => setCustomerData({...customerData, name: e.target.value})} />
            <input type="email" placeholder="Email" value={customerData.email} onChange={(e) => setCustomerData({...customerData, email: e.target.value})} />
            <button className="btn-primary" onClick={confirmUalaPayment}>Pagar</button>
            <button className="btn-secondary" onClick={() => setShowUalaForm(false)}>Cancelar</button>
          </div>
        </div>
      )}

      <BannerSlider />

      <section id="inicio" className="inicio-section">
        <div className="inicio-bloque">
          <div className="servicio-video-col servicio-video-col-left">
            <VideoSlider clips={clipsInicio} />
          </div>
          <div className="inicio-texto">
            <h2 className="titulo-multicolor">TRANSFORMAMOS <span className="color-cyan">TUS IDEAS</span> EN <span className="color-yellow">PIEZAS ÚNICAS</span></h2>
            <p className="intro-text">Pixela nace de la unión entre el diseño, el código y la impresión 3D.</p>
          </div>
        </div>
      </section>

      <section className="pagina2-servicios" id="servicios">
        <div className="servicio-bloque">
          <div className="servicio-texto">
            <h2 className="servicio-titulo color-cyan">Diseño gráfico & desarrollo web</h2>
            <p className="servicio-descripcion">Creamos identidades visuales y sitios pensados para el crecimiento real de tu marca.</p>
            <a href={linkWhatsApp} className="whatsapp-btn btn-cyan" target="_blank" rel="noopener noreferrer">Pedir presupuesto</a>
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
            <h2 className="servicio-titulo color-pink">Impresión 3D profesional</h2>
            <p className="servicio-descripcion">Trabajamos con PLA ecológico para crear productos funcionales y decorativos.</p>
            <a href={linkWhatsApp} className="whatsapp-btn btn-pink" target="_blank" rel="noopener noreferrer">Consultar impresión 3D</a>
          </div>
        </div>
      </section>

      <Productos3D addToCart={(p) => {
          setCart(prev => {
            const exists = prev.find(item => item.id === p.id);
            if (exists) return prev.map(item => item.id === p.id ? { ...item, quantity: item.quantity + 1 } : item);
            return [...prev, { ...p, quantity: 1 }];
          });
        }} getProductsByCategory={getProductsByCategory} />
      
      <Footer />
    </div>
  );
}

export default App;