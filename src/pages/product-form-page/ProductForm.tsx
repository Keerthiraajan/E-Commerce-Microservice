import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { Product } from "../../types/Product";
import { addToCart } from "../../cart/cart";

const ProductForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [product, setProduct] = useState<Omit<Product, "id" | "createdAt">>({
    name: "",
    description: "",
    price: 0,
    imageUrl: "",
  });

  const [loading, setLoading] = useState<boolean>(isEditMode);
  const [error, setError] = useState<string>("");

  // 🔹 Fetch product if edit mode
  useEffect(() => {
    if (isEditMode && id) {
      axios
        .get<Product>(`/api/products/${id}`)
        .then((response) => {
          const { name, description, price, imageUrl } = response.data;
          setProduct({ name, description, price, imageUrl });
          setLoading(false);
        })
        .catch(() => {
          setError("Error fetching product data");
          setLoading(false);
        });
    }
  }, [id, isEditMode]);

  // 🔹 Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) : value,
    }));
  };

  // 🔹 Submit (Create / Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!product.name || !product.description || product.price <= 0) {
      setError("Please fill in all fields correctly.");
      return;
    }

    try {
      if (isEditMode && id) {
        await axios.put(`/api/products/${id}`, product);
      } else {
        await axios.post("/api/products", product);
      }

      navigate("/");
    } catch {
      setError("Error saving product");
    }
  };

  // ✅ ADD TO CART FUNCTION
  const handleAddToCart = () => {
    const token = localStorage.getItem("token");
    console.log(token);

    // ❌ If not logged in
    if (!token) {
      alert("Please login to add items to cart");
      return;
    }

    // ✅ Dummy add to cart
    addToCart({
      productId: id || "temp-id",
      name: product.name,
      price: product.price,
      quantity: 1,
    });

    alert("Product added to cart!");
  };

  if (loading) {
    return <div>Loading product data...</div>;
  }

  return (
    <div className="container mt-4">
      <h2>{isEditMode ? "Edit Product" : "Add New Product"}</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        {/* NAME */}
        <div className="mb-3">
          <label className="form-label">Name:</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={product.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* DESCRIPTION */}
        <div className="mb-3">
          <label className="form-label">Description:</label>
          <textarea
            name="description"
            className="form-control"
            value={product.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        {/* PRICE */}
        <div className="mb-3">
          <label className="form-label">Price ($):</label>
          <input
            type="number"
            step="0.01"
            name="price"
            className="form-control"
            value={product.price}
            onChange={handleChange}
            required
          />
        </div>

        {/* BUTTONS */}
        <button type="submit" className="btn btn-success">
          {isEditMode ? "Update Product" : "Create Product"}
        </button>

        {/* ✅ ADD TO CART BUTTON */}
        <button
          type="button"
          className="btn btn-primary ms-2"
          onClick={handleAddToCart}
        >
          Add to Cart 🛒
        </button>
      </form>
    </div>
  );
};

export default ProductForm;