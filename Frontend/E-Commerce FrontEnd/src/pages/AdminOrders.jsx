import { useContext, useEffect, useMemo, useState } from "react";
import axios, { all } from "axios";
import { ShopContext } from "../Context/ShopContext";
import "../Css/AdminOrder.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [deliveredOrders, setDeliveredOrders] = useState([]);
  const token = localStorage.getItem("token");
  const { all_product } = useContext(ShopContext);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const pendingRes = await axios.get(
        "http://localhost:8080/api/admin/order/pending",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setOrders(pendingRes.data);

      const deliveredRes = await axios.get(
        "http://localhost:8080/api/admin/order/delivered",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setDeliveredOrders(deliveredRes.data);
    } catch (error) {
      console.error("Error fetching orders", error);
    }
  };

  const markDelivered = async (orderId) => {
    try {
      await axios.put(
        `http://localhost:8080/api/admin/order/${orderId}/deliver`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      fetchOrders();
    } catch (error) {
      console.error("Error updating order", error);
    }
  };

  const getProduct = useMemo(() => {
    const map = {};
    all_product.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [all_product]);

  return (
    <div className="admin-orders">
      {/* ================= PENDING ORDERS ================= */}
      <h2>Pending Orders</h2>

      {orders.length === 0 && <p className="empty-text">No pending orders</p>}

      {orders.map((order) => (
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

          <button onClick={() => markDelivered(order.id)}>
            Mark as Delivered
          </button>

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

      {deliveredOrders.length === 0 && (
        <p className="empty-text">No delivered orders</p>
      )}

      {deliveredOrders.map((order) => (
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

export default AdminOrders;
