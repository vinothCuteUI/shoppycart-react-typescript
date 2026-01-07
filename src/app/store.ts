import { configureStore } from "@reduxjs/toolkit";
import userReducer from './user/userSlice'
import categoryReducer from './category/categorySlice'
import brandReducer from './brand/brandSlice'
import productReducer from './product/productSlice'
import cartReducer from './cart/cartSlice'

export const store = configureStore({
    reducer: {
        auth: userReducer,
        category: categoryReducer,
        brand: brandReducer,
        product: productReducer,
        cart: cartReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

