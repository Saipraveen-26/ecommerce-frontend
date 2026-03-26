import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Signup() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER"
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const signup = () => {
    // Validation
    if (!user.name || !user.email || !user.password) {
      setError("All fields are required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
      setError("Please enter a valid email");
      return;
    }

    if (user.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    API.post("/auth/signup", user)
      .then((res) => {
        alert("Signup Successful");

        localStorage.setItem("user", JSON.stringify(res.data));

        navigate("/customer-dashboard");
      })
      .catch((err) => {
        const errorMessage = err.response?.data?.message || "Signup failed. Please try again.";
        setError(errorMessage);
        console.error("Signup error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="container mt-5">
      <h2>Signup</h2>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <input 
        className="form-control mb-2" 
        name="name" 
        placeholder="Name" 
        onChange={handleChange}
        value={user.name}
        disabled={loading}
      />
      <input 
        className="form-control mb-2" 
        name="email" 
        placeholder="Email" 
        onChange={handleChange}
        value={user.email}
        disabled={loading}
      />
      <input 
        className="form-control mb-2" 
        type="password" 
        name="password" 
        placeholder="Password" 
        onChange={handleChange}
        value={user.password}
        disabled={loading}
      />

      <button 
        className="btn btn-primary" 
        onClick={signup}
        disabled={loading}
      >
        {loading ? "Signing up..." : "Signup"}
      </button>
    </div>
  );
}

export default Signup;
