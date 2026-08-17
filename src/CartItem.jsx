import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);

  // Parse string cost like "$15" into a numeric value
  const parseCost = (costStr) => {
    if (typeof costStr === 'number') return costStr;
    if (!costStr) return 0;
    return parseFloat(costStr.toString().replace('$', '')) || 0;
  };

  // Calculate total amount for all products in cart
  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => {
      return total + parseCost(item.cost) * item.quantity;
    }, 0).toFixed(2);
  };

  // Calculate total count of items in cart
  const calculateTotalQuantity = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Calculate total cost for a specific plant type
  const calculateTotalCost = (item) => {
    return (parseCost(item.cost) * item.quantity).toFixed(2);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = (e) => {
    if (e) e.preventDefault();
    setCheckoutModalOpen(true);
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Shopping Cart</h2>
        <div className="cart-summary-badge">
          <span>Total Items: <strong>{calculateTotalQuantity()}</strong></span>
          <span className="cart-total-amount">Total Cost: <strong>${calculateTotalAmount()}</strong></span>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart-view">
          <div className="empty-cart-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Explore our vibrant collection of house plants and bring nature into your home!</p>
          <button className="continue-shopping-btn" onClick={onContinueShopping}>
            Browse Plants
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items-list">
            {cart.map((item) => (
              <div className="cart-item-card" key={item.name}>
                <img className="cart-item-image" src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-description">{item.description}</p>
                  <div className="cart-item-price-info">
                    <span className="unit-cost">Unit Cost: {item.cost}</span>
                    <span className="subtotal-cost">Subtotal: <strong>${calculateTotalCost(item)}</strong></span>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn decrease"
                      onClick={() => handleDecrement(item)}
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button 
                      className="quantity-btn increase"
                      onClick={() => handleIncrement(item)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button 
                    className="delete-item-btn"
                    onClick={() => handleRemove(item)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <button className="continue-shopping-btn" onClick={onContinueShopping}>
              ← Continue Shopping
            </button>
            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout (${calculateTotalAmount()})
            </button>
          </div>
        </div>
      )}

      {checkoutModalOpen && (
        <div className="modal-overlay" onClick={() => setCheckoutModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">🪴</div>
            <h3>Thank You for Shopping!</h3>
            <p>Checkout functionality will be added soon. Your order total is <strong>${calculateTotalAmount()}</strong>.</p>
            <button className="modal-close-btn" onClick={() => setCheckoutModalOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartItem;
