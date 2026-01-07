import { createAsyncThunk } from "@reduxjs/toolkit";
import type { User } from "../../features/user/UserType";
import API from "../../services/api";

type UserLoginState = {
    token: string;
    user: User
}
type Data = {email: string, password: string}

export const login = createAsyncThunk<UserLoginState, Data>('api/login', async (logData, {rejectWithValue}) => {
    try{
        const response = await API.post('/auth/login', logData)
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

export const validateToken = createAsyncThunk<User>('api/validateuser', async (_, {rejectWithValue}) => {
    try{
        const response = await API.get('/auth/current-user')
        console.log(response)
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