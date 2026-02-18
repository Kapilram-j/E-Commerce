import { createContext, useEffect, useMemo, useState } from "react";
import fetchProducts from "../Fetch/fetchProducts";

export const ShopContext = createContext();

function ShopContextProvider({ children }) {
  /* ---------- PRODUCTS ---------- */
  const [all_product, setAllProduct] = useState([]);

  useEffect(() => {
    fetchProducts().then((data) => setAllProduct(data));
  }, []);

  /* ---------- AUTH / USER ---------- */
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (!token) {
      setLoading(false);
      return;
    }
    const API_URL = `http://localhost:8080/api/${role == "ADMIN" ? "admin" : "user"}/me`;

    fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => setUser(data))
      .catch(() => {
        localStorage.removeItem("token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);
  
  const Contextvalue = useMemo(
    () => ({
      all_product,
      setAllProduct,
      user,
      loading,
      setUser,
    }),
    [all_product, user, loading],
  );

  return (
    <ShopContext.Provider value={Contextvalue}>{children}</ShopContext.Provider>
  );
}

export default ShopContextProvider;
