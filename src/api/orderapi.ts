import axios from "axios";
import { API_CONFIG } from "../config/apiConfig";

const BASE_URL = API_CONFIG.ORDER_SERVICE + '/api/orders';   

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const createOrderApi = async (userId: number) => {
  try {
    console.log ( "hello ");
    const response = await axios.post(
      `${BASE_URL}/place/${userId}`,   
      {},                        
      
    );

    return response.data; 
  } catch (error: any) {
    console.error("Error creating order:", error);
    throw error;
  }
};

export const getAllOrdersApi = async (userId: number) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/getallorders/${userId}`
    );

    return response.data;
  } catch (error: any) {
    console.error("Error fetching orders:", error);
    throw error;
  }
};

export const gettotalamountApi = async () => {
  try {
    const response = await axios.get(
      `${BASE_URL}/revenue`
    );
    return response;
  } catch (error: any) {
    console.error("Error fetching total amount:", error);
    throw error;
  }
};

export const gettotalordersApi = async () => {
  try {
    const response = await axios.get(
      `${BASE_URL}/total-orders`
    );
    return response;
  } catch (error: any) {
    console.error("Error fetching total orders:", error);
    throw error;
  }
};

export const getsalesgraphApi = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/revenue-last-10-days`)
    return response;
  } catch (error: any) {
    console.error("Error fetching sales graph data:", error);
    throw error;
  };
};

export const recentordersApi = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/recent`);
    return response;
  } catch (error: any) {
    console.error("Error fetching recent orders:", error);
    throw error;
  }
};
