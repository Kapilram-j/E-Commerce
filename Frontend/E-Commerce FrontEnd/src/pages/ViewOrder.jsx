import axios from "axios";
import React, { useEffect, useState, useContext, useMemo } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";
import "../Css/AdminOrder.css";

const ViewOrder = () => {
  const { id } = useParams();
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");
  const [loading, setLoading] = useState(true);
  const { all_product } = useContext(ShopContext);

  useEffect(() => {
    async function fetchOrders() {
      try {
        let res = await axios.get(
          `http://localhost:8080/api/admin/viewOrder/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setOrders(res.data);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    }
    fetchOrders();
  }, []);

  const getProduct = useMemo(() => {
    const map = {};
    all_product.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [all_product]);

  if (loading) {
    return <div className="orders-loading">Loading your orders...</div>;
  }

  return (
    <div className="admin-orders">
      {/* ================= PENDING ORDERS ================= */}
      <h2>Pending Orders</h2>

      {orders.length === 0 && <p className="empty-text">No pending orders</p>}

      {orders
        .filter((order) => order.status == "PENDING")
        .map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <p>
                <strong>User:</strong> {order.username}
              </p>
              <span className="status-badge status-pending">PENDING</span>
            </div>

            <p className="order-date">
              Ordered At: {new Date(order.createdAt).toLocaleString()}
            </p>

            <p className="address">
              {order.street}, {order.city}, {order.state}, {order.pincode}
            </p>

            <div className="items">
              {order.items.map((item) => {
                const product = getProduct[item.productId];
                if (!product) return null;

                return (
                  <div key={item.productId} className="cartitems-format">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="carticon-product-icon"
                    />
                    <p>{product.name}</p>
                    <p>₹{product.newPrice}</p>
                    <p>Size: {item.size}</p>
                    <p>Qty: {item.quantity}</p>
                    <p>Total: ₹{item.price * item.quantity}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

      {/* ================= DELIVERED ORDERS ================= */}
      <h2>Delivered Orders</h2>

      {orders.length === 0 && <p className="empty-text">No delivered orders</p>}

      {orders
        .filter((order) => order.status == "DELIVERED")
        .map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <p>
                <strong>User:</strong> {order.username}
              </p>
              <span className="status-badge status-delivered">DELIVERED</span>
            </div>

            <p className="order-date">
              Ordered At: {new Date(order.createdAt).toLocaleString()}
            </p>
            {order.deliveredAt && (
              <p className="order-date">
                Delivered At: {new Date(order.deliveredAt).toLocaleString()}
              </p>
            )}

            <p className="address">
              {order.street}, {order.city}, {order.state}, {order.pincode}
            </p>
            <div className="items">
              {order.items.map((item) => {
                const product = getProduct[item.productId];
                if (!product) return null;

                return (
                  <div key={item.productId} className="cartitems-format">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="carticon-product-icon"
                    />
                    <p>{product.name}</p>
                    <p>₹{product.newPrice}</p>
                    <p>Size: {item.size}</p>
                    <p>Qty: {item.quantity}</p>
                    <p>Total: ₹{item.price * item.quantity}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
    </div>
  );
};

export default ViewOrder;
