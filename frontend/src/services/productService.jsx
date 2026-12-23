
import axios from "axios";

// Common backend API address.
// Instead of writing this URL repeatedly,
// we keep it in one place.
const API_URL = "http://localhost:5000/api";

// Function to fetch all products from MongoDB
export const getProducts = async () => {

  const response = await axios.get(
    `${API_URL}/products`
  );

  // Return product data to the component
  return response.data;
};

export const addProductReview = async (id, review) => {
  const response = await axios.post(
    `${API_URL}/products/${id}/reviews`,
    review
  );

  return response.data.product;
};

// Function to fetch one product using its MongoDB ID
export const getProductById = async (id) => {

  const response = await axios.get(
    `${API_URL}/products/${id}`
  );

  return response.data;
};
