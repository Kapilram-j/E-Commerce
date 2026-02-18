import React, { useContext, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import CartItems from "../Component/CartItems";
import "../Css/cartItems.css";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { ShopContext } from "../Context/ShopContext";
import axios from "axios";
import { clearCart } from "../Store/cartSlice";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const token = localStorage.getItem("token");
  const { user } = useContext(ShopContext);

  const [showForm, setShowForm] = useState(false);

  // ---------------- Validation Schema ----------------
  const schema = yup.object({
    name: yup.string().required("Name is Required"),
    mobile: yup
      .string()
      .required("Mobile is required")
      .matches(/^[6-9]\d{9}$/, "Invalid mobile number"),
    street: yup.string().required("Street is required"),
    city: yup.string().required("City is required"),
    state: yup.string().required("State is required"),
    pincode: yup.string().required("Pincode is required"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // ---------------- Auto hide form if cart empty ----------------
  useEffect(() => {
    if (cartItems.length === 0) {
      setShowForm(false);
    }
  }, [cartItems]);

  // ---------------- Prefill user details ----------------
  useEffect(() => {
    if (showForm && user) {
      reset({
        name: user.name,
        mobile: user.mobile,
      });
    }
  }, [showForm, user, reset]);

  // ---------------- Submit Order ----------------
  const onSubmit = async (addressData) => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      const payload = {
        userId: user.id,
        username: user.name,
        mobile: user.mobile,
        street: addressData.street,
        city: addressData.city,
        state: addressData.state,
        pincode: addressData.pincode,
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.qty,
          size: item.size,
        })),
      };

      await axios.post("http://localhost:8080/api/user/createOrder", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Order placed successfully!");

      // Clear cart (Redux + localStorage)
      dispatch(clearCart(user.id));

      // Reset form
      reset();

      // Hide form
      setShowForm(false);
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Failed to place order");
    }
  };

  return (
    <>
      <CartItems cartItems={cartItems} />

      {/* If Cart Empty */}
      {cartItems.length === 0 && (
        <p className="empty-cart-msg">Your cart is empty</p>
      )}

      {/* Show Place Order Button */}
      {cartItems.length > 0 && !showForm && (
        <button className="order-btn" onClick={() => setShowForm(true)}>
          Place Order
        </button>
      )}

      {/* Show Address Form */}
      {cartItems.length > 0 && showForm && (
        <form className="form-cntainer" onSubmit={handleSubmit(onSubmit)}>
          <input placeholder="Name" {...register("name")} />
          {errors.name && <p className="error">{errors.name.message}</p>}

          <input placeholder="Mobile" {...register("mobile")} />
          {errors.mobile && <p className="error">{errors.mobile.message}</p>}

          <input placeholder="Street" {...register("street")} />
          {errors.street && <p className="error">{errors.street.message}</p>}

          <input placeholder="City" {...register("city")} />
          {errors.city && <p className="error">{errors.city.message}</p>}

          <input placeholder="State" {...register("state")} />
          {errors.state && <p className="error">{errors.state.message}</p>}

          <input placeholder="Pincode" {...register("pincode")} />
          {errors.pincode && <p className="error">{errors.pincode.message}</p>}

          <button className="cnf-btn" type="submit">
            Confirm Order
          </button>
        </form>
      )}
    </>
  );
};

export default Cart;
