import { useMutation } from "@tanstack/react-query";
import { createArticle } from "@/app/services/privateServices.js/articleServices";


export const CreatArticle = ()=>{
    return useMutation({
        mutationFn: createArticle,
        onSuccess:()=>{
            console.log("Article Created");
        },
        onError: (error)=>{
            console.log("error:",error);
        }
    })
};