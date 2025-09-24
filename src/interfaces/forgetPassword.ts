export interface ForgotPasswordRequest {
  email: string;
}

export interface SuccessForgotPasswordResponse {
  message: string;
}

export interface FailedForgotPasswordResponse {
  statusMsg: string;
  message: string;
}
