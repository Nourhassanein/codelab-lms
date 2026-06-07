import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    username: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.full_name ||
      !form.username ||
      !form.email ||
      !form.phone ||
      !form.address ||
      !form.password
    ) {
      return setError("All fields are required");
    }

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      setLoading(true);

      await API.post("/auth/register", {
        full_name: form.full_name,
        username: form.username,
        email: form.email,
        phone: form.phone,
        address: form.address,
        password: form.password,
        type: "student"
      });

      alert("Account created successfully 🎉");
      navigate("/login");

    } catch (err) {
      console.log(err);
      setError(err?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <style>{`
        .register-page{
          min-height:100vh;
          display:flex;
          align-items:center;
          justify-content:center;
          background: linear-gradient(135deg, #eef2ff, #f4f6fb);
          font-family: "Segoe UI", sans-serif;
        }

        .register-box{
          width:420px;
          background:white;
          padding:30px;
          border-radius:18px;
          box-shadow:0 10px 30px rgba(0,0,0,0.08);
        }

        .register-box h2{
          text-align:center;
          margin-bottom:20px;
          font-weight:800;
        }

        input{
          width:100%;
          padding:10px 12px;
          margin-bottom:12px;
          border-radius:10px;
          border:1px solid #ddd;
          outline:none;
        }

        input:focus{
          border-color:#4f46e5;
        }

        button{
          width:100%;
          padding:10px;
          border:none;
          border-radius:10px;
          background:#4f46e5;
          color:white;
          font-weight:600;
          cursor:pointer;
        }

        button:hover{
          background:#4338ca;
        }

        .error{
          color:red;
          font-size:13px;
          margin-bottom:10px;
          text-align:center;
        }

        .link{
          text-align:center;
          margin-top:12px;
          font-size:13px;
        }

        .link span{
          color:#4f46e5;
          cursor:pointer;
        }
      `}</style>

      <div className="register-box">

        <h2>Create Account</h2>

        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>

          <input
            name="full_name"
            placeholder="Full Name"
            value={form.full_name}
            onChange={handleChange}
          />

          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Register"}
          </button>

        </form>

        <div className="link">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>
            Login
          </span>
        </div>

      </div>
    </div>
  );
}

export default Register;