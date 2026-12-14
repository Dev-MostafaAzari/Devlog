import { useMutation } from "@tanstack/react-query";
import { userRegister } from "@/app/services/privateServices.js/userServices";


export const RegisterUser = ()=>{
    return useMutation({
        mutationFn : userRegister,
        onSuccess:()=>{
            console.log("register success")
        },
        onError:(error)=>{
            console.log("error",error)
        }
    })
};