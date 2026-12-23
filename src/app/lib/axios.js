import axios from "axios";

//axios instances

//user login with pass instance
const loginWithPass = axios.create({
    baseURL : process.env.NEXT_PUBLIC_API_URL,
    withCredentials : true,
    timeout : 10000,
});

//public axios instance
const publicRequest = axios.create({
    baseURL : process.env.NEXT_PUBLIC_API_URL,
    timeout : 10000,
});


//private axios instance
const privateRequest = axios.create({
    baseURL : process.env.NEXT_PUBLIC_API_URL,
    withCredentials : true,
    timeout: 10000,
});

//refresh axios instance
const refreshRequest = axios.create({
    baseURL : process.env.NEXT_PUBLIC_API_URL,
    withCredentials : true,
    timeout: 10000,
});

//interceptor for private instance
privateRequest.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) =>{
        const origenalReq = error.config;
        if(error.response?.status == 401 && !origenalReq._isRetry)
        {
            origenalReq._isRetry = true;
            try {
                await refreshRequest.get("users/me/refresh")
                return privateRequest(origenalReq);
            } catch (refreshError) {
                return Promise.reject(refreshError);    
            }
        }
        return Promise.reject(error);
    }
);




export  {publicRequest,privateRequest,loginWithPass};
