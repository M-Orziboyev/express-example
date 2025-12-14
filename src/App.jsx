import React, { useState, useEffect } from 'react';
import CartList from './components/CartList';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Listen for 'addToCart' event
  useEffect(() => {
    const handleAddToCart = (event) => {
      const product = event.detail;
      setCartItems(prevItems => {
        const existingItem = prevItems.find(item => item.id === product.id);
        if (existingItem) {
          // If item exists, you might want to increment quantity instead
          // For now, we'll just keep it simple and not add duplicates
          return prevItems;
        } else {
          return [...prevItems, { ...product, quantity: 1 }];
        }
      });
    };

    window.addEventListener('addToCart', handleAddToCart);

    return () => {
      window.removeEventListener('addToCart', handleAddToCart);
    };
  }, []);

  const handleRemoveFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      <CartList cartItems={cartItems} onRemove={handleRemoveFromCart} />
      <div className="cart-summary">
        <h3>Total Items: {cartItems.length}</h3>
        <h3>Total Price: ${calculateTotal()}</h3>
      </div>
    </div>
  );
}

export default App;
