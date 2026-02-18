import { useContext, useState } from "react";
import Remove_icon from "../Assets/cart_cross_icon.png";
import { decreaseQty, increaseQty, removeItem } from "../Store/cartSlice";
import { ShopContext } from "../Context/ShopContext";
import { useDispatch } from "react-redux";
import "../Css/CartItems.css";

const CartItems = ({ cartItems }) => {
  const { user } = useContext(ShopContext);
  const dispatch = useDispatch();

  const remove_item = (id, size) => {
    dispatch(removeItem({ id, userId: user.id, size }));
  };
  const increase_Qty = (id, size) => {
    dispatch(increaseQty({ id, userId: user.id, size }));
  };
  const decrease_Qty = (id, size) => {
    dispatch(decreaseQty({ id, userId: user.id, size }));
  };

  return (
    <>
      <div className="cart-items">
        <div className="cartitems-format-main">
          <p>Products</p>
          <p>Title</p>
          <p>Size</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <hr />
        {cartItems.map((items) => {
          return (
            <div key={items.id}>
              <div className="cartitems-format">
                <img
                  src={items.image}
                  alt=""
                  className="carticon-product-icon"
                />
                <p>{items.name}</p>
                <div className="cart-meta">
                  <span className="size-badge">Size: {items.size}</span>
                </div>

                <p>${items.newPrice}</p>
                <div className="qty-box">
                  <button onClick={() => decrease_Qty(items.id, items.size)}>
                    -
                  </button>
                  <span>{items.qty}</span>
                  <button onClick={() => increase_Qty(items.id, items.size)}>
                    +
                  </button>
                </div>
                <p>${items.newPrice * items.qty}</p>
                <img
                  src={Remove_icon}
                  alt="cross_icon"
                  onClick={() => {
                    remove_item(items.id, items.size);
                  }}
                  className="remove-icon"
                />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default CartItems;
