import axios from "axios";

const API =
  axios.create({
    baseURL:
      "http://192.168.1.34:5000/api/products"
  });

export default API;
