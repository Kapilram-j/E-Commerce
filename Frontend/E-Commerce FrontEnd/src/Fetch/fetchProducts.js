import axios from "axios";
const role = localStorage.getItem("role");

const API_URL = `http://localhost:8080/api/${role == "ADMIN" ? "admin" : "user"}`;

let fetchProducts = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${API_URL}/products`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
export default fetchProducts;
