import axios from "axios";

//axios instances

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





export  {publicRequest,privateRequest};
