export interface VerifyResetCodeRequest {
  resetCode: string;
}

export interface SuccessVerifyResetCodeResponse {
  status: string;
  message?: string;
}

export interface FailedVerifyResetCodeResponse {
  statusMsg: string;
  message: string;
}
