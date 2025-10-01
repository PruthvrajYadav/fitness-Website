import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios"

const url = "https://blogbackend-lr56.onrender.com/api/blog"

export const getBlog = createAsyncThunk("blog/getBlog", async () => {
    try {
        const { data } = await axios.get(url)
        return data.data
    } catch (error) {
        return error.message;
    }
})

export const postBlog = createAsyncThunk("blog/createBlog", async (blog, { rejectWithValue }) => {
    try {
        const token = localStorage.getItem("token");
        if (!token) {
            // throw new Error("Authentication token is missing. Please log in again.");
        }
        const { data } = await axios.post(url,blog,{headers:{"auth-token":token} });
        return data.data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});


const blogSlice = createSlice({
    name: "blog",
    initialState: {
        data: [],
        isLoading: false,
        ErrorMessage: ""
    },
    extraReducers: (builder) => {
        builder.addCase(getBlog.pending, (state, { payload }) => {
            state.isLoading = true
        })

        builder.addCase(getBlog.rejected, (state, { payload }) => {
            state.isLoading = false
            state.ErrorMessage = payload
        })
        builder.addCase(getBlog.fulfilled, (state, { payload }) => {
            state.isLoading = false
            state.ErrorMessage = ""
            state.data = payload
        })
        //!post
        builder.addCase(postBlog.pending, (state, { payload }) => {
            state.isLoading = true

        })
        builder.addCase(postBlog.rejected, (state, { payload }) => {
            state.isLoading = false;
            state.ErrorMessage = payload; // This will now contain the error message
        });

        builder.addCase(postBlog.fulfilled, (state, { payload }) => {
            state.isLoading = false
            state.ErrorMessage = ""
            state.data = state.data.concat(payload)
        })

    }
})

export default blogSlice.reducer