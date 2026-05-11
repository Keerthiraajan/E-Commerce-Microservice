import axios from "axios";
import { API_CONFIG } from "../config/apiConfig";

const BASE_URL =  API_CONFIG.ORDER_SERVICE + "/cart";


const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};


export const getCartByUserApi = async (userId: number) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/${userId}`,
      getAuthHeader()
    );

    return response.data;
  } catch (error: any) {
    console.error("Get Cart API error:", error);
    throw error;
  }
};


export const addToCartApi = async (
  userId: number,
  productId: number,
  quantity: number = 1
) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/add`,
      {
        userId,
        productId,
        quantity,
      },
      getAuthHeader()
    );

    return response.data;
  } catch (error: any) {
    console.error("Add to Cart API error:", error);
    throw error;
  }
};


export const removeFromCartApi = async (
  userId: number,
  productId: number
) => {
  try {
    const response = await axios.delete(
      `${BASE_URL}/remove`,
      {
        params: {
          userId,
          productId,
        },
        ...getAuthHeader(), // keep your auth
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("Remove Cart API error:", error);
    throw error;
  }
};