import { createSlice } from "@reduxjs/toolkit";
import type { Cart, CartReq } from "../../features/cart/CartType"
import { addToCart, fetchCart, getCart } from "./cartApi";


type CartState = {
    cart: Cart[];
    pendingItem: CartReq | null;
    loading: boolean;
    error: string | null
}
const initialState: CartState = {
    cart: [],
    pendingItem:null,
    loading: false,
    error: null
}



const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        setPendingCartItem: (state, action) => {
            state.pendingItem = action.payload;
        },
        clearPendingCartItem: (state) => {
            state.pendingItem = null;
        }
    },
    extraReducers:(builder) => {
        builder
        .addCase(fetchCart.rejected, (state, action) => {
            state.loading = true;
            state.error = action.payload as string;
            state.cart = []
        })
        .addCase(fetchCart.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.cart = []
        })
        .addCase(fetchCart.fulfilled, (state, action) => {
            state.loading = false;
            state.cart = action.payload.cartItems
        })
        .addCase(getCart.rejected, (state, action) => {
            state.loading = true;
            state.error = action.payload as string;
            state.cart = []
        })
        .addCase(addToCart.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.cart = []
        })
        .addCase(addToCart.fulfilled, (state, action) => {
            state.loading = false;
            state.cart = action.payload.cartItems
        })
        .addCase(addToCart.rejected, (state, action) => {
            state.loading = true;
            state.error = action.payload as string;
            state.cart = []
        })
    }
})

export const {setPendingCartItem, clearPendingCartItem} = cartSlice.actions;
export default cartSlice.reducer;