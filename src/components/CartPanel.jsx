import { useState, useEffect } from "react";

export default function CartPanel() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const updateCart = () => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
    const totalPrice = savedCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotal(totalPrice);
  };

  useEffect(() => {
    updateCart(); // قراءة أولية
    window.addEventListener("cartUpdated", updateCart); // تحديث عند أي تغيير
    return () => window.removeEventListener("cartUpdated", updateCart);
  }, []);

  // حذف منتج
  const removeItem = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // تعديل كمية المنتج
  const changeQuantity = (id, delta) => {
    const newCart = cart.map(item => {
      if(item.id === id){
        const newQty = item.quantity + delta;
        return {...item, quantity: newQty > 0 ? newQty : 0};
      }
      return item;
    }).filter(item => item.quantity > 0); // إزالة المنتج إذا الكمية صفر
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  return (
    <div id="cartPanel" style={{
      display: "none",
      position: "fixed",
      top: "60px",
      right: "20px",
      width: "300px",
      backgroundColor: "#fff",
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      borderRadius: "8px",
      padding: "1rem",
      zIndex: 1000
    }}>
      <h4>Cart</h4>
      {cart.length === 0 ? <p>Cart is empty</p> : cart.map(item => (
        <div key={item.id} style={{display:"flex", justifyContent:"space-between", marginBottom:"0.5rem", alignItems:"center"}}>
          <span>{item.name}</span>
          <div style={{display:"flex", alignItems:"center", gap:"0.25rem"}}>
            <button onClick={() => changeQuantity(item.id, -1)} style={{padding:"0 5px"}}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => changeQuantity(item.id, 1)} style={{padding:"0 5px"}}>+</button>
            <button onClick={() => removeItem(item.id)} style={{color:"#ef4444", border:"none", background:"none", cursor:"pointer"}}>×</button>
          </div>
        </div>
      ))}
      {cart.length > 0 && <p style={{marginTop:"1rem"}}><b>Total: ₪ {total}</b></p>}
      {cart.length > 0 && <a href="/checkout">
        <button style={{
          marginTop:"0.5rem",
          padding:"0.5rem 1rem",
          backgroundColor:"#16a34a",
          color:"#fff",
          border:"none",
          borderRadius:"5px"
        }}>Checkout</button>
      </a>}
    </div>
  );
}
