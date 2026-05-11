import React from 'react'
import AdminPanelNavbar from "./AdminPanelNavbar";
import AdminCreateProduct from "./AdminCreateProduct";
import ForbiddenError from './ForbiddenError';

const AdminPage = () => {

  if ( localStorage.getItem("role") !== "ADMIN" ) {
    return <ForbiddenError />
  }
  
  return (
    <div>
      <AdminPanelNavbar />
      <AdminCreateProduct />
    </div>
  )
}

export default AdminPage

