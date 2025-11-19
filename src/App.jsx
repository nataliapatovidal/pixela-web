import React, { useState, useEffect } from "react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";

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

/* =============== */
/* COMPONENTE CARRITO */
/* =============== */

function Cart({ cart, isOpen, onClose, onUpdateQuantity, onRemoveItem, onCheckoutWhatsApp, onCheckoutUala }) {
  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="cart-overlay">
      <div className="cart-sidebar">
        <div className="cart-header">
          <h3>🛒 Tu Carrito</h3>
          <button className="cart-close" onClick={onClose}>×</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="cart-empty">Tu carrito está vacío</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p className="cart-item-price">${item.price}</p>
                </div>
                <div className="cart-item-controls">
                  <button 
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                  <button 
                    className="remove-btn"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <strong>Total: ${total}</strong>
            </div>
            <div className="checkout-options">
              <button className="checkout-btn btn-pink" onClick={onCheckoutWhatsApp}>
                Consultar por WhatsApp
              </button>
              <button className="checkout-btn btn-cyan" onClick={onCheckoutUala}>
                Pagar todo el carrito
              </button>
              <p className="checkout-note">
                <strong>¿Cómo prefieres comprar?</strong><br/>
                • <strong>WhatsApp:</strong> Para consultas y personalización<br/>
                • <strong>Pago directo:</strong> Compra rápida y segura
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =============== */
/* APP PRINCIPAL   */
/* =============== */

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

  // Base de datos de productos
  const productos = [
    // Juegos didácticos
    { 
      id: 1, 
      name: "Torre apilable Pixela", 
      price: 4500, 
      category: "juegos-didacticos", 
      description: "Juego de encastres y apilado para desarrollar motricidad fina y coordinación.",
      mercadoLibreUrl: "https://mercadolibre.com.ar/tu-producto-1"
    },
    { 
      id: 2, 
      name: "Tablero de formas", 
      price: 3800, 
      category: "juegos-didacticos", 
      description: "Base con figuras geométricas para clasificar, ordenar y aprender jugando.",
      mercadoLibreUrl: "https://mercadolibre.com.ar/tu-producto-2"
    },
    
    // Macetas y Deco Verde
    { 
      id: 3, 
      name: "Set de macetas con bandeja", 
      price: 5200, 
      category: "macetas-deco", 
      description: "Trío de macetas con bandeja incluida, ideal para suculentas y cactus.",
      mercadoLibreUrl: "https://mercadolibre.com.ar/tu-producto-3"
    },
    { 
      id: 4, 
      name: "Maceta protagonista XL", 
      price: 3200, 
      category: "macetas-deco", 
      description: "Maceta central para tu planta favorita, disponible en varios colores Pixela.",
      mercadoLibreUrl: "https://mercadolibre.com.ar/tu-producto-4"
    },
    
    // Baño y Aromas
    { 
      id: 5, 
      name: "Set de baño 4 piezas", 
      price: 6800, 
      category: "bano-aromas", 
      description: "Dispenser, porta cepillos, vaso y bandeja, impresos en PLA ecológico.",
      mercadoLibreUrl: "https://mercadolibre.com.ar/tu-producto-5"
    },
    { 
      id: 6, 
      name: "Bandeja para aromas", 
      price: 2800, 
      category: "bano-aromas", 
      description: "Bandeja organizadora para aromatizadores, cremas y pequeños accesorios.",
      mercadoLibreUrl: "https://mercadolibre.com.ar/tu-producto-6"
    },
    
    // Oficina y Tecnología
    { 
      id: 7, 
      name: "Soporte para celular", 
      price: 1800, 
      category: "oficina-tecnologia", 
      description: "Base estable con ángulo cómodo para trabajar, estudiar o ver contenido.",
      mercadoLibreUrl: "https://mercadolibre.com.ar/tu-producto-7"
    },
    { 
      id: 8, 
      name: "Organizador de escritorio", 
      price: 4200, 
      category: "oficina-tecnologia", 
      description: "Módulos combinables para lapiceras, notas, clips y accesorios pequeños.",
      mercadoLibreUrl: "https://mercadolibre.com.ar/tu-producto-8"
    },
    
    // Varios / Ediciones Especiales
    { 
      id: 9, 
      name: "Soporte para auriculares", 
      price: 2500, 
      category: "varios-especiales", 
      description: "Soporte decorativo para auriculares, perfecto para tu setup o escritorio.",
      mercadoLibreUrl: "https://mercadolibre.com.ar/tu-producto-9"
    },
    { 
      id: 10, 
      name: "Mini figuras 3D", 
      price: 1500, 
      category: "varios-especiales", 
      description: "Figuras coleccionables impresas en 3D, ideales para decorar estantes.",
      mercadoLibreUrl: "https://mercadolibre.com.ar/tu-producto-10"
    }
  ];

  // Funciones del carrito
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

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

      {/* PRODUCTOS 3D */}
      <section className="section" id="productos-3d">
        <h2 className="servicio-titulo color-cyan">Productos 3D</h2>

        <p className="intro-text">
          Nuestros productos están impresos en PLA de alta calidad y se pueden
          personalizar en color, tamaño, nombres o detalles especiales. Las
          personalizaciones tienen un costo adicional según el diseño.
        </p>

        {/* Juegos didácticos */}
        <div className="product-block" id="juegos-didacticos">
          <h3 className="cat-cyan">Juegos didácticos</h3>
          <div className="product-grid">
            {getProductsByCategory('juegos-didacticos').map(product => (
              <article key={product.id} className="product-card">
                <h4>{product.name}</h4>
                <p className="product-price">${product.price}</p>
                <p>{product.description}</p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Agregar al Carrito
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Macetas y Deco Verde */}
        <div className="product-block" id="macetas-deco">
          <h3 className="cat-pink">Macetas y Deco Verde</h3>
          <div className="product-grid">
            {getProductsByCategory('macetas-deco').map(product => (
              <article key={product.id} className="product-card">
                <h4>{product.name}</h4>
                <p className="product-price">${product.price}</p>
                <p>{product.description}</p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Agregar al Carrito
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Baño y Aromas */}
        <div className="product-block" id="bano-aromas">
          <h3 className="cat-black">Baño y Aromas</h3>
          <div className="product-grid">
            {getProductsByCategory('bano-aromas').map(product => (
              <article key={product.id} className="product-card">
                <h4>{product.name}</h4>
                <p className="product-price">${product.price}</p>
                <p>{product.description}</p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Agregar al Carrito
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Oficina y Tecnología */}
        <div className="product-block" id="oficina-tecnologia">
          <h3 className="cat-cyan">Oficina y Tecnología</h3>
          <div className="product-grid">
            {getProductsByCategory('oficina-tecnologia').map(product => (
              <article key={product.id} className="product-card">
                <h4>{product.name}</h4>
                <p className="product-price">${product.price}</p>
                <p>{product.description}</p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Agregar al Carrito
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Varios / Ediciones Especiales */}
        <div className="product-block" id="varios-especiales">
          <h3 className="cat-pink">Varios / Ediciones Especiales</h3>
          <div className="product-grid">
            {getProductsByCategory('varios-especiales').map(product => (
              <article key={product.id} className="product-card">
                <h4>{product.name}</h4>
                <p className="product-price">${product.price}</p>
                <p>{product.description}</p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Agregar al Carrito
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="section" id="contacto">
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
      </section>
    </div>
  );
}

export default App;
