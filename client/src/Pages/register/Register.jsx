import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useContext(AuthContext); 
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await register({ name, email, password });
    if (success) navigate("/login"); 
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-transparent">
      <form
        onSubmit={handleSubmit}
        className="bg-white bg-opacity-75 p-5 rounded shadow"
        style={{ width: "100%", maxWidth: "400px" }}
      >
        <h1 className="text-center mb-4 text-primary fw-bold">Register</h1>
        <div className="mb-3">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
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
          Create Account
        </button>
        <div className="text-center mt-3">
          <Link
            to="/login"
            className="text-decoration-none"
            style={{ color: "#ff6b00" }}
          >
            Already have an account?
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Register;
