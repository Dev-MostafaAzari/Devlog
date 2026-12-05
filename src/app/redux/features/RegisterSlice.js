import { privateRequest } from "@/app/lib/axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLoading : false,
    isRegistered : false,
    error : false,
    errorMessage : null
};

const RegisterUser = createAsyncThunk("register/RegisterUser",async ({name , mobile , password},{rejectWithValue})=>{
    try {
        const response = await privateRequest.post(`users/signIn`,{name:name,mobile:mobile,password:password});
        return response.data;
    } catch (error) {
        const errorMessage = error.response.data;
        if(error.status===409)
        {
            return rejectWithValue(errorMessage);
        }
        if(error.status == 429)
        {
            return rejectWithValue(error.response.data.message);
        }
        return rejectWithValue(error.code);
    }
});

const RegisterSlice = createSlice({
    name:"register",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(RegisterUser.pending , (state)=>{
            state.isLoading = true;
            state.error = false;
            state.errorMessage = null;
        }),
        builder.addCase(RegisterUser.fulfilled , (state)=>{
            state.isRegistered = true;
            state.error = false;
            state.isLoading = false;
        }),
        builder.addCase(RegisterUser.rejected, (state,action)=>{
            state.error = true;
            state.errorMessage = action.payload;
            state.isLoading = false;
        })
    }
})


export default RegisterSlice.reducer;
export {RegisterUser};