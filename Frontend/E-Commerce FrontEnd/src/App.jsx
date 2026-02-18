import "./App.css";
import NavBar from "./Component/NavBar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Shop from "./pages/Shop.jsx";
import ShopCategory from "./pages/ShopCategory";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Footer from "./Component/Footer";
import AuthOverlay from "./pages/AuthOverlay";
import banner_kids from "./Assets/banner_kids.png";
import banner_women from "./Assets/banner_women.png";
import banner_mens from "./Assets/banner_mens.png";
import Profile from "./pages/profile";
import { useState, useContext, useEffect } from "react";
import { ShopContext } from "./Context/ShopContext";
import { useDispatch } from "react-redux";
import { loadCart } from "./Store/cartSlice";
import Register from "./pages/register";
import Users from "./pages/Users";
import NewProduct from "./pages/NewProduct";
import AdminOrders from "./pages/AdminOrders";
import UserOrder from "./pages/UserOrder";
import ViewOrder from "./pages/ViewOrder";
import ViewProfile from "./pages/ViewProfile";

function App() {
  const { user } = useContext(ShopContext);
  const dispatch = useDispatch();

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);
  }, []);

  useEffect(() => {
    if (user?.id) {
      dispatch(loadCart(user.id));
    }
  }, [user?.id, dispatch]);

  return (
    <Router>
      <div className={isAuthenticated ? "" : "blur-bg"}>
        <NavBar />

        <Routes>
          <Route path="/" element={<Shop />} />
          <Route
            path="/men"
            element={<ShopCategory banner={banner_mens} category="men" />}
          />
          <Route
            path="/women"
            element={<ShopCategory banner={banner_women} category="women" />}
          />
          <Route
            path="/kids"
            element={<ShopCategory banner={banner_kids} category="kid" />}
          />
          <Route path="/:category/:productId" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/profile"
            element={<Profile setIsAuthenticated={setIsAuthenticated} />}
          />
          <Route path="/profile/update" element={<Register mode="update" />} />
          <Route path="/users" element={<Users />} />
          <Route path="/newProduct" element={<NewProduct />} />
          <Route path="/adminOrders" element={<AdminOrders />} />
          <Route path="/myOrders" element={<UserOrder />} />
          <Route path="/viewOrder/:id" element={<ViewOrder />} />
          <Route path="/viewProfile/:id" element={<ViewProfile />} />
        </Routes>

        <Footer />
      </div>
      {!isAuthenticated && (
        <AuthOverlay setIsAuthenticated={setIsAuthenticated} />
      )}
    </Router>
  );
}

export default App;
