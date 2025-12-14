import React from 'react';
import CartItem from './CartItem';
import './CartList.css';

const CartList = ({ cartItems, onRemove }) => {
  return (
    <div className="cart-list">
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map(item => (
          <CartItem key={item.id} item={item} onRemove={onRemove} />
        ))
      )}
    </div>
  );
};

export default CartList;
