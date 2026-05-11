import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { UserPlus, Mail, Lock, User, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

const Register: React.FC = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "", // New state field
  });

  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // --- Frontend Validation: Password Match ---
    if (user.password !== user.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setIsLoading(true);

    try {
      // We exclude confirmPassword from the API payload
      const payload = {
        name: user.name,
        email: user.email,
        password: user.password,
        roles: ["CUSTOMER"]
      };

      await axios.post("http://localhost:9191/api/v1/auth/register", payload);

      setSuccess("Account created! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err: any) {
      if (err.response) {
        setError(err.response.data?.message || "Registration failed");
      } else {
        setError("Server not reachable or crashed");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="card shadow-lg border-0" style={{ maxWidth: "500px", width: "100%", borderRadius: "15px" }}>
        <div className="card-body p-5">
          
          {/* Header - Now using Primary Blue to match Login */}
          <div className="text-center mb-4">
            <div className="bg-primary d-inline-block p-3 rounded-circle mb-3 shadow-sm">
              <UserPlus className="text-white" size={32} />
            </div>
            <h2 className="fw-bold text-dark">Create Account</h2>
            <p className="text-muted small">Join our community today</p>
          </div>

          {/* Feedback Messages */}
          {error && (
            <div className="alert alert-danger d-flex align-items-center small py-2" role="alert">
              <AlertCircle className="me-2" size={18} />
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success d-flex align-items-center small py-2" role="alert">
              <CheckCircle2 className="me-2" size={18} />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">Username</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <User size={18} className="text-muted" />
                </span>
                <input
                  type="text"
                  name="name"
                  className="form-control border-start-0 ps-0"
                  placeholder="Choose a username"
                  value={user.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <Mail size={18} className="text-muted" />
                </span>
                <input
                  type="email"
                  name="email"
                  className="form-control border-start-0 ps-0"
                  placeholder="name@example.com"
                  value={user.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <Lock size={18} className="text-muted" />
                </span>
                <input
                  type="password"
                  name="password"
                  className="form-control border-start-0 ps-0"
                  placeholder="Create password"
                  value={user.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mb-4">
              <label className="form-label small fw-bold text-secondary">Confirm Password</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <Lock size={18} className="text-muted" />
                </span>
                <input
                  type="password"
                  name="confirmPassword"
                  className={`form-control border-start-0 ps-0 ${user.confirmPassword && user.password !== user.confirmPassword ? 'is-invalid' : ''}`}
                  placeholder="Repeat password"
                  value={user.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Submit Button - Now Primary Blue */}
            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-bold shadow-sm d-flex align-items-center justify-content-center"
              disabled={isLoading || success !== ""}
              style={{ borderRadius: "8px" }}
            >
              {isLoading ? (
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
              ) : (
                <>
                  Register Now <ArrowRight className="ms-2" size={18} />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="text-center mt-4">
            <p className="small text-muted">
              Already have an account?{" "}
              <Link to="/login" className="text-primary text-decoration-none fw-bold">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;