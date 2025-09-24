import CredentialsProvider from "next-auth/providers/credentials"
import { FailedLoginResponse, SucessLoginResponse } from "./interfaces/login";
import { AuthOptions } from "next-auth";
import { SignupRequest, SuccessSignupResponse, FailedSignupResponse } from "./interfaces/signup";
import { ForgotPasswordRequest, SuccessForgotPasswordResponse, FailedForgotPasswordResponse } from "./interfaces/forgetPassword";
import { VerifyResetCodeRequest, SuccessVerifyResetCodeResponse, FailedVerifyResetCodeResponse } from "./interfaces/verifyResetCode";
import { ResetPasswordRequest, SuccessResetPasswordResponse, FailedResetPasswordResponse } from "./interfaces/resetPassword";
import { ChangePasswordRequest, SuccessChangePasswordResponse, FailedChangePasswordResponse } from "./interfaces/changePassword";
import { VerifyTokenResponse, FailedVerifyTokenResponse } from "./interfaces/verifyToken";

export const authOptions :AuthOptions = {
    providers:[
        CredentialsProvider({
            name:'credential' ,
            credentials:{
                email:{},
                password:{}
            },
            authorize :  async (credentials)=>{

             const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signin',{
                method:'POST',
                body:JSON.stringify({
                    email:credentials?.email ,
                    password:credentials?.password
                }),
                headers:{
                     "Content-Type": "application/json"
                }


             });
             const payload : SucessLoginResponse | FailedLoginResponse = await response.json()

                if ('token' in payload) {
                       return {
                id:payload.user.email ,
                user :payload.user ,
                token :payload.token
              }
                }else{
                    throw new Error(payload.message)
                }



            }
        })
    ],
    callbacks:{
        jwt:({token , user})=>{

            if (user) {
                token.user =user.user ;
            token.token =user.token ;
            }

            return token ;

        },
        session:({session , token})=>{
            session.user =token.user
            session.token = token.token

            return session;
        }
    },
    pages:{
        signIn:'/login' ,
        error : '/login'
    } ,
    secret : process.env.NEXTAUTH_SECRET
}

export async function signup(data: SignupRequest): Promise<SuccessSignupResponse | FailedSignupResponse> {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signup', {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    return result;
}

export async function forgotPassword(data: ForgotPasswordRequest): Promise<SuccessForgotPasswordResponse | FailedForgotPasswordResponse> {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    return result;
}

export async function verifyResetCode(data: VerifyResetCodeRequest): Promise<SuccessVerifyResetCodeResponse | FailedVerifyResetCodeResponse> {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode', {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    return result;
}

export async function resetPassword(data: ResetPasswordRequest): Promise<SuccessResetPasswordResponse | FailedResetPasswordResponse> {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/resetPassword', {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    return result;
}

export async function changePassword(data: ChangePasswordRequest, token: string): Promise<SuccessChangePasswordResponse | FailedChangePasswordResponse> {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/users/changeMyPassword', {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json",
            "token": token
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    return result;
}

export async function verifyToken(token: string): Promise<VerifyTokenResponse | FailedVerifyTokenResponse> {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyToken', {
        method: 'GET',
        headers: {
            "token": token
        }
    });

    const result = await response.json();
    return result;
}
