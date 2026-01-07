import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Product, ProductItemDetail } from "../../features/products/ProductType";
import API from "../../services/api";


type ProductParams = {
  category?: string;
  brand?: string;
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  orderBy?: string;
};

export const getProducts = createAsyncThunk<Product[], ProductParams>('api/getproducts', async (productParams, {rejectWithValue}) => {
    try{
        const cleanedParams: Record<string, string> = {};

        Object.entries(productParams).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== "") {
                cleanedParams[key] = String(value);
            }
        });
        const queryObj = new URLSearchParams(cleanedParams).toString();
        const response = await API.get(`/product?${queryObj}`);
        return response.data;
    }   
    catch(err: unknown) {
        let message = "Something went wrong";

        if (err && typeof err === "object" && "response" in err) {
            const axiosErr = err as { response?: { data?: { message?: string } } };
            message = axiosErr.response?.data?.message ?? message;
        }
        return rejectWithValue(message)
    }
})

export const getProductDetails = createAsyncThunk<ProductItemDetail, string | undefined>('api/getproductDetail', async (productId, {rejectWithValue}) => {
    try{
        if (!productId) throw new Error("Product ID missing");
        const response = await API.get(`/product/${productId}`);
        return response.data;
    }   
    catch(err: unknown) {
        let message = "Something went wrong";

        if (err && typeof err === "object" && "response" in err) {
            const axiosErr = err as { response?: { data?: { message?: string } } };
            message = axiosErr.response?.data?.message ?? message;
        }
        return rejectWithValue(message)
    }
})