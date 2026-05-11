import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { addToCartApi } from "../../api/cartapi";
import { getCurrentUserApi } from "../../api/userapi";
import { getAllCategoriesApi } from "../../api/productapii";
import Navbar from "../../components/navbar/Navbar";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  categoryName: string;
  attributes: Record<string, string>;
}

interface Category {
  id: number;
  name: string;
  description: string;
}

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [userId, setUserId] = useState<number | null>(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [user, categoryData] = await Promise.all([
          getCurrentUserApi(),
          getAllCategoriesApi()
        ]);
        setUserId(user.data.id);
        setCategories(categoryData);
      } catch (error) {
        console.error("Error fetching initial data:", error);
      }
    };
    fetchInitialData();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(0);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8084/api/v1/products", {
        params: {
          page,
          size: 8,
          keyword: debouncedSearch,
          category: selectedCategory,
        },
      });

      const pageData = response.data.data;
      setProducts(pageData.content);
      setTotalPages(pageData.totalPages);

      const initialQtys: Record<number, number> = {};
      pageData.content.forEach((p: Product) => {
        if (!quantities[p.id]) initialQtys[p.id] = 1;
      });
      setQuantities((prev) => ({ ...prev, ...initialQtys }));
    } catch (error) {
      console.error("Fetch products error:", error);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, selectedCategory]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateQty = (productId: number, delta: number, stock: number) => {
    setQuantities((prev) => {
      const currentQty = prev[productId] || 1;
      const newQty = Math.max(1, Math.min(stock, currentQty + delta));
      return { ...prev, [productId]: newQty };
    });
  };

  const handleAddToCartClick = async (product: Product) => {
    console.log("Add to Cart Clicked:", userId);
    if (!userId) {
      alert("Please login to add items to cart");
      return;
    }
    const qty = quantities[product.id] || 1;
    try {
      await addToCartApi(userId, product.id, qty);
      alert(`${qty} x ${product.name} added to cart!`);
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      alert("Failed to add to cart");
    }
  };

  if (loading && products.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <div className="spinner-border text-warning" role="status" style={{ width: "3rem", height: "3rem" }}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-5" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <Navbar />
      <div
        className="text-white py-5 mb-5"
        style={{ background: "linear-gradient(135deg, #232f3e 0%, #131921 100%)", borderBottom: "4px solid #febd69" }}
      >
        <div className="container">
          <h1 className="fw-bold display-5">Premium Collection</h1>
          <p className="lead opacity-75">Discover top-rated products at unbeatable prices.</p>
        </div>
      </div>

      <div className="container">
        <div className="row mb-4 g-3 align-items-center bg-white p-3 rounded shadow-sm mx-0">
          <div className="col-md-3">
            <span className="text-muted fw-semibold">
              {products.length} {products.length === 1 ? "Product" : "Products"} Found
            </span>
          </div>

          <div className="col-md-9">
            <div className="d-flex flex-wrap gap-3 justify-content-md-end">
              <select
                className="form-select w-auto border-0 bg-light fw-bold"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setPage(0);
                }}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <div className="input-group shadow-sm" style={{ maxWidth: "400px" }}>
                <input
                  type="text"
                  placeholder="Search products..."
                  className="form-control border-0 bg-light"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button className="btn btn-warning px-4 fw-bold" type="button">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center bg-white p-5 rounded shadow-sm border">
            <h3 className="text-muted">No products found for this criteria</h3>
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4 g-4">
            {products.map((product) => (
              <div key={product.id} className="col">
                <div className="card h-100 border-0 shadow-sm hover-lift transition-all">
                  <div className="p-4 bg-white text-center rounded-top position-relative">
                    <img
                      src={product.imageUrl || "https://via.placeholder.com/200"}
                      className="img-fluid"
                      style={{ height: "180px", objectFit: "contain" }}
                      alt={product.name}
                    />
                  </div>

                  <div className="card-body d-flex flex-column pt-0">
                    <h6 className="fw-bold text-dark text-truncate mb-1">{product.name}</h6>
                    <p className="text-muted small mb-3 flex-grow-1" style={{ fontSize: "0.85rem" }}>
                      {product.description.length > 70
                        ? `${product.description.substring(0, 70)}...`
                        : product.description}
                    </p>

                    <div className="mt-auto">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="fs-4 fw-bold text-dark">₹{product.price.toLocaleString()}</span>
                        <span className={`badge ${product.stock > 0 ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}`}>
                          {product.stock > 0 ? `${product.stock} left` : "Out of Stock"}
                        </span>
                      </div>

                      {product.stock > 0 && (
                        <div className="d-grid gap-2">
                          <div className="d-flex align-items-center border rounded overflow-hidden mb-1">
                            <button 
                              className="btn btn-light border-0 rounded-0 px-3 py-1 flex-fill fw-bold"
                              onClick={() => updateQty(product.id, -1, product.stock)}
                            >
                              -
                            </button>
                            <div className="px-3 py-1 bg-white border-start border-end text-center fw-bold" style={{ minWidth: "50px" }}>
                              {quantities[product.id] || 1}
                            </div>
                            <button 
                              className="btn btn-light border-0 rounded-0 px-3 py-1 flex-fill fw-bold"
                              onClick={() => updateQty(product.id, 1, product.stock)}
                            >
                              +
                            </button>
                          </div>

                          <button
                            className="btn btn-warning fw-bold py-2 shadow-sm"
                            onClick={() => handleAddToCartClick(product)}
                            style={{ backgroundColor: "#ffc107", border: "none" }}
                          >
                            Add to Cart
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="mt-5 d-flex justify-content-center">
            <ul className="pagination shadow-sm">
              <li className={`page-item ${page === 0 ? "disabled" : ""}`}>
                <button className="page-link border-0 px-4 text-dark" onClick={() => setPage(p => p - 1)}>Previous</button>
              </li>
              {[...Array(totalPages)].map((_, i) => (
                <li key={i} className={`page-item ${page === i ? "active" : ""}`}>
                  <button 
                    className={`page-link border-0 px-3 ${page === i ? "bg-warning text-dark fw-bold" : "text-dark"}`} 
                    onClick={() => setPage(i)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
              <li className={`page-item ${page + 1 >= totalPages ? "disabled" : ""}`}>
                <button className="page-link border-0 px-4 text-dark" onClick={() => setPage(p => p + 1)}>Next</button>
              </li>
            </ul>
          </nav>
        )}
      </div>

      <style>{`
        .hover-lift {
          transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.12) !important;
        }
        .transition-all {
          transition: all 0.3s ease;
        }
        .page-link:focus {
          box-shadow: none;
        }
      `}</style>
    </div>
  );
};

export default ProductList;