import { publicRequest } from "@/app/lib/axios";



export const getPublicArticles = async ({page,qty,cat,search})=>{
    try {
        const response = await publicRequest.get("/articles",{
            params:{
                page : page,
                qty  : qty,
                cat : cat,
                search : search
            }
        });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};