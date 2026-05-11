import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Lock, User, ShieldCheck, LogIn } from "lucide-react";

const Login: React.FC = () => {
  const navigate = useNavigate();

  


  const [credentials, setCredentials] = useState({
    name: "",
    password: "",
    role: "CUSTOMER",
  });

  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if ( credentials.role == "ADMIN" ) {
      navigate('/dashboard')
    }

    try {
      
      const response = await axios.post(
        "http://localhost:9191/api/v1/auth/token",
        credentials
      );

      const token = response.data.data;

      
      localStorage.setItem("token", token);
      localStorage.setItem("role", credentials.role);

      
      const userRes = await axios.get(
        "http://localhost:9191/api/v1/auth/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      
      navigate("/products");

    } catch (err: any) {
      console.error(err);
      setError(
        err.response?.data?.message || "Invalid credentials or server error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card shadow-lg border-0"
        style={{ maxWidth: "450px", width: "100%", borderRadius: "15px" }}
      >
        <div className="card-body p-5">
          {/* Header */}
          <div className="text-center mb-4">
            <div className="bg-primary d-inline-block p-3 rounded-circle mb-3 shadow-sm">
              <LogIn className="text-white" size={32} />
            </div>
            <h2 className="fw-bold text-dark">Welcome Back</h2>
            <p className="text-muted small">
              Please enter your details to sign in
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              className="alert alert-danger d-flex align-items-center small py-2"
              role="alert"
            >
              <div className="me-2">⚠️</div>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">
                Username
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <User size={18} className="text-muted" />
                </span>
                <input
                  type="text"
                  name="name"
                  className="form-control border-start-0 ps-0"
                  placeholder="Enter your username"
                  value={credentials.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">
                Password
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <Lock size={18} className="text-muted" />
                </span>
                <input
                  type="password"
                  name="password"
                  className="form-control border-start-0 ps-0"
                  placeholder="••••••••"
                  value={credentials.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Role */}
            <div className="mb-4">
              <label className="form-label small fw-bold text-secondary">
                Account Role
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <ShieldCheck size={18} className="text-muted" />
                </span>
                <select
                  name="role"
                  className="form-select border-start-0 ps-0"
                  value={credentials.role}
                  onChange={handleChange}
                >
                  <option value="CUSTOMER">Customer</option>
                  <option value="ADMIN">Administrator</option>
                </select>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-bold shadow-sm"
              disabled={isLoading}
              style={{ borderRadius: "8px" }}
            >
              {isLoading ? (
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                ></span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="text-center mt-4">
            <p className="small text-muted">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-primary text-decoration-none fw-bold"
              >
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;