
import React from "react";
import "./Cart.css";

import { useSelector, useDispatch } from "react-redux";

import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart
} from "./CartSlice";

function Cart() {

  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart);

  // Total quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      

      <h3>Total Items: {totalItems}</h3>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty 🛒</h2>
          <p>Add some products to continue shopping.</p>
        </div>

      ) : (

        cartItems.map(item => (

          <div className="cart-card" key={item.id}>

            <img
              src={item.image}
              alt={item.name}
            />

            <div className="cart-details">

              <h2>{item.name}</h2>

              <h3>₹{item.price}</h3>

              <p>{item.weight}</p>

              <div className="cart-quantity">

                <button
                  type="button"
                  onClick={() =>
                    dispatch(decrementQuantity(item.id))
                  }
                >
                  −
                </button>

                <span>{item.quantity}</span>

                <button
                  type="button"
                  onClick={() =>
                    dispatch(incrementQuantity(item.id))
                  }
                >
                  +
                </button>

              </div>

              <h3>
                Subtotal: ₹{item.price * item.quantity}
              </h3>

              <button
                type="button"
                className="remove-btn"
                onClick={() =>
                  dispatch(removeFromCart(item.id))
                }
              >
                Remove
              </button>

            </div>

          </div>

        ))

      )}

      <div className="cart-total">
        <h2>Total Amount: ₹{totalPrice}</h2>
      </div>

    </div>
  );
}

export default Cart;
