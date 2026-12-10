import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    mobileSidebar : false,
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
        }
    },
});




export default UiSlice.reducer;
export const {CloseMobileSidebar , OpenMobileSidebar} = UiSlice.actions;
