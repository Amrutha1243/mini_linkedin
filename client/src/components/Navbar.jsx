import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.png";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-4 shadow-sm">
      <div className="d-flex align-items-center me-4">
        <img src={logo} alt="Logo" style={{ height: "40px", marginRight: "10px" }} />
        <Link to="/" className="navbar-brand fw-bold">MyApp</Link>
      </div>

      <div className="ms-auto d-flex align-items-center gap-3">
        <Link to="/" className="btn btn-outline-primary rounded-pill px-3 py-1">
          Home
        </Link>

        {user && (
          <div className="dropdown">
            <button
              className="btn btn-outline-secondary rounded-pill px-3 py-1 dropdown-toggle"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              View Profile
            </button>
            {showDropdown && (
              <ul className="dropdown-menu show mt-2">
                <li>
                  <Link
                    to="/edit-profile"
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    Edit Profile
                  </Link>
                </li>
                <li>
                  <Link
                    to="/create-post"
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    Create Post
                  </Link>
                </li>
              </ul>
            )}
          </div>
        )}

        {user ? (
          <button
            className="btn btn-outline-danger rounded-pill px-3 py-1"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline-success rounded-pill px-3 py-1">
              Login
            </Link>
            <Link to="/register" className="btn btn-outline-warning rounded-pill px-3 py-1">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
