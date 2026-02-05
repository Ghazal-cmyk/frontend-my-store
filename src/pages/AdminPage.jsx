import { useState, useEffect } from "react";
import '/src/App.css';




export default function AdminPage() {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [form, setForm] = useState({ name: "", price: "", image: "", color: "", width: "", height: "" });

    useEffect(() => {
        const savedProducts = JSON.parse(localStorage.getItem("products")) || [];
        setProducts(savedProducts);

        const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
        setOrders(savedOrders);
    }, []);


    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setForm({ ...form, image: reader.result });
            };
            reader.readAsDataURL(file); // يحول الصورة إلى Base64
        }
    };


    const addProduct = () => {
        const newProducts = [...products, { ...form, id: Date.now() }];
        setProducts(newProducts);
        localStorage.setItem("products", JSON.stringify(newProducts));
        setForm({ name: "", price: "", image: "", color: "", width: "", height: "" });
    };

    const deleteProduct = (id) => {
        const newProducts = products.filter(p => p.id !== id);
        setProducts(newProducts);
        localStorage.setItem("products", JSON.stringify(newProducts));
    };

    // const approveOrder = (id) => {
    //     const newOrders = orders.map(o => o.id === id ? { ...o, status: "Approved" } : o);
    //     setOrders(newOrders);
    //     localStorage.setItem("orders", JSON.stringify(newOrders));
    //     alert("Order approved! The customer will get a message that it will arrive in 2 days.");
    // };

    // const rejectOrder = (id) => {
    //     const newOrders = orders.map(o => o.id === id ? { ...o, status: "Rejected" } : o);
    //     setOrders(newOrders);
    //     localStorage.setItem("orders", JSON.stringify(newOrders));
    //     alert("Order rejected.");
    // };

    return (
        <div style={{ padding: "2rem" }}>
            <h2>Admin Dashboard</h2>

            <h3>Add Product</h3>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                <input placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                <input type="file" accept="image/*" onChange={handleImageUpload} />
                <input placeholder="Color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} />
                <input placeholder="Width" value={form.width} onChange={e => setForm({ ...form, width: e.target.value })} />
                <input placeholder="Height" value={form.height} onChange={e => setForm({ ...form, height: e.target.value })} />
                <button onClick={addProduct} style={{ padding: "0.5rem 1rem", backgroundColor: "#3b82f6", color: "#fff", border: "none", borderRadius: "5px" }}>Add</button>
            </div>
            <div>          <a href="/AdminOrders" style={{ color: "#fff", fontWeight: "bold" }}>userOrders</a>
            </div>

            <h3 style={{ marginTop: "2rem" }}>Products</h3>
            {products.map(p => (
                <div className="produvtnav" key={p.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <img 
                                src={p.image} 
                                alt={p.name} 
                                style={{ width: "300px", height: "200px", objectFit: "cover" }} 
                            />
                    <span>{p.name} - ${p.price} </span>
                    



                    <div className="buttonadmin">
                        <button onClick={() => deleteProduct(p.id)} style={{ color: "#dcdee1ff", border: "none", background: "none", cursor: "pointer" }}>Delete</button>
                    </div>




                </div>
            ))}

            {/* <h3 style={{ marginTop: "2rem" }}>Orders</h3>
            {orders.length === 0 && <p>No orders yet.</p>}
            {orders.map(o => (
                <div key={o.id} style={{ border: "1px solid #ccc", padding: "0.5rem", marginBottom: "0.5rem" }}>
                    <p><b>{o.customer.name}</b> - Total: ${o.total} - Status: {o.status}</p>
                    <button onClick={() => approveOrder(o.id)} style={{ marginRight: "0.5rem", padding: "0.25rem 0.5rem", backgroundColor: "#16a34a", color: "#fff", border: "none", borderRadius: "5px" }}>Approve</button>
                    <button onClick={() => rejectOrder(o.id)} style={{ padding: "0.25rem 0.5rem", backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "5px" }}>Reject</button>
                </div>
            ))} */}
        </div>
    );
}
