import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

export const api = {
  category: {
    get: () => axios.get(`${BASE_URL}/category`),
    create: (data) => axios.post(`${BASE_URL}/category`, data),
    update: (id, data) => axios.put(`${BASE_URL}/category/${id}`, data),
    delete: (id) => axios.delete(`${BASE_URL}/category/${id}`),
  },

  subcategory: {
    get: () => axios.get(`${BASE_URL}/subcategory`),
    create: (data) => axios.post(`${BASE_URL}/subcategory`, data),
    update: (id, data) => axios.put(`${BASE_URL}/subcategory/${id}`, data),
    delete: (id) => axios.delete(`${BASE_URL}/subcategory/${id}`),
  },

  product: {
    get: () => axios.get(`${BASE_URL}/product`),
    create: (data) => axios.post(`${BASE_URL}/product`, data),
    update: (id, data) => axios.put(`${BASE_URL}/product/${id}`, data),
    delete: (id) => axios.delete(`${BASE_URL}/product/${id}`),
  },
};
