// store config

import { configureStore } from "@reduxjs/toolkit";
import UiSlice from "@/app/redux/features/UiSlice";

export const store = configureStore({
    reducer : {
        uiSlice : UiSlice,
    }
})