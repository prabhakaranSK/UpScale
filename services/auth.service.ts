import { promises } from "dns";
import api from "./api";
import {
    AuthResponse,
    LoginPayload,
    OtpVerificationPayload,
    RegisterPayload,
    OtpResendPayload
} from "./auth.payload";

export const register = async (data: RegisterPayload): Promise<AuthResponse> => {
    const { data: response } = await api.post('/auth/register', data);
    return response;
}

export const login = async (data: LoginPayload): Promise<AuthResponse> => {
    const { data: response } = await api.post('/auth/login', data);
    return response;
}

export const otpVerification = async (data: OtpVerificationPayload): Promise<AuthResponse> => {
    const { data: response } = await api.post('/auth/verify-otp', data);
    return response;
}

export const otpResend = async (data: OtpResendPayload): Promise<AuthResponse> =>{
    const {data:res} = await api.post('/auth/resend-otp', data);
    return res;
}