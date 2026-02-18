import logo from "../assets/logo.png";
import cart_icon from "../assets/cart_icon.png";
import "../Css/NavBar.css";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Profile_icon from "../Assets/boy.png";

const NavBar = () => {
  const role = localStorage.getItem("role");
  const location = useLocation();
  let pathName = location.pathname;
  const [open, setOpen] = useState(false);
  const total_cart_items = useSelector((state) => state.cart.items);
  return (
    <div className="nav-bar">
      <div className="nav-logo">
        <button className="hamburger" onClick={() => setOpen(!open)}>
          {open ? <span>✕</span> : <span>☰</span>}
        </button>
        <img src={logo} alt="logo" />
        <p>SHOPPER</p>
      </div>
      <ul className={`nav-menu ${open ? "open" : ""}`}>
        <li className={pathName === "/" ? "active" : ""} onClick={() => {}}>
          <Link to="/">Home</Link>
        </li>
        <li
          className={pathName.startsWith("/men") ? "active" : ""}
          onClick={() => {}}
        >
          <Link to="/men">Men</Link>
        </li>
        <li
          className={pathName.startsWith("/women") ? "active" : ""}
          onClick={() => {}}
        >
          <Link to="/women">women</Link>
        </li>
        <li
          className={pathName.startsWith("/kid") ? "active" : ""}
          onClick={() => {}}
        >
          <Link to="/kids">Kids</Link>
        </li>
      </ul>

      <div className="nav-cart">
        <Link className="profile" to="/profile">
          <img src={Profile_icon} alt="" />
        </Link>
        {role == "USER" && (
          <>
            <Link to="/cart">
              <img src={cart_icon} alt="cart-icon" />
            </Link>

            <p>{total_cart_items.length}</p>
          </>
        )}
      </div>
    </div>
  );
};
export default NavBar;
