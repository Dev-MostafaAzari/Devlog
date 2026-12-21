import { queryOptions } from "@tanstack/react-query";
import { getPublicArticles } from "@/app/services/publicServices.js/articleServices";


export const allArticles = ({page,qty,cat,title})=>{
    return queryOptions({
        queryKey : ["AllArticles",page,cat,title],
        queryFn : ()=> getPublicArticles({page,qty,cat,title}),
        retry : 1,
        staleTime: 60000,
    })
}