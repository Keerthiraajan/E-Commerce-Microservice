import React, { useState, useEffect } from "react";
import AdminPanelNavbar from "./AdminPanelNavbar";
import { getAllProductsApi, DeleteProductApi } from "./api/productapii";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  categoryId: number;
  categoryName: string;
  attributes: Record<string, string>;
};

const AdminDeleteProduct = () => {
  const [keyword, setKeyword] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!keyword.trim()) {
      setSuggestions([]);
      return;
    }

    const fetchSuggestions = async () => {
      try {
        const res = await getAllProductsApi(0, 5, "id", "asc", keyword);
        setSuggestions(res?.data?.content || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchSuggestions();
  }, [keyword]);

  const handleDelete = async () => {
    if (!selectedProduct) return;

    try {
      await DeleteProductApi(selectedProduct.id);
      setShowModal(false);
      setSelectedProduct(null);
      setKeyword("");
    } catch (error) {
      alert("Failed to delete product");
    }
  };

  return (
    <div style={{ background: "#f9fafb", minHeight: "100vh" }}>
      <AdminPanelNavbar />

      <div style={{ maxWidth: "600px", margin: "40px auto" }}>
        <h2 style={{ marginBottom: "20px" }}>Delete Product</h2>

        <input
          type="text"
          placeholder="Search product..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "10px"
          }}
        />

        {suggestions.length > 0 && (
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              background: "#fff",
              maxHeight: "200px",
              overflowY: "auto"
            }}
          >
            {suggestions.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  setSelectedProduct(product);
                  setSuggestions([]);
                  setKeyword(product.name);
                }}
                style={{
                  padding: "10px",
                  cursor: "pointer",
                  borderBottom: "1px solid #eee"
                }}
              >
                {product.name}
              </div>
            ))}
          </div>
        )}

        {selectedProduct && (
          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              background: "#fff"
            }}
          >
            <h3>{selectedProduct.name}</h3>
            <p>{selectedProduct.description}</p>

            <p><b>Price:</b> ₹{selectedProduct.price}</p>
            <p><b>Stock:</b> {selectedProduct.stock}</p>
            <p><b>Category:</b> {selectedProduct.categoryName}</p>

            {selectedProduct.attributes &&
              Object.keys(selectedProduct.attributes).length > 0 && (
                <div>
                  <b>Attributes:</b>
                  <ul>
                    {Object.entries(selectedProduct.attributes).map(
                      ([key, value]) => (
                        <li key={key}>{`${key}: ${value}`}</li>
                      )
                    )}
                  </ul>
                </div>
              )}

            <button
              onClick={() => setShowModal(true)}
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                background: "#dc2626",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Delete Product
            </button>
          </div>
        )}
      </div>

      {showModal && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this product?</p>

            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button
                onClick={handleDelete}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "#dc2626",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                Yes, Delete
              </button>

              <button
                onClick={() => setShowModal(false)}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "#e5e7eb",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000
};

const modalStyle: React.CSSProperties = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  width: "350px",
  textAlign: "center"
};

export default AdminDeleteProduct;