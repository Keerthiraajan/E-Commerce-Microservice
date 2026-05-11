import React from "react";
import { Link } from "react-router-dom";

const AdminPanelNavbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom shadow-sm px-4 py-0">
      
      {/* Brand */}
      <Link
        className="navbar-brand fw-bold fs-5 text-dark d-flex align-items-center gap-2"
        to="/admin"
      >
        <span
          className="bg-primary rounded-2 p-1 d-flex align-items-center justify-content-center"
          style={{ width: 32, height: 32 }}
        >
          <i className="bi bi-shop text-white" style={{ fontSize: 16 }}></i>
        </span>
        Store Hub
      </Link>

      {/* Mobile toggle */}
      <button
        className="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarContent"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarContent">
        <ul className="navbar-nav ms-auto align-items-lg-center gap-1 py-2 py-lg-0">

          {/* Create Product */}
          <li className="nav-item">
            <Link
              to="/dashboard"
              className="btn btn-sm d-flex align-items-center gap-2 fw-medium px-3 py-2 rounded-3 text-secondary"
            >
              <i className="bi bi-plus-circle"></i> Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/admin/create-product"
              className="btn btn-sm d-flex align-items-center gap-2 fw-medium px-3 py-2 rounded-3 text-secondary"
            >
              <i className="bi bi-plus-circle"></i> Create Product
            </Link>
          </li>

          {/* Delete Product */}
          <li className="nav-item">
            <Link
              to="/admin/delete-product"
              className="btn btn-sm d-flex align-items-center gap-2 fw-medium px-3 py-2 rounded-3 text-secondary"
            >
              <i className="bi bi-trash"></i> Delete Product
            </Link>
          </li>

          {/* Divider */}
          <li className="nav-item d-none d-lg-block">
            <div className="vr mx-1 opacity-25" style={{ height: 28 }}></div>
          </li>

          {/* Add Category */}
          <li className="nav-item">
            <Link
              to="/admin/add-category"
              className="btn btn-sm d-flex align-items-center gap-2 fw-medium px-3 py-2 rounded-3 text-secondary"
            >
              <i className="bi bi-tag"></i> Add Category
            </Link>
          </li>

          {/* Delete Category */}
          <li className="nav-item">
            <Link
              to="/admin/update-product"
              className="btn btn-sm d-flex align-items-center gap-2 fw-medium px-3 py-2 rounded-3 text-secondary"
            >
              <i className="bi bi-tag-fill"></i> Update Product
            </Link>
          </li>

          
          <li className="nav-item ms-lg-2">
            <div className="d-flex align-items-center gap-2">
              <div
                className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center"
                style={{ width: 34, height: 34 }}
              >
                <i className="bi bi-person-fill text-primary" style={{ fontSize: 16 }}></i>
              </div>
              <span className="small fw-medium text-dark d-none d-lg-inline">
                Admin
              </span>
            </div>
          </li>

        </ul>
      </div>
    </nav>
  );
};

export default AdminPanelNavbar;