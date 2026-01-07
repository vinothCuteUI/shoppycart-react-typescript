import { createSlice } from "@reduxjs/toolkit";
import type { Product, ProductItemDetail } from "../../features/products/ProductType";
import { getProductDetails, getProducts } from "./productApi";

type ProductState = {
    products: Product[];
    productDetail: ProductItemDetail | null;
    loading: boolean;
    error: string | null
}

const initialState: ProductState = {
    products: [],
    productDetail: null,
    loading: false,
    error: null
}

const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers:{

    },
    extraReducers: (builder) => {
        builder
        .addCase(getProducts.pending, (state) => {
            state.loading = true;
            state.error = null
        })
        .addCase(getProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload
        })
        .addCase(getProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string
        })
        .addCase(getProductDetails.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.productDetail = null;
        })
        .addCase(getProductDetails.fulfilled, (state, action) => {
            state.loading = false;
            state.productDetail = action.payload
        })
        .addCase(getProductDetails.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string
        })
    }
})

export default productSlice.reducer