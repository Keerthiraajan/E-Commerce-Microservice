import React, { useState, useEffect } from "react";
import AdminPanelNavbar from "./AdminPanelNavbar";
import { getAllProductsApi, UpdateProductApi } from "./api/productapii";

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

const AdminUpdateProduct = () => {
  const [keyword, setKeyword] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Modal Controls
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    imageUrl: "",
  });

  useEffect(() => {
    if (!keyword.trim() || (selectedProduct && keyword === selectedProduct.name)) {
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

    const timer = setTimeout(fetchSuggestions, 300); // Debounce API calls
    return () => clearTimeout(timer);
  }, [keyword, selectedProduct]);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl,
    });
    setKeyword(product.name);
    setSuggestions([]);
  };

  const handleUpdateAction = async () => {
    if (!selectedProduct) return;
    try {
      await UpdateProductApi(selectedProduct.id, {
        ...selectedProduct,
        ...formData,
      });
      setShowConfirm(false); // Close confirm modal
      setShowSuccess(true); // Open success modal
    } catch (error) {
      alert("Failed to update product");
      setShowConfirm(false);
    }
  };

  return (
    <div style={{ background: "#f3f4f6", minHeight: "100vh", paddingBottom: "50px" }}>
      <AdminPanelNavbar />

      <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px" }}>
        <h2 style={{ color: "#111827", marginBottom: "8px" }}>Update Product Inventory</h2>
        <p style={{ color: "#6b7280", marginBottom: "24px" }}>Search for an existing product to modify its details.</p>

        {/* Search Input Section */}
        <div style={{ position: "relative" }}>
          <label style={labelStyle}>Search Registry</label>
          <input
            type="text"
            placeholder="Search by name..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={searchFieldStyle}
          />

          {suggestions.length > 0 && (
            <div style={suggestionDropdownStyle}>
              {suggestions.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleSelectProduct(product)}
                  style={suggestionItemStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f9fafb")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
                >
                  <span style={{ fontWeight: 600 }}>{product.name}</span>
                  <span style={{ fontSize: "12px", color: "#9ca3af" }}> (ID: {product.id})</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Edit Form Section */}
        {selectedProduct && (
          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <h3 style={{ margin: 0 }}>Edit Product Details</h3>
              <span style={{ fontSize: "13px", color: "#6b7280" }}>Editing ID: {selectedProduct.id}</span>
            </div>

            <div style={formGridStyle}>
              {/* Product Name */}
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Display Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={inputStyle}
                />
              </div>

              {/* Price & Stock Row */}
              <div style={{ display: "flex", gap: "15px" }}>
                <div style={{ ...inputGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>Price ($)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    style={inputStyle}
                  />
                </div>
                <div style={{ ...inputGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>Available Stock</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Description */}
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Full Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  style={{ ...inputStyle, minHeight: "100px", resize: "none" }}
                />
              </div>

              {/* Image URL */}
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Media URL (Image)</label>
                <input
                  type="text"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  style={inputStyle}
                />
              </div>
            </div>

            <button onClick={() => setShowConfirm(true)} style={primaryButtonStyle}>
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* --- CONFIRM MODAL --- */}
      {showConfirm && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <h3 style={{ marginTop: 0 }}>Confirm Changes</h3>
            <p style={{ color: "#4b5563" }}>
              Are you sure you want to update <strong>{selectedProduct?.name}</strong>? This will overwrite the current data in the database.
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "24px" }}>
              <button onClick={() => setShowConfirm(false)} style={secondaryButtonStyle}>Cancel</button>
              <button onClick={handleUpdateAction} style={primaryButtonStyle}>Yes, Confirm</button>
            </div>
          </div>
        </div>
      )}

      {/* --- SUCCESS MODAL --- */}
      {showSuccess && (
        <div style={modalOverlayStyle}>
          <div style={{ ...modalContentStyle, textAlign: "center", borderTop: "5px solid #10b981" }}>
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>✅</div>
            <h3 style={{ marginTop: 0 }}>Update Successful</h3>
            <p style={{ color: "#4b5563" }}>The product information has been saved successfully.</p>
            <button 
              onClick={() => setShowSuccess(false)} 
              style={{ ...primaryButtonStyle, width: "100%", marginTop: "15px" }}
            >
              Great
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- STYLES ---

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "14px",
  fontWeight: "600",
  color: "#374151",
  marginBottom: "6px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  fontSize: "15px",
  boxSizing: "border-box",
};

const searchFieldStyle: React.CSSProperties = {
  ...inputStyle,
  padding: "16px",
  border: "2px solid #2563eb",
  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  outline: "none",
};

const cardStyle: React.CSSProperties = {
  marginTop: "30px",
  padding: "30px",
  borderRadius: "12px",
  background: "#fff",
  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
  border: "1px solid #e5e7eb",
};

const cardHeaderStyle: React.CSSProperties = {
  borderBottom: "1px solid #f3f4f6",
  paddingBottom: "15px",
  marginBottom: "20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const formGridStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  marginBottom: "25px",
};

const inputGroupStyle: React.CSSProperties = {
  width: "100%",
};

const suggestionDropdownStyle: React.CSSProperties = {
  position: "absolute",
  top: "100%",
  left: 0,
  right: 0,
  zIndex: 10,
  background: "#fff",
  border: "1px solid #ddd",
  borderRadius: "8px",
  marginTop: "5px",
  maxHeight: "200px",
  overflowY: "auto",
  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
};

const suggestionItemStyle: React.CSSProperties = {
  padding: "12px 16px",
  cursor: "pointer",
  borderBottom: "1px solid #f3f4f6",
  transition: "background 0.2s",
};

const primaryButtonStyle: React.CSSProperties = {
  padding: "12px 24px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "16px",
  transition: "opacity 0.2s",
};

const secondaryButtonStyle: React.CSSProperties = {
  padding: "12px 24px",
  background: "#f3f4f6",
  color: "#374151",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
};

const modalOverlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalContentStyle: React.CSSProperties = {
  background: "#fff",
  padding: "30px",
  borderRadius: "12px",
  width: "90%",
  maxWidth: "400px",
  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
};

export default AdminUpdateProduct;