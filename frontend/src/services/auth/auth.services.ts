import { LoginAuthType } from "@/shared";
import { AuthLoginResponse } from "./auth.types";
import apiService from "../config/axios.config";

interface IAuthAPI {
    login: (data: LoginAuthType) => Promise<AuthLoginResponse | undefined>;
    getAuth: () => AuthLoginResponse | undefined; 
}

export class AuthAPI implements IAuthAPI {
    
    async login (payload: LoginAuthType) {
        const { data } = await apiService.post("/auth/login", payload);
        return data as AuthLoginResponse;
    };

    getAuth(){
        const auth = JSON.parse(localStorage.getItem("auth")??"{}") as AuthLoginResponse;
        return auth;
    };
    
}