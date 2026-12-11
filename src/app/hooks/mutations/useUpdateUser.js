import { useMutation } from "@tanstack/react-query";
import { updateUser } from "@/app/services/userServices";



export const UpdateUser = ()=>{
    return useMutation({
        mutationFn : updateUser,
        onSuccess : ()=>{
            console.log("user update success");
        },
        onError : (error)=>{
            console.log("error",error);
        }
    })
}