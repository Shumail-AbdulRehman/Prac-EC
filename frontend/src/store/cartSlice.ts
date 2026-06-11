import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {ItemDetails} from '../constants/types';

export type CartItem = {
  product: ItemDetails;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  lastOrderTotal: number;
};

const initialState: CartState = {
  items: [],
  lastOrderTotal: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<ItemDetails>) => {
      const existingItem = state.items.find(
        item => item.product._id === action.payload._id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
        return;
      }

      state.items.push({
        product: action.payload,
        quantity: 1,
      });
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.product._id !== action.payload);
    },
    increaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find(cartItem => cartItem.product._id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find(cartItem => cartItem.product._id === action.payload);
      if (!item) {
        return;
      }

      if (item.quantity === 1) {
        state.items = state.items.filter(cartItem => cartItem.product._id !== action.payload);
        return;
      }

      item.quantity -= 1;
    },
    clearCart: state => {
      state.items = [];
    },
    completeCashOrder: state => {
      state.lastOrderTotal = state.items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
      );
      state.items = [];
    },
  },
});

export const {
  addToCart,
  clearCart,
  completeCashOrder,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} = cartSlice.actions;

export default cartSlice.reducer;
