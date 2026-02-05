// src/pages/AdminOrdersPage.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import '/src/App.css';


export default function AdminOrdersPage() {
    const [orders, setOrders] = useState([]);
    const API_URL = process.env.REACT_APP_API_URL;


    useEffect(() => {
        axios.get(`${API_URL}/api/orders`)
            .then(res => {
                // فك JSON للـ items
                const parsed = res.data.map(order => ({
                    ...order,
                    items: typeof order.items === "string" ? JSON.parse(order.items) : order.items
                }));
                setOrders(parsed);
            })
            .catch(err => console.error(err));
    }, []);

    const updateStatus = (id, status) => {
        axios.put(`${API_URL}/api/orders/${id}/status`, { status })
            .then(() => {
                setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
            });
    };

    return (
        <div className="p-6">
            <h1>📦 جميع الطلبات</h1>
            {orders.map(order => (
                <div key={order.id} className="borders-one">
                    <p><b>الاسم:</b> {order.name}</p>
                    <p><b>الهاتف:</b> {order.phone}</p>
                    <p><b>العنوان:</b> {order.address}</p>
                    <p><b>المجموع:</b> {order.total} ₪</p>
                    <p><b>الحالة:</b> {order.status}</p>

                    <h4>🛒 المنتجات:</h4>
                    <div className="flex flex-wrap gap-4">
                        {order.items?.map((item, i) => (
                            <div key={i} className="border p-2 w-40">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    style={{ width: "300px", height: "200px", objectFit: "cover" }}
                                />
                                <p><b>{item.name}</b></p>
                                <p>الكمية: {item.quantity || 1}</p>
                                <p>السعر: {item.price} ₪</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-2 mt-2">
                        <button
                            className={`btn ${order.status === "in-progress" ? "active-in-progress" : ""}`}
                            onClick={() => updateStatus(order.id, "in-progress")}
                        >
                            قيد التنفيذ
                        </button>

                        <button
                            className={`btn ${order.status === "delivered" ? "active-delivered" : ""}`}
                            onClick={() => updateStatus(order.id, "delivered")}
                        >
                            تم التوصيل
                        </button>

                        <button
                            className={`btn ${order.status === "rejected" ? "active-rejected" : ""}`}
                            onClick={() => updateStatus(order.id, "rejected")}
                        >
                            رفض
                        </button>
                    </div>

                </div>
            ))}
        </div>
    );
}
