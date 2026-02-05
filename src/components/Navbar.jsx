import { useState, useEffect } from "react";
import CartPanel from "./CartPanel.jsx";

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
      const totalQty = savedCart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalQty);
    };

    window.addEventListener("cartUpdated", updateCount);
    updateCount();

    return () => window.removeEventListener("cartUpdated", updateCount);
  }, []);

  const handleCartClick = () => {
    const cartPanel = document.getElementById("cartPanel");
    if(cartPanel) cartPanel.style.display = cartPanel.style.display === "block" ? "none" : "block";
  }

  return (
     <>
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1.2rem 3rem",
        background: "linear-gradient(135deg, rgba(45, 37, 32, 0.95) 0%, rgba(61, 48, 36, 0.95) 100%)",
        backdropFilter: "blur(10px)",
        color: "#f5f0e8",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(212, 175, 55, 0.1)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        borderBottom: "1px solid rgba(212, 175, 55, 0.2)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ fontSize: "1.8rem" }}>✦</span>
          <a href="/" style={{
            color: "black",
            fontWeight: "bold",
            fontSize: "2rem",
            textDecoration: "none",
            fontFamily: "'Playfair Display', serif",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            letterSpacing: "2px",
            textShadow: "0 2px 10px rgba(212, 175, 55, 0.3)"
          }}>
            MYSTORE
          </a>
          <span style={{ fontSize: "1.8rem" }}>✦</span>
        </div>
        
        <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
          
          
          <div
            style={{
              position: "relative",
              cursor: "pointer",
              padding: "0.8rem",
              borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(212, 175, 55, 0.15) 0%, rgba(212, 175, 55, 0.05) 100%)",
              border: "1px solid rgba(212, 175, 55, 0.3)",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
            }}
            onClick={handleCartClick}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, rgba(212, 175, 55, 0.25) 0%, rgba(212, 175, 55, 0.15) 100%)";
              e.currentTarget.style.transform = "scale(1.1) rotate(5deg)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(212, 175, 55, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, rgba(212, 175, 55, 0.15) 0%, rgba(212, 175, 55, 0.05) 100%)";
              e.currentTarget.style.transform = "scale(1) rotate(0deg)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
            }}
          >
            <span style={{ fontSize: "1.4rem", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" }}>🛒</span>
            {cartCount > 0 && (
              <span style={{
                position: "absolute",
                top: "-8px",
                right: "-8px",
                background: "linear-gradient(135deg, #8f8256ff 0%, #a99a63ff 100%)",
                borderRadius: "50%",
                padding: "5px 9px",
                fontSize: "0.7rem",
                color: "#1a1612",
                fontWeight: "bold",
                boxShadow: "0 4px 12px rgba(212, 175, 55, 0.6), inset 0 1px 0 rgba(255,255,255,0.3)",
                minWidth: "22px",
                textAlign: "center",
                border: "2px solid rgba(45, 37, 32, 0.8)"
              }}>
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </nav>
      <CartPanel />
    </>
  );
}

