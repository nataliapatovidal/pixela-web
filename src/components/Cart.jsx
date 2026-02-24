import React from "react";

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

export default Cart;