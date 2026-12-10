// store config

import { configureStore } from "@reduxjs/toolkit";
import UiSlice from "@/app/redux/features/UiSlice";
import ArticleSlice from "@/app/redux/features/ArticleSlice";
import UserSlice from "@/app/redux/features/UserSlice";

export const store = configureStore({
    reducer : {
        uiSlice : UiSlice,
        articleSlice : ArticleSlice,
        userSlice : UserSlice,
    }
})