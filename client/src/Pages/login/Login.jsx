import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import Swal from "sweetalert2";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser, setToken } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (data.success) {
        setUser(data.data);
        setToken(data.token);
        Swal.fire({
          icon: "success",
          title: "Welcome back!",
          text: `Hello, ${data.data.name}`,
          confirmButtonColor: "#ff6b00",
        }).then(() => {
          navigate("/");
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Login failed",
          text: data.error,
          confirmButtonColor: "#ff6b00",
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: "Please try again later.",
        confirmButtonColor: "#ff6b00",
      });
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-transparent">
      <form
        onSubmit={handleSubmit}
        className="bg-white bg-opacity-75 p-5 rounded shadow"
        style={{ width: "100%", maxWidth: "400px" }}
      >
        <h1 className="text-center mb-4 text-primary fw-bold">Login</h1>
        <div className="mb-3">
          <input
            type="email"
            className="form-control form-control-lg"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <input
            type="password"
            className="form-control form-control-lg"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="btn w-100 py-2 fs-5 text-white"
          style={{ backgroundColor: "#ff6b00" }}
        >
          Login
        </button>
        <div className="text-center mt-3">
          <Link to="/register" className="text-decoration-none" style={{ color: "#ff6b00" }}>
            Create Account
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
