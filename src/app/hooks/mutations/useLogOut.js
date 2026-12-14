import { useMutation } from "@tanstack/react-query";
import { userLogOut } from "@/app/services/privateServices.js/userServices";


export const LogOutUser = ()=>{
    return useMutation({
        mutationFn:userLogOut,
        onSuccess:()=>{
            console.log("use loged out")
        },
        onError:(error)=>{
            console.log("error:",error)
        }
    })
}