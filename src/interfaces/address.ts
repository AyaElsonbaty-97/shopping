// Address request interface
export interface AddAddressRequest {
  name: string;
  details: string;
  phone: string;
  city: string;
}

// Success response interface
export interface AddAddressSuccessResponse {
  status: string;
  message: string;
  data: AddressData[];
}

export interface AddressData {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}

// Failed response interface
export interface AddAddressFailedResponse {
  statusMsg: string;
  message: string;
}

// Delete address response interfaces
export interface DeleteAddressSuccessResponse {
  status: string;
  message: string;
  data: any;
}

export interface DeleteAddressFailedResponse {
  statusMsg: string;
  message: string;
}

// Get addresses response interface
export interface GetAddressesSuccessResponse {
  status: string;
  message: string;
  data: AddressData[];
}
