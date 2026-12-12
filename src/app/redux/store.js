// store config

import { configureStore } from "@reduxjs/toolkit";
import UiSlice from "@/app/redux/features/UiSlice";
import ArticleSlice from "@/app/redux/features/ArticleSlice";

export const store = configureStore({
    reducer : {
        uiSlice : UiSlice,
        articleSlice : ArticleSlice,
    }
})