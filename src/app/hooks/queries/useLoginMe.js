import { useQuery } from "@tanstack/react-query";
import { userLogin } from "@/app/services/privateServices.js/userServices";

export const userLoginMe = ()=>{
    return useQuery({
        queryKey:["User"],
        queryFn:userLogin,
        refetchOnWindowFocus:false,
        retry:false,
    })
};