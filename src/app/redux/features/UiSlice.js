import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    mobileSidebar : false,
    ProfileEdit : false,
    innerCatStatus : false
};


const UiSlice = createSlice({
    name : "uiSlice",
    initialState,
    reducers : {
        CloseMobileSidebar : (state)=>{
            state.mobileSidebar = false;
        },
        OpenMobileSidebar : (state)=>{
            state.mobileSidebar = true;
        },
        CloseProfileEdit:(state)=>{
            state.ProfileEdit = false;
        },
        OpenProfileEdit:(state)=>{
            state.ProfileEdit = true;
        },
        innerCatToggle:(state)=>{
            state.innerCatStatus = !state.innerCatStatus;
        }
    },
});




export default UiSlice.reducer;
export const {CloseMobileSidebar ,OpenMobileSidebar ,CloseProfileEdit ,OpenProfileEdit,innerCatToggle} = UiSlice.actions;
