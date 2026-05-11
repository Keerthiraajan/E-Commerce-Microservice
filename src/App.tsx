import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/login-page/Login";
import Register from "./pages/register-page/Register";
import ProductList from "./pages/product-list-page/ProductList";
import ProductForm from "./pages/product-form-page/ProductForm";
import CartPage from "./cart/CartPage";
import HomePage from "./pages/HomePage";
import Orders from "./pages/Orders";
import AdminCreateProduct from "./AdminCreateProduct";
import AdminPage from "./AdminPage";
import AdminCreateCategory from "./AdminCreateCategory";
import AdminDeleteProduct from "./AdminDeleteProduct";
import AdminUpdateProduct from "./AdminUpdateProduct";
import AdminDashboard from "./AdminDashboard";


const App: React.FC = () => {
  return (
    <Router>
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/create" element={<ProductForm />} />
        <Route path="/edit/:id" element={<ProductForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/orders" element={<Orders />} /> 
        <Route path = "/admin" element={<AdminPage />} />
        <Route path="/admin/create-product" element={<AdminCreateProduct />} />
        <Route path = "/admin/add-category" element={<AdminCreateCategory />} />
        <Route path="/admin/delete-product" element={<AdminDeleteProduct />} />
        <Route path="/admin/update-product" element={<AdminUpdateProduct />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
  
      </Routes>
    </Router>
  );
};

export default App;
