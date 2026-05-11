

import axios from "axios";
import { API_CONFIG } from "../config/apiConfig";

const BASE_URL = API_CONFIG.PRODUCT_SERVICE + "/api/v1/products/categories";
const ADD_PRODUCT_URL = API_CONFIG.PRODUCT_SERVICE + "/api/v1/products";
const PRODUCT_BASE_URL = API_CONFIG.PRODUCT_SERVICE + "/api/v1/products";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      "Content-Type": "application/json",
    },
  };
};

export const getAllCategoriesApi = async () => {
  try {
    const response = await axios.get(BASE_URL, getAuthHeader());
    return response.data;
  } catch (error: any) {
    console.error("Error fetching categories", error);
    throw error;
  }
};

export const getAllProductsApi = async (
  page: number = 0,
  size: number = 5,
  sortBy: string = "id",
  direction: string = "asc",
  keyword?: string
) => {
  try {
    const response = await axios.get(PRODUCT_BASE_URL, {
      ...getAuthHeader(),
      params: {
        page,
        size,
        sortBy,
        direction,
        keyword,
      },
    });

    return response.data;
  } catch (error: any) {
    console.error("Error fetching products", error);
    throw error;
  }
};

export const AddCategoryApi = async (data: { name: string; description: string }) => {
  try {
    const response = await axios.post(
      BASE_URL,
      data,
      getAuthHeader()
    );
    return response.data;
  } catch (error: any) {
    console.error("Error adding category", error);
    throw error;
  }
};

export const AddproductApi = async (
  name: string,
  description: string,
  price: number,
  stock: number,
  categoryId: number,
  imageUrl: string,
  attributes: Record<string, string>
) => {
  try {
    const response = await axios.post(
      ADD_PRODUCT_URL,
      {
        name,
        description,
        price,
        stock,
        categoryId,
        imageUrl,
        attributes,
      },
      getAuthHeader()
    );

    return response.data;
  } catch (error: any) {
    console.error("Error adding product", error);
    throw error;
  }
};


export const DeleteProductApi = async (productId: number) => {
  try {
    const response = await axios.delete(
      `${PRODUCT_BASE_URL}/${productId}`,
      getAuthHeader()
    );
    return response.data;
  } catch (error: any) {
    console.error("Error deleting product", error);
    throw error;
  }
};

export const UpdateProductApi = async (
  productId: number,
  productData: any
) => {
  const response = await axios.put(
    `${PRODUCT_BASE_URL}/${productId}`,
    productData
  );

  return response.data;
};


export const getCount = async () => {
  try {
    const response = await axios.get(`${PRODUCT_BASE_URL}/count`, getAuthHeader());
    return response;
  } catch (error: any) {
    console.error("Error fetching product count", error);
    throw error;
  }
};

export const getlowstockproducts = async () => {
  try {
    const response = await axios.get(`${PRODUCT_BASE_URL}/low-stock/count`, getAuthHeader()); 
    return response;
  } catch (error: any) {
    console.error("Error fetching low stock product count", error);
    throw error;
  }
};