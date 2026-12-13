
import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({

  name: "cart",

  initialState: [],

  reducers: {

    // Add product
    addToCart: (state, action) => {

      const existingItem = state.find(
        item => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1
        });
      }

    },

    // Increase quantity
    incrementQuantity: (state, action) => {

      const item = state.find(
        item => item.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }

    },

    // Decrease quantity
    decrementQuantity: (state, action) => {

      const item = state.find(
        item => item.id === action.payload
      );

      if (item) {

        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          return state.filter(
            product => product.id !== action.payload
          );
        }

      }

    },

    // Remove product
    removeFromCart: (state, action) => {

      return state.filter(
        item => item.id !== action.payload
      );

    },

    // Clear entire cart
    clearCart: () => []

  }

});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart
} = CartSlice.actions;

export default CartSlice.reducer;
