"use server"
import axios from "axios";
import { AddAddressRequest, AddAddressSuccessResponse, AddAddressFailedResponse, DeleteAddressSuccessResponse, DeleteAddressFailedResponse, GetAddressesSuccessResponse } from "@/interfaces/address";
import { redirect } from "next/navigation";

export async function addAddress(
  addressData: AddAddressRequest,
  token: string
): Promise<AddAddressSuccessResponse | AddAddressFailedResponse> {
  try {
    const response = await axios.post(
      "https://ecommerce.routemisr.com/api/v1/addresses",
      addressData,
      {
        headers: {
          "Content-Type": "application/json",
          "token": token
        }
      }
    );

    return {
      status: response.data.status,
      message: response.data.message,
      data: response.data.data
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
     
      if (error.response?.status === 401 ||
          error.response?.data?.message?.includes("Expired Token")) {
        return {
          statusMsg: "fail",
          message: "Expired Token. please login again"
        };
      }

      return {
        statusMsg: "fail",
        message: error?.response?.data?.message || "An error occurred while adding address"
      };
    }

    return {
      statusMsg: "fail",
      message: "An unexpected error occurred"
    };
  }
}

export async function deleteAddress(
  addressId: string,
  token: string
): Promise<DeleteAddressSuccessResponse | DeleteAddressFailedResponse> {
  try {
    const response = await axios.delete(
      `https://ecommerce.routemisr.com/api/v1/addresses/${addressId}`,
      {
        headers: {
          "token": token
        }
      }
    );

    return {
      status: response.data.status,
      message: response.data.message,
      data: response.data.data
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
     
      if (error.response?.status === 401 ||
          error.response?.data?.message?.includes("Expired Token")) {
        return {
          statusMsg: "fail",
          message: "Expired Token. please login again"
        };
      }

      return {
        statusMsg: "fail",
        message: error?.response?.data?.message || "An error occurred while deleting address"
      };
    }

    return {
      statusMsg: "fail",
      message: "An unexpected error occurred"
    };
  }
}

export async function getAddresses(
  token: string
): Promise<GetAddressesSuccessResponse | DeleteAddressFailedResponse> {
  try {
    const response = await axios.get(
      "https://ecommerce.routemisr.com/api/v1/addresses",
      {
        headers: {
          "token": token
        }
      }
    );

    return {
      status: response.data.status,
      message: response.data.message,
      data: response.data.data
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      
      if (error.response?.status === 401 ||
          error.response?.data?.message?.includes("Expired Token")) {
        return {
          statusMsg: "fail",
          message: "Expired Token. please login again"
        };
      }

      return {
        statusMsg: "fail",
        message: error?.response?.data?.message || "An error occurred while fetching addresses"
      };
    }

    return {
      statusMsg: "fail",
      message: "An unexpected error occurred"
    };
  }
}
