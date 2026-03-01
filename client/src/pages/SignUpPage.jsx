import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Axios from "../Axios";
import { toast } from "react-toastify";

const SignUpPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    email: "",
    password: "",
    role: "user",
    name: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user.name || !user.email || !user.password) {
      toast.error("Please fill in all fields to register");
      return;
    }
    setLoading(true);
    try {
      const response = await Axios.post("/register", user);
      if (response.data.success === true) {
        toast.success("Account created successfully. Please login.", {
          position: "bottom-right",
        });
        // Important: we redirect to home so they can use the navbar login
        navigate("/");
      } else {
        toast.error(response.data.message, {
          position: "bottom-right",
        });
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong", {
        position: "bottom-right",
      });
    }
    setLoading(false);
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Partner Onboarding</h1>
          <p style={styles.subtitle}>Join Auronix Industrial Solutions</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.formContainer}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Organization Name</label>
            <input
              type="text"
              style={styles.input}
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              placeholder="e.g. Acme Industrial Corp"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Business Email</label>
            <input
              type="email"
              style={styles.input}
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value.trim() })}
              placeholder="partner@company.com"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              style={styles.input}
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder="Create a secure password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={styles.submitButton}
          >
            {loading ? "Registering..." : "Submit Registration"}
          </button>
        </form>

        <div style={styles.footer}>
          Already an Auronix partner?{" "}
          <Link to="/" style={styles.loginLink}>
            Login from navigation bar
          </Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  pageContainer: {
    minHeight: "calc(100vh - 55px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f6f8",
    padding: "40px",
    fontFamily: "'Inter', 'Poppins', sans-serif"
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "0",
    borderRadius: "16px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)",
    width: "100%",
    maxWidth: "460px",
    overflow: "hidden"
  },
  header: {
    backgroundColor: "#1a1a1a",
    padding: "32px 32px",
    textAlign: "center",
    borderBottom: "4px solid #e67e22"
  },
  title: {
    color: "#ffffff",
    fontSize: "24px",
    fontWeight: "700",
    margin: "0 0 8px 0",
    letterSpacing: "0.5px"
  },
  subtitle: {
    color: "#a0a0a0",
    fontSize: "14px",
    margin: "0"
  },
  formContainer: {
    padding: "32px"
  },
  inputGroup: {
    marginBottom: "20px"
  },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: "600",
    color: "#555",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    marginBottom: "8px"
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1.5px solid #e0e0e0",
    fontSize: "15px",
    fontFamily: "'Inter', 'Poppins', sans-serif",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s"
  },
  submitButton: {
    width: "100%",
    padding: "14px",
    marginTop: "10px",
    backgroundColor: "#e67e22",
    background: "linear-gradient(135deg, #e67e22, #d35400)",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "transform 0.1s, opacity 0.2s",
    fontFamily: "'Inter', 'Poppins', sans-serif"
  },
  footer: {
    padding: "20px 32px 24px",
    textAlign: "center",
    fontSize: "14px",
    color: "#666",
    backgroundColor: "#fafafa",
    borderTop: "1px solid #f0f0f0"
  },
  loginLink: {
    color: "#e67e22",
    fontWeight: "600",
    textDecoration: "none"
  }
};

export default SignUpPage;
