import axios from "axios";

const API =
  "http://192.168.1.34:5000/api/products";

export const getProducts = async () => {
  const response =
    await axios.get(
      `${API}/all`
    );

  return response.data;
};

export const addProduct = async (
  productData
) => {
  const response =
    await axios.post(
      `${API}/add`,
      productData
    );

  return response.data;
};

export const verifyProduct =
  async (productId) => {

    const response =
      await axios.get(
        `${API}/verify/${productId}`
      );

    return response.data;
};
