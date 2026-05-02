"use client";
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQty, totalPrice, totalItems, clearCart } = useCart();

  return (
    <>
      <div className={`cart-backdrop ${isCartOpen ? 'active' : ''}`} onClick={() => setIsCartOpen(false)} />
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <div>
            <h2 className="cart-title">Your Bag </h2>
            {totalItems > 0 && <span className="cart-count-text">{totalItems} item{totalItems > 1 ? 's' : ''}</span>}
          </div>
          <button className="cart-close-btn" onClick={() => setIsCartOpen(false)} aria-label="Close cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon"></div>
              <p>Your bag is empty</p>
              <span>Add something beautiful to get started.</span>
              <button className="btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => setIsCartOpen(false)}>Continue Shopping</button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <span className="cart-item-price">{item.price}</span>
                    <div className="cart-item-controls">
                      <button className="qty-btn" onClick={() => updateQty(item.id, -1)}></button>
                      <span className="qty-value">{item.qty}</span>
                      <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total-row">
              <span>Subtotal</span>
              <span className="cart-total-price">{totalPrice.toFixed(2)}</span>
            </div>
            <p className="cart-shipping-note"> Free shipping on orders above 999</p>
            <a href="https://dishapublication.com/cart" target="_blank" rel="noopener noreferrer" className="btn-primary cart-checkout-btn">
              Checkout on DishaNXT 
            </a>
            <button className="cart-clear-btn" onClick={clearCart}>Clear bag</button>
          </div>
        )}
      </div>
    </>
  );
}