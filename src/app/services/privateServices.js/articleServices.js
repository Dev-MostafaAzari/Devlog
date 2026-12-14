import { privateRequest , publicRequest } from "../../lib/axios";


export const createArticle = async ({title,state,category,content,image})=>{
    const formData = new FormData();
    formData.append("title",title);
    formData.append("state",state);
    formData.append("category",category);
    formData.append("image",image);
    formData.append("content",content);
    try {
        const response = await privateRequest.post(`articles/me/article/create`,formData);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};


export const dashboardData = async ()=>{
    try {
        const response = await privateRequest.get("articles/me/dashboard");
        return response.data;
    } catch (error) {
        throw error.response.data
    } 
};