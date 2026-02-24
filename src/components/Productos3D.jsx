import React from "react";
import { productos } from "../data/productos"; // Corregido: con llaves

function Productos3D({ addToCart, getProductsByCategory }) {

  return (
    <section className="section" id="productos-3d">
        <h2 className="servicio-titulo color-cyan">Productos 3D</h2>

        <p className="intro-text">
          Nuestros productos están impresos en PLA de alta calidad y se pueden
          personalizar en color, tamaño, nombres o detalles especiales. Las
          personalizaciones tienen un costo adicional según el diseño.
        </p>

     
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
 );
}

export default Productos3D;