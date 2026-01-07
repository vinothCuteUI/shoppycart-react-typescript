import { createSlice } from "@reduxjs/toolkit";
import type { User } from "../../features/user/UserType";
import { login } from "./userApi";

type UserState = {
    token: string | null;
    user: User | null;
    isLogged: boolean;
    loading: boolean;
    error:string | null;
}

const storedUser  = localStorage.getItem('user');
const initialState: UserState = {
    token: localStorage.getItem('token'),
    user: storedUser  ? JSON.parse(storedUser) : null,
    isLogged: false,
    loading: false,
    error: null
} 

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers:{
        setUser(state, action){
            localStorage.setItem('user', JSON.stringify(action.payload))
            state.user = action.payload;
        },
        setToken(state, action){
            localStorage.setItem('token', JSON.stringify(action.payload))
            state.token = action.payload;
        }
    },
    extraReducers:(builder) => {
        builder
        .addCase(login.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(login.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload.user;
            state.token = action.payload.token;
            localStorage.setItem('user', JSON.stringify(action.payload.user))
            localStorage.setItem('token', JSON.stringify(action.payload.token))
        })
        .addCase(login.rejected, (state, action) => {
            state.loading = false;
            state.user = null;
            state.error = action.payload as string;
        })
    }
})
export const { setToken, setUser } = userSlice.actions;
export default userSlice.reducer