export type AuthLoginResponse = {
    accessToken: string;
    refreshToken: string;
    user: UserType
}

export type UserType = {
    email: string; 
    role: string; 
    id: string; 
}