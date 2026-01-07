import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Cart, CartItems, CartReq } from "../../features/cart/CartType";
import API from "../../services/api";
import { createAppAsyncThunk } from "../createAppAsyncThunk";
import { getErrorMessage } from "../../utils/thunkErrorMsg";
import { getFromStorage, saveToStorage } from "../../utils/storageLocal";

export const getCart = createAsyncThunk<Cart[]>('api/getcart', async (_, {rejectWithValue}) => {
    try{
        const response = await API.get('/cart')
        return response.data;
    }   
    catch(err) {
        return rejectWithValue(getErrorMessage(err))
    }
})


export const addToCart = createAppAsyncThunk<CartItems, CartReq>('api/addcart', async (cartReq, {getState, rejectWithValue}) => {
    const state = getState();
    const { auth } = state;

    if(!auth.token){
        const guestCart  = getFromStorage('guest_cart');
        
        const existCart =  guestCart.findIndex((item: CartReq) => item.productId === cartReq.productId)

        if(existCart !== -1){  
            guestCart[existCart].quantity += cartReq.quantity;
        }else{
            guestCart.push(cartReq)
        }
        saveToStorage<CartReq[]>('guest_cart', guestCart)

        try {
            const res = await API.post("/cart/guestcart", {
                items: guestCart
            });

        return { cartItems: res.data.cartItems };

      } catch (err) {

        return rejectWithValue(getErrorMessage(err));

      }

    }

    try{
        const response = await API.post('/cart', cartReq, {meta: { requiresAuth: true }})
        return response.data;
    }   
    catch(err) {
        return rejectWithValue(getErrorMessage(err))
    }
    
})

export const fetchCart = createAppAsyncThunk<CartItems>("api/fetchguestcart", async (_, {getState, rejectWithValue}) => {
    const state = getState();
    const { auth } = state;
    if(!auth.token){
        try{
            const guestCart = getFromStorage('guest_cart');
            if(guestCart.length === 0){
                return {cartItems: []}
            }
            const reponse = await API.post('/cart/guestcart', {items: guestCart})

            return {cartItems: reponse.data.cartItems}

        }catch(err) {
            return rejectWithValue(getErrorMessage(err))
        }
    }

     try{
        const response = await API.get('/cart')
        return response.data;
    }   
    catch(err) {
        return rejectWithValue(getErrorMessage(err))
    }
    
})