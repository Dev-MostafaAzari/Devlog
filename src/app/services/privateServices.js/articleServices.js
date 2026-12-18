import { privateRequest } from "../../lib/axios";


export const createArticle = async ({title,state,description,category,content,image})=>{
    const formData = new FormData();
    formData.append("title",title);
    formData.append("state",state);
    formData.append("description",description),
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
        throw error.response.data;
    } 
};


export const myArticles = async ({page,accessToken})=>{
    try {
        const response = await privateRequest.get(`articles/me/myArticles?page=${page}`,{headers:{Cookie:`accessToken=${accessToken}`}});
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
}