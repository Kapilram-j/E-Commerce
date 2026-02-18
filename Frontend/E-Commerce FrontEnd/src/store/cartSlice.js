import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    loadCart(state, action) {
      const userId = action.payload;
      state.items = JSON.parse(localStorage.getItem(`cart_${userId}`)) || [];
    },

    addItem(state, action) {
      const { userId, size, ...product } = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === product.id && item.size === size,
      );
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        state.items.push({ ...product, qty: 1, size: size });
      }
      localStorage.setItem(`cart_${userId}`, JSON.stringify(state.items));
      alert("Product Added To Cart");
    },
    removeItem(state, action) {
      const { id, userId, size } = action.payload;
      state.items = state.items.filter(
        (item) => !(item.id == id && item.size == size),
      );
      localStorage.setItem(`cart_${userId}`, JSON.stringify(state.items));
    },
    clearCart(state, action) {
      const userId = action.payload;
      state.items = [];
      localStorage.removeItem(`cart_${userId}`);
    },
    increaseQty(state, action) {
      const { id, userId, size } = action.payload;
      console.log(size);

      let item = state.items.find((item) => item.id == id && item.size == size);
      if (item) {
        item.qty += 1;
      }
      localStorage.setItem(`cart_${userId}`, JSON.stringify(state.items));
    },
    decreaseQty(state, action) {
      const { id, userId, size } = action.payload;
      let item = state.items.find((item) => item.id == id && item.size == size);
      if (item && item.qty > 1) {
        item.qty -= 1;
      }
      localStorage.setItem(`cart_${userId}`, JSON.stringify(state.items));
    },
  },
});

export default cartSlice.reducer;

export const {
  loadCart,
  addItem,
  removeItem,
  clearCart,
  increaseQty,
  decreaseQty,
} = cartSlice.actions;
