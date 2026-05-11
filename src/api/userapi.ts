import axios from "axios";
import { API_CONFIG } from "../config/apiConfig";



const BASE_URL = API_CONFIG.AUTH_SERVICE;


export const getCurrentUserApi = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${BASE_URL}/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.error("Get Current User API error:", error);
    throw error;
  }
};