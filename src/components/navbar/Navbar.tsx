import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { ShoppingCart, LogOut, Package, User, ChevronDown, ShoppingBag } from "lucide-react";
import { getCartCount } from "../../cart/cart";

const Navbar: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [cartCount, setCartCount] = useState<number>(getCartCount());
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
      } catch (error) {
        localStorage.removeItem("token");
      }
    }

    const syncCart = () => setCartCount(getCartCount());
    window.addEventListener("cartUpdated", syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener("cartUpdated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  const navLinkStyles = ({ isActive }: { isActive: boolean }) => 
    `nav-link px-3 fw-medium transition-all ${isActive ? "text-primary border-bottom border-primary border-2" : "text-white opacity-75 hover-opacity-100"}`;

  return (
    <nav className={`navbar navbar-expand-lg sticky-top transition-all py-2 ${
      isScrolled ? "bg-dark bg-opacity-75 backdrop-blur shadow-lg" : "bg-dark border-bottom border-secondary border-opacity-25"
    }`} style={{ backdropFilter: isScrolled ? "blur(10px)" : "none" }}>
      
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <div className="bg-primary bg-gradient p-2 rounded-3 d-flex align-items-center justify-content-center">
            <Package className="text-white" size={22} />
          </div>
          <span className="fw-bold fs-4 tracking-tight text-white">
            STORE<span className="text-primary">HUB</span>
          </span>
        </Link>

        {/* Mobile Toggle */}
        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Main Links */}
          <ul className="navbar-nav mx-auto gap-1">
            <li className="nav-item">
              <NavLink className={navLinkStyles} to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkStyles} to="/products">Products</NavLink>
            </li>
            {user && (
              <li className="nav-item">
                <NavLink className={navLinkStyles} to="/orders">Orders</NavLink>
              </li>
            )}
          </ul>

          {/* Right Actions */}
          <div className="d-flex align-items-center gap-4">
            {/* Cart Icon */}
            <Link to="/cart" className="position-relative text-white opacity-75 hover-opacity-100 transition-all">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-primary border border-2 border-dark" 
                      style={{ fontSize: "0.65rem", padding: "0.35em 0.5em" }}>
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="dropdown">
                <button 
                  className="btn d-flex align-items-center gap-2 p-1 pe-2 rounded-pill bg-white bg-opacity-10 border border-white border-opacity-10 hover-bg-opacity-20 transition-all text-white"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>
                    <User size={18} className="text-white" />
                  </div>
                  <span className="small fw-semibold d-none d-sm-inline">{user?.sub || "Account"}</span>
                  <ChevronDown size={14} className="opacity-50" />
                </button>
                
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-dark shadow-xl border-secondary border-opacity-25 mt-2 animate-fadeIn">
                  <li><h6 className="dropdown-header">My Account</h6></li>
                  <li><Link className="dropdown-item d-flex align-items-center gap-2 py-2" to="/profile"><User size={16}/> Profile</Link></li>
                  <li><Link className="dropdown-item d-flex align-items-center gap-2 py-2" to="/orders"><ShoppingBag size={16}/> My Orders</Link></li>
                  <li><hr className="dropdown-divider border-secondary opacity-25" /></li>
                  <li>
                    <button onClick={handleLogout} className="dropdown-item d-flex align-items-center gap-2 py-2 text-danger">
                      <LogOut size={16} /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link to="/login" className="btn btn-link text-white text-decoration-none fw-medium px-3">Login</Link>
                <Link to="/register" className="btn btn-primary px-4 rounded-pill fw-bold shadow-sm">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;