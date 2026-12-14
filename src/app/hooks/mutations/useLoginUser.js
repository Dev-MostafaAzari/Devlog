import { useMutation ,useQueryClient} from "@tanstack/react-query";
import { userLoginWithPass } from "@/app/services/privateServices.js/userServices";

export const loginUserWithPass = ()=>{
    
    return useMutation({
        mutationFn : userLoginWithPass,
        onSuccess:()=>{
            console.log("login success");
        },
        onError:(error)=>{
            console.log("login failed",error);
        }
    })
};