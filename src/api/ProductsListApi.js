import axios from "axios";

export const ProductsListApi = () => {
  const BASE_URL = "http://localhost:3001";
  return axios.get(`${BASE_URL}/ProductsList`);
};
export const ProductsListByIdApi = (id) => {
  const BASE_URL = "http://localhost:3001";
  return axios.get(`${BASE_URL}/ProductsList/${id}`);
};
// ***** Dùng đủ CRUD (Create, Read, Update, Delete) *****

// import axios from "axios";

// const BASE_URL = "https://fakestoreapi.com/products";

// export const getProductsList = () => axios.get(BASE_URL);
// export const getProductById = (id) => axios.get(`${BASE_URL}/${id}`);
// export const createProduct = (data) => axios.post(BASE_URL, data);
// export const updateProduct = (id, data) => axios.put(`${BASE_URL}/${id}`, data);
// export const deleteProduct = (id) => axios.delete(`${BASE_URL}/${id}`);
