import { NavLink, Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";
import { FiSearch, FiMenu } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";
import { CgProfile, CgClose } from "react-icons/cg";
import { BiLogIn } from "react-icons/bi";
import { useState, useRef, useEffect } from "react";
import useAuth from "../../hooks/useAuth";
import Axios from "../Axios";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const { auth, setAuth, admin, setAdmin } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const loginRef = useRef(null);

  // Close login dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (loginRef.current && !loginRef.current.contains(e.target)) {
        setShowLogin(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleUnifiedLogin = async (e) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast.error("Please provide email and password");
      return;
    }
    setLoading(true);

    try {
      // Step 1: Try logging in as a regular partner first
      let reqError = null;
      let response = await Axios.post("/login", {
        ...loginData,
        role: "user",
      }).catch((err) => {
        reqError = err;
        return err.response;
      });

      if (response && response.data && response.data.success === true) {
        // Success: Logged in as partner
        localStorage.setItem("jwt", "Bearer " + response.data.token);
        setAuth(response.data.user);
        toast.success("Welcome back, Partner!", { position: "bottom-right" });
        setShowLogin(false);
        setLoginData({ email: "", password: "" });
        navigate("/products");
        setLoading(false);
        return;
      }

      // Step 2: If the partner login failed due to invalid credentials, try admin login
      if (
        (response && response.status === 401) ||
        (response && response.data && !response.data.success)
      ) {
        response = await Axios.post("/adminLogin", {
          ...loginData,
          role: "admin",
        }).catch((err) => {
          reqError = err;
          return err.response;
        });

        if (response && response.data && response.data.success === true) {
          // Success: Logged in as admin
          localStorage.setItem("jwtAdmin", "Bearer " + response.data.token);
          setAdmin(response.data.user);
          toast.success("Admin access granted!", { position: "bottom-right" });
          setShowLogin(false);
          setLoginData({ email: "", password: "" });
          navigate("/admin");
          setLoading(false);
          return;
        }
      }

      // Step 3: Both failed, show error
      toast.error(
        response?.data?.message || "Invalid credentials provided."
      );
    } catch (error) {
      toast.error("An error occurred during login. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="navigation-bar">
      <div
        className="btnMenu"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <FiMenu />
      </div>
      <span className="logo">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ color: '#e67e22', fontWeight: 800 }}>AURONIX</span>
          <span style={{ fontSize: '11px', fontWeight: 400, opacity: 0.6, letterSpacing: '0.5px' }}>INDUSTRIAL</span>
        </Link>
      </span>
      <div className={isOpen ? "nav-links-md" : "nav-links"}>
        <div
          className="closeBtn"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          <CgClose />
        </div>
        <NavLink
          to="/"
          className="nav-link"
          onClick={() => setIsOpen(false)}
        >
          Home
        </NavLink>
        <NavLink
          to="/solutions"
          className="nav-link"
          onClick={() => setIsOpen(false)}
        >
          Solutions
        </NavLink>
        <NavLink
          to="/products"
          className="nav-link"
          onClick={() => setIsOpen(false)}
        >
          Catalog
        </NavLink>
        <NavLink
          to="/about"
          className="nav-link"
          onClick={() => setIsOpen(false)}
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className="nav-link"
          onClick={() => setIsOpen(false)}
        >
          Contact
        </NavLink>
      </div>
      <div className="nav-button">
        <div className="nav-btn">
          <div className="btnIcon">
            <Link to="/products" style={{ color: "#1a1a1a" }}>
              <FiSearch />
            </Link>
          </div>
          <div className="btnIcon">
            <Link to="/cart" style={{ color: "#1a1a1a" }}>
              <FaShoppingCart />
              <div className="navAmount">{auth?.cartSize || 0}</div>
            </Link>
          </div>
          <div className="btnIcon" ref={loginRef}>
            {auth ? (
              <>
                <CgProfile
                  style={{ cursor: "pointer" }}
                  onClick={() => setShowLogin((prev) => !prev)}
                />
                {showLogin && (
                  <div className="nav-login-dropdown">
                    <div className="nav-login-user-info">
                      <div className="nav-login-avatar">
                        {auth.name?.charAt(0)?.toUpperCase() || "P"}
                      </div>
                      <div>
                        <div className="nav-login-name">{auth.name}</div>
                        <div className="nav-login-email">{auth.email}</div>
                        <div className="nav-login-role-badge">Partner</div>
                      </div>
                    </div>
                    <div className="nav-login-menu">
                      <Link to="/orders" onClick={() => setShowLogin(false)}>
                        📦 My Orders
                      </Link>
                      <Link to="/products" onClick={() => setShowLogin(false)}>
                        📋 Product Catalog
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          localStorage.removeItem("jwt");
                          setAuth(null);
                          setShowLogin(false);
                          navigate("/");
                          toast.info("Logged out successfully");
                        }}
                      >
                        🚪 Logout
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : admin ? (
              <>
                <CgProfile
                  style={{ cursor: "pointer", color: "#e67e22" }}
                  onClick={() => setShowLogin((prev) => !prev)}
                />
                {showLogin && (
                  <div className="nav-login-dropdown">
                    <div className="nav-login-user-info">
                      <div className="nav-login-avatar" style={{ background: 'linear-gradient(135deg, #e67e22, #d35400)' }}>
                        {admin.name?.charAt(0)?.toUpperCase() || "A"}
                      </div>
                      <div>
                        <div className="nav-login-name">{admin.name}</div>
                        <div className="nav-login-email">{admin.email}</div>
                        <div className="nav-login-role-badge" style={{ background: '#e67e22' }}>Admin</div>
                      </div>
                    </div>
                    <div className="nav-login-menu">
                      <Link to="/admin" onClick={() => setShowLogin(false)}>
                        📊 Admin Dashboard
                      </Link>
                      <Link to="/admin/products" onClick={() => setShowLogin(false)}>
                        📦 Manage Products
                      </Link>
                      <Link to="/admin/orders" onClick={() => setShowLogin(false)}>
                        📋 Manage Orders
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          localStorage.removeItem("jwtAdmin");
                          setAdmin(null);
                          setShowLogin(false);
                          navigate("/");
                          toast.info("Admin logged out");
                        }}
                      >
                        🚪 Logout
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <BiLogIn
                  style={{ cursor: "pointer", fontSize: "30px", color: "#1a1a1a" }}
                  onClick={() => setShowLogin((prev) => !prev)}
                />
                {showLogin && (
                  <div className="nav-login-dropdown">
                    <div style={{
                      padding: "16px 20px 0px",
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#1a1a1a",
                      fontFamily: "'Inter', 'Poppins', sans-serif"
                    }}>
                      Auronix Portal Access
                    </div>
                    <form
                      className="nav-login-form"
                      onSubmit={handleUnifiedLogin}
                    >
                      <div className="nav-login-field">
                        <label>Business Email</label>
                        <input
                          type="email"
                          placeholder="Enter your email"
                          value={loginData.email}
                          onChange={(e) =>
                            setLoginData({ ...loginData, email: e.target.value.trim() })
                          }
                          autoComplete="email"
                        />
                      </div>
                      <div className="nav-login-field">
                        <label>Password</label>
                        <input
                          type="password"
                          placeholder="Enter password"
                          value={loginData.password}
                          onChange={(e) =>
                            setLoginData({ ...loginData, password: e.target.value })
                          }
                          autoComplete="current-password"
                        />
                      </div>
                      <button
                        type="submit"
                        className="nav-login-submit"
                        disabled={loading}
                        style={{
                          background: "linear-gradient(135deg, #1a1a1a, #333)",
                        }}
                      >
                        {loading ? "Signing in..." : "Secure Login"}
                      </button>
                    </form>
                    <div className="nav-login-footer">
                      New partner?{" "}
                      <Link to="/signup" onClick={() => setShowLogin(false)}>
                        Register here
                      </Link>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
