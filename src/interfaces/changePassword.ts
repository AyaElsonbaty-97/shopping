export interface ChangePasswordRequest {
  currentPassword: string;
  password: string;
  rePassword: string;
}

export interface SuccessChangePasswordResponse {
  message: string;
  status: string;
}

export interface FailedChangePasswordResponse {
  statusMsg: string;
  message: string;
}
