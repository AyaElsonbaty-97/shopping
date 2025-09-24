export interface ResetPasswordRequest {
  email: string;
  newPassword: string;
}

export interface SuccessResetPasswordResponse {
  status: string;
  message?: string;
}

export interface FailedResetPasswordResponse {
  statusMsg: string;
  message: string;
}
