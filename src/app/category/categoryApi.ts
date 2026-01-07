import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../services/api";
import type { FilterItem } from "../../features/filters/FilterType";


export const getCategories = createAsyncThunk<FilterItem[]>('category/getCategories',  async (_, {rejectWithValue}) => {
    try{
        const response = await API.get('/category')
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