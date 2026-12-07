"use client";

import { QueryClient , QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import ReduxProvider from "./redux/provider";

export default function Providers({children}){
    const [queryClient] = useState(()=> new QueryClient());

    return (
        <ReduxProvider>
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </ReduxProvider>
    )
}