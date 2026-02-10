export type userRole = 'STUDENT' | 'TEACHER' | 'AUTHORITY' | 'STATEAUTHORITY';

export interface RegisterPayload {
    fullName:string;
    mobile:string;
    password:string;
    role:userRole;
}

export interface LoginPayload {
    mobile:string;
    password:string;
}

export interface OtpVerificationPayload {
    mobile:string;
    otp:string;
}

export interface OtpResendPayload {
    mobile: string;
}

export interface AuthResponse {
    token:string;
    role:userRole;
}