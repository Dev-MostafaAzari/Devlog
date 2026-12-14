import { queryOptions } from "@tanstack/react-query";
import { myArticles } from "@/app/services/privateServices.js/articleServices";

export const MyArticles = ({page,accessToken})=>{
    console.log(page,accessToken);
    return queryOptions({
        queryKey: ["MyArticles",page],
        queryFn : () => myArticles({page,accessToken}),
        retry : 1,
    })
}