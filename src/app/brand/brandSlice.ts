import { createSlice } from "@reduxjs/toolkit";
import { getBrands } from "./brandApi";
import type { FilterItem } from "../../features/filters/FilterType";

interface brandState {
    brands: FilterItem[];
    loading: boolean;
    error: string | null
}

const initialState: brandState = {
    brands: [],
    loading: false,
    error: null
}

const brandSlice = createSlice({
    name: "brand",
    initialState,
    reducers: {
        
    },
    extraReducers: (builder) => {
        builder
        .addCase(getBrands.pending, (state) => {
            state.loading = true;
            state.error = null
        })
        .addCase(getBrands.fulfilled, (state, action) => {
            state.loading = false;
            state.brands = action.payload;
        })
        .addCase(getBrands.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        })    
    }
})



export default brandSlice.reducer

