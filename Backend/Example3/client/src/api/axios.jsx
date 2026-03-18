import axios from "axios";

let accessToken = "";

export const setAccessToken = (token)=>{
    accessToken = token;
}

const api = axios.create({
    baseURL:"http://localhost:5000",
    withCredentials:false
});

api.interceptors.request.use((config)=>{

    if(accessToken){
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
});

export default api;