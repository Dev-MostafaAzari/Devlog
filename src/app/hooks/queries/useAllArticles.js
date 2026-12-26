import { queryOptions } from "@tanstack/react-query";
import { getPublicArticles } from "@/app/services/publicServices.js/articleServices";


export const allArticles = ({page,qty,cat,search})=>{
    return queryOptions({
        queryKey : ["AllArticles",page,cat,search],
        queryFn : ()=> getPublicArticles({page,qty,cat,search}),
        retry : 1,
        staleTime: 60000,
    })
}