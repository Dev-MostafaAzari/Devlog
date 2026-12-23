import { loginWithPass, privateRequest } from "../../lib/axios"



export const userLogin = async()=>{
    try {
        const response = await privateRequest.get(`users/me`);
        return response.data;
    }catch (error) {
        throw error.response.data;
    }
};


export const userLoginWithPass = async ({mobile,password})=>{
    try {
        const response = await loginWithPass.post(`users/login`,{mobile:mobile,password:password});
        return response.data;
    }catch (error) {
        if(error.status == 429)
        {
            throw error.response.data.message;
        }
        throw error.response.data;
    }
};

export const userLogOut = async()=>{
    try {
        const response = await privateRequest.post(`users/me/logout`);
        return response.data;
    }catch (error) {
        throw error.response.data;
    }
}

export const userRegister = async({name,mobile,password})=>{
    try {
        const response = await privateRequest.post(`users/signIn`,{name:name,mobile:mobile,password:password});
        return response.data;
    }catch (error) {
        if(error.status===409)
        {
            throw error.response.data
        }
        if(error.status == 429)
        {
            throw error.response.data.message
        }
    }
}


export const updateUser = async ({firstname,lastname,email,image,social_1,social_2,social_3})=>{
    const formData = new FormData();
    formData.append("firstname",firstname);
    formData.append("lastname",lastname);
    formData.append("email",email);
    formData.append("social_1",social_1);
    formData.append("social_2",social_2);
    formData.append("social_3",social_3);
    formData.append("image",image);
    try {
        const response = await privateRequest.put(`users/me/profile`,formData);
        return response.data
    } catch (error) {
        throw error.response.data
    }
};