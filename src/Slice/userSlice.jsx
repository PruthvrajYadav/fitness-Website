import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const url = "https://blogbackend-lr56.onrender.com/api/user"


export const login = createAsyncThunk("user/login", async (user, { rejectWithValue }) => {
    try {
        const { data } = await axios.post(`${url}/login`, user);
        console.log("API Response:", data); // Log the entire response
        return data.data; // Confirm that this matches the structure of your backend response
    } catch (error) {
        // console.error("Login Error:", error.response || error.message);
        return rejectWithValue(error.response?.data?.message || error.message);
    }
});


export const register = createAsyncThunk("user/register", async (user) => {
    try {
        const { data } = await axios.post(url, user)
        return data.data
    } catch (error) {
        return error.message
    }
})
const userSlice = createSlice({
    name: "user",
    initialState: {
        data: [],
        isLoading: false,
        errorMessage: "",
        user: {}
    },
    reducers: {
        logout: (state, { payload }) => {
            localStorage.clear()
            state.user = {}
        }
    },
    extraReducers: (builder) => {
        builder.addCase(login.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(login.rejected, (state, { payload }) => {
            state.isLoading = false;
            state.errorMessage = payload || "Login failed. Please try again.";
        });

        builder.addCase(login.fulfilled, (state, { payload }) => {
            // console.log("Fulfilled Payload:", payload); // Debug payload
            state.isLoading = false;
            if (payload.token) {
                state.user.token = payload.token; // Ensure payload has token
                state.user.user = payload.user;  // Ensure payload has user object
                localStorage.setItem("token", payload.token);
            } else {
                state.errorMessage = "Invalid login response"
                state.user = {}

            }// Store token
        });
        ;


        builder.addCase(register.pending, (state, { payload }) => {
            state.isLoading = true

        })
        builder.addCase(register.rejected, (state, { payload }) => {
            state.isLoading = false
            state.errorMessage = payload
        })
        builder.addCase(register.fulfilled, (state, { payload }) => {
            state.isLoading = false
            state.errorMessage = ""
            state.data = state.data.concat(payload)
        })
    }
})

export const { logout } = userSlice.actions
export default userSlice.reducer