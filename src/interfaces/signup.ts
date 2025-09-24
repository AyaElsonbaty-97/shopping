export interface SignupRequest {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}

export interface SuccessSignupResponse {
  message: string;
  user: {
    name: string;
    email: string;
    role: string;
  };
  token?: string;
}

export interface FailedSignupResponse {
  statusMsg: string;
  message: string;
}
