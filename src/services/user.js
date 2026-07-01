import api from "../api/axios"

export const register=(data)=>api.post("api/auth/register/",data)
export const verifyOtp=(data)=>api.post("api/auth/verify-otp/",data)
export const login=(data)=>api.post("api/auth/login/",data)