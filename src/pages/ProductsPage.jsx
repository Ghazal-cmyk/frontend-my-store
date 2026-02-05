import { useState, useEffect } from "react";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [
      {
        id: 1,
        name: "Product A",
        price: 50,
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
        height: "30cm",
        width: "20cm",
        color: "Brown",
      },
      {
        id: 2,
        name: "Product B",
        price: 30,
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
        height: "25cm",
        width: "15cm",
        color: "Black",
      },
      {
        id: 3,
        name: "Product C",
        price: 20,
        image:
          "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800",
        height: "10cm",
        width: "10cm",
        color: "Gold",
      },
    ];
    setProducts(savedProducts);
  }, []);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === product.id);

    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  return (
    <>
      {/* المنتجات */}
      <div
        style={{
          padding: "3rem 2rem",
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          justifyContent: "center",
          background: "linear-gradient(135deg, #f5f0e8 0%, #e8e0d5 100%)",
          minHeight: "100vh",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              backgroundColor: "#3d3024",
              borderRadius: "20px",
              boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
              width: "350px",
              overflow: "hidden",
              transition: "0.4s",
            }}
          >
            {/* الصورة */}
            <img
              src={product.image}
              alt={product.name}
              onClick={() => setSelectedImage(product.image)}
              style={{
                width: "100%",
                height: "280px",
                objectFit: "cover",
                cursor: "zoom-in",
                transition: "transform 0.4s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.08)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            />

            {/* التفاصيل */}
            <div style={{ padding: "1.5rem 2rem", color: "#f5f0e8" }}>
              <h3 style={{ marginBottom: "0.5rem" }}>{product.name}</h3>

              <p
                style={{
                  fontSize: "1.6rem",
                  fontWeight: "bold",
                  color: "#d4af37",
                  marginBottom: "1rem",
                }}
              >
                {product.price} ₪
              </p>

              <div style={{ fontSize: "0.9rem", color: "#cfc6ba" }}>
                <p>الارتفاع: {product.height}</p>
                <p>العرض: {product.width}</p>
                <p>اللون: {product.color}</p>
              </div>

              <button
                onClick={() => addToCart(product)}
                style={{
                  marginTop: "1rem",
                  width: "100%",
                  padding: "0.8rem",
                  borderRadius: "12px",
                  border: "none",
                  background:
                    "linear-gradient(135deg, #5e5949ff, #b2a67aff)",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                أضف للسلة
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal الصورة */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <span
            onClick={() => setSelectedImage(null)}
            style={{
              position: "absolute",
              top: "20px",
              right: "30px",
              fontSize: "2.5rem",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ×
          </span>

          {/* الصورة */}
          <img
            src={selectedImage}
            alt="Preview"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              borderRadius: "15px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
            }}
          />
        </div>
      )}
    </>
  );
}
