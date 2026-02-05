// src/pages/UserOrdersPage.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function UserOrdersPage() {
  const [orders, setOrders] = useState([]);
  const userPhone = "0599999999"; // تخزن رقم المستخدم هنا (مؤقتًا)
  const API_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    axios.get(`${API_URL}/api/orders/user/${userPhone}`)
      .then(res => setOrders(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1>🛒 طلباتي</h1>
      {orders.map(order => (
        <div key={order.id} className="border p-4 my-2">
          <p><b>المجموع:</b> {order.total} $</p>
          <p><b>الحالة:</b> {order.status}</p>
          <p><b>العنوان:</b> {order.address}</p>
        </div>
      ))}
    </div>
  );
}
