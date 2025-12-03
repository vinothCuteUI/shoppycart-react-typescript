import { createSlice } from "@reduxjs/toolkit";
import type { User } from "../../features/user/UserType";

type UserState = {
    user: User | null;
    isLogged: boolean;
}

const initialState: UserState = {
    user: null,
    isLogged: false,
} 

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers:{
        
    }
})

export default userSlice.reducer