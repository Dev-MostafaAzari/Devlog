
import { privateRequest } from "@/app/lib/axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLogedIn : false,
    data : null,
    loading : false,
    loading2 : false,
    error : false,
    error2 : false,
    errorMessage : null,
    errorMessage2 : null,
};

const loginUser = createAsyncThunk("login/loginUser", async (_,{rejectWithValue})=>{
    try {
        const response = await privateRequest.get(`users/me`);
        
        return response.data;
        
    } catch (error) {
        const errorMessage = error.message;
        console.log("err", errorMessage);
        return rejectWithValue(errorMessage);
    }
});

const LoginUserWithPass = createAsyncThunk("login/LoginUserWithPass",async ({mobile,password},{rejectWithValue})=>{
    try {
        const response = await privateRequest.post(`users/login`,{mobile : mobile , password : password});
        return response.data;
    } catch (error) {
        if(error.status == 429)
        {
            return rejectWithValue(error.response.data.message)
        }
        console.log(error.response.data)
        const errorMessage = error.response.data;
        return rejectWithValue(errorMessage);
    }
});

const LogoutUser = createAsyncThunk("login/logoutUser",async(_,{rejectWithValue})=>{
    try {
        const response = await privateRequest.post(`users/me/logout`);
        return response.data;
    } catch (error) {
        const ErrorMessage = error.response.data;
        console.log(error.response)
        return rejectWithValue(ErrorMessage);
    }
});


const LoginSlice = createSlice({
    name : "login",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(loginUser.pending , (state)=>{
            state.loading = true;
        }),
        builder.addCase(loginUser.fulfilled , (state,action)=>{
            state.loading = false;
            state.data = action.payload;
            state.isLogedIn = true;
        }),
        builder.addCase(loginUser.rejected , (state,action)=>{
            state.error = true;
            state.errorMessage = action.payload;
            state.isLogedIn = false;
            state.loading = false;
        }),
        builder.addCase(LoginUserWithPass.pending , (state)=>{
            state.loading2 = true;
            state.error2 = false;
            state.errorMessage2 = null;
        }),
        builder.addCase(LoginUserWithPass.fulfilled , (state,action)=>{
            state.loading2 = false;
            state.isLogedIn = true;
            state.data = action.payload;
        }),
        builder.addCase(LoginUserWithPass.rejected , (state,action)=>{
            state.loading2 = false;
            state.error2 = true;
            state.errorMessage2 = action.payload;
            state.isLogedIn = false;
        }),
        builder.addCase(LogoutUser.pending,(state)=>{
            state.loading = true;
        }),
        builder.addCase(LogoutUser.fulfilled , (state)=>{
            state.loading = false;
            state.isLogedIn = false;
            state.data = null;
        }),
        builder.addCase(LogoutUser.rejected, (state,action)=>{
            console.log(action.payload);
        })
    }
});



export default LoginSlice.reducer;
export {loginUser,LoginUserWithPass,LogoutUser};